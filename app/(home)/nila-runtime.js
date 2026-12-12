// Adapted from the Rigby2D website demo at e3d4ae4eab8ee0d4eb9df38351b928644c4b29a9.
// SPDX-License-Identifier: MIT
import {
    AnimationState,
    animationBounds,
    parseAtlas,
    Pose,
    readSkeletonBinary,
    readSkeletonJson,
    WebGLRenderer,
} from "./nila-runtime.gen.js";

const assetRoot = "/home/nila";
const showreel = ["hello", "happy", "surprised", "thinking", "wink", "physics", "smooth", "wave"];

function figureBounds(skeleton) {
    let bounds = animationBounds(skeleton, null, 30);
    skeleton.animations.forEach((animation, index) => {
        if (animation.name !== "idle" && animation.name !== "wave") return;
        const next = animationBounds(skeleton, index, 30);
        if (!next) return;
        bounds = bounds
            ? [
                  Math.min(bounds[0], next[0]),
                  Math.min(bounds[1], next[1]),
                  Math.max(bounds[2], next[2]),
                  Math.max(bounds[3], next[3]),
              ]
            : next;
    });
    return bounds ?? [-500, 0, 500, 1400];
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{signal: AbortSignal, onExpression: (name: string, line: string) => void, onCost: (cost: number) => void}} options
 */
export async function startNila(canvas, { signal, onExpression, onCost }) {
    const fetchAsset = async (path) => {
        const response = await fetch(`${assetRoot}/${path}`, { signal });
        if (!response.ok) throw new Error(`NILA asset unavailable: ${path}`);
        return response;
    };
    const [bytes, atlasText, image, lines] = await Promise.all([
        fetchAsset("nila.skel").then((response) => response.arrayBuffer()),
        fetchAsset("nila.atlas").then((response) => response.text()),
        fetchAsset("nila.png").then((response) => response.blob()),
        fetchAsset("voice/lines.json").then((response) => response.json()),
    ]);
    const bitmap = await createImageBitmap(image, { premultiplyAlpha: "none" });
    if (signal.aborted) {
        bitmap.close();
        signal.throwIfAborted();
    }

    const context = { premultipliedAlpha: true, alpha: true };
    const gl = canvas.getContext("webgl2", context) ?? canvas.getContext("webgl", context);
    if (!gl) {
        bitmap.close();
        throw new Error("WebGL unavailable");
    }

    const skeleton = readSkeletonJson(readSkeletonBinary(new Uint8Array(bytes)), "nila").skeleton;
    const atlas = parseAtlas(atlasText);
    const renderer = new WebGLRenderer(gl);
    let textures;
    try {
        textures = renderer.atlasTextures(atlas, new Map([[atlas.pages[0].name, bitmap]]));
    } catch (error) {
        renderer.dispose();
        throw error;
    } finally {
        bitmap.close();
    }
    const region = atlas.pages[0].regions[0];
    const texture = textures(region.index >= 0 ? region.name + region.index : region.name)?.tex;

    const pose = new Pose(skeleton);
    const state = new AnimationState();
    const [left, bottom, right, top] = figureBounds(skeleton);
    const pad = (right - left) * 0.12;
    const bounds = [left - pad, bottom, right + pad, top + pad * 0.6];
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let sound = false;
    let voice;
    let current = "idle";
    let chosenAt = -Infinity;
    let reel = 0;
    let idleFor = 0;
    let cost = 0;
    let costShownAt = -Infinity;

    const voices = new Map();
    function stopVoice() {
        voice?.pause();
        voice = undefined;
    }

    function play(name, byVisitor = false) {
        if (byVisitor) chosenAt = performance.now();
        current = name;
        idleFor = 0;
        stopVoice();
        state.setAnimation(skeleton, 0, name, false, 0.25);
        state.addAnimation(skeleton, 0, "idle", true, 0.35);
        onExpression(name, lines[name] ? `“${lines[name]}”` : "");
        if (sound && lines[name]) {
            if (!voices.has(name)) voices.set(name, new Audio(`${assetRoot}/voice/${name}.mp3`));
            voice = voices.get(name);
            voice.currentTime = 0;
            void voice.play().catch(() => {});
        }
        if (motion.matches) {
            state.update(skeleton, 0.8);
            render(0);
        }
    }

    state.addListener({
        start: (entry) => {
            if (entry.name !== "idle") return;
            stopVoice();
            current = "idle";
            onExpression("", "");
        },
    });

    function render(dt) {
        const cssWidth = canvas.clientWidth;
        const cssHeight = canvas.clientHeight;
        if (!cssWidth || !cssHeight || gl.isContextLost()) return;

        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const width = Math.round(cssWidth * dpr);
        const height = Math.round(cssHeight * dpr);
        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }

        gl.viewport(0, 0, width, height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        const [x0, y0, x1, y1] = bounds;
        const zoom = Math.min((0.92 * cssWidth) / (x1 - x0), (0.92 * cssHeight) / (y1 - y0));
        const start = performance.now();
        if (current === "idle") idleFor += dt;
        if (!motion.matches && idleFor > 2.2 && start - chosenAt > 12000) {
            play(showreel[reel++ % showreel.length]);
        }
        state.update(skeleton, dt);
        state.apply(skeleton, pose);
        renderer.begin(width, height, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, zoom: zoom * dpr });
        renderer.drawSkeleton(skeleton, pose, textures);
        renderer.end();
        const elapsed = performance.now() - start;
        cost = cost ? cost * 0.95 + elapsed * 0.05 : elapsed;
        if (start - costShownAt > 500) {
            onCost(cost);
            costShownAt = start;
        }
    }

    state.setAnimation(skeleton, 0, "idle", true, 0);
    if (motion.matches) state.update(skeleton, 0.5);
    render(0);
    let frame = 0;
    let last = performance.now();
    let visible = false;

    function updateFrame(now) {
        frame = 0;
        render(Math.min(0.05, (now - last) / 1000));
        last = now;
        schedule();
    }

    function schedule() {
        if (visible && !document.hidden && !motion.matches) {
            if (!frame) {
                last = performance.now();
                frame = requestAnimationFrame(updateFrame);
            }
        } else {
            cancelAnimationFrame(frame);
            frame = 0;
        }
    }

    const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) stopVoice();
        schedule();
    });
    const dimensions = new ResizeObserver(() => render(0));
    visibility.observe(canvas);
    dimensions.observe(canvas);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);

    return {
        play: (name) => play(name, true),
        setSound(enabled) {
            sound = enabled;
            if (!sound) stopVoice();
        },
        dispose() {
            cancelAnimationFrame(frame);
            stopVoice();
            visibility.disconnect();
            dimensions.disconnect();
            document.removeEventListener("visibilitychange", schedule);
            motion.removeEventListener("change", schedule);
            if (texture) renderer.deleteTexture(texture);
            renderer.dispose();
        },
    };
}

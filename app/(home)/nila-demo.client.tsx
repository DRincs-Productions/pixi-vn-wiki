"use client";

import { Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

const expressions = [
    ["hello", "Hello"],
    ["happy", "Happy"],
    ["surprised", "Surprised"],
    ["thinking", "Thinking"],
    ["curious", "Curious"],
    ["wink", "Wink"],
    ["smooth", "Lip-sync"],
    ["physics", "Physics"],
    ["wave", "Wave"],
] as const;

type NilaRuntime = Awaited<ReturnType<typeof import("./nila-runtime").startNila>>;

export function NilaDemo() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const runtimeRef = useRef<NilaRuntime | null>(null);
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);
    const [sound, setSound] = useState(false);
    const [expression, setExpression] = useState({ name: "", line: "" });
    const [cost, setCost] = useState<number>();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const controller = new AbortController();
        const { signal } = controller;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();

                void (async () => {
                    try {
                        const { startNila } = await import("./nila-runtime");
                        if (signal.aborted) return;
                        const runtime = await startNila(canvas, {
                            signal,
                            onExpression: (name, line) => setExpression({ name, line }),
                            onCost: setCost,
                        });
                        if (signal.aborted) {
                            runtime.dispose();
                            return;
                        }
                        runtimeRef.current = runtime;
                        setReady(true);
                    } catch {
                        if (!signal.aborted) setFailed(true);
                    }
                })();
            },
            { rootMargin: "240px" },
        );
        observer.observe(canvas);

        return () => {
            controller.abort();
            observer.disconnect();
            runtimeRef.current?.dispose();
            runtimeRef.current = null;
        };
    }, []);

    return (
        <figure className={styles.nilaDemo} aria-label="NILA, the Rigby2D mascot, animated live">
            <div className={styles.nilaStage}>
                <canvas ref={canvasRef} aria-hidden />
                {!ready && (
                    <Image
                        src="/home/nila/thumbnail.png"
                        alt="NILA, the Rigby2D mascot"
                        fill
                        sizes="(max-width: 700px) 90vw, 480px"
                        unoptimized
                    />
                )}
                <div className={styles.nilaSpeech} aria-live="polite">
                    {expression.line && <span>{expression.line}</span>}
                </div>
                <button
                    className={styles.nilaSound}
                    type="button"
                    aria-pressed={sound}
                    disabled={!ready}
                    onClick={() => {
                        runtimeRef.current?.setSound(!sound);
                        setSound(!sound);
                    }}
                >
                    {sound ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}
                    {sound ? "Sound on" : "Sound off"}
                </button>
                <div className={styles.nilaStatus}>
                    <span className={styles.nilaLive}>
                        <span data-live={ready} aria-hidden />
                        {failed ? "NILA’s animation is unavailable." : "Live: Rigby2D runtime"}
                    </span>
                    {cost !== undefined && (
                        <span className={styles.nilaCost}>{cost.toFixed(2)} ms per frame</span>
                    )}
                </div>
            </div>
            <figcaption className={styles.nilaCaption}>
                <fieldset
                    className={styles.nilaControls}
                    aria-label="NILA’s expressions"
                    disabled={!ready}
                >
                    {expressions.map(([name, label]) => (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={expression.name === name}
                            onClick={() => runtimeRef.current?.play(name)}
                        >
                            {label}
                        </button>
                    ))}
                </fieldset>
            </figcaption>
        </figure>
    );
}

"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

const expressions = [
    "hello",
    "happy",
    "surprised",
    "thinking",
    "curious",
    "wink",
    "smooth",
    "physics",
    "wave",
] as const;

type NilaRuntime = Awaited<ReturnType<typeof import("./nila-runtime").startNila>>;

export function NilaDemo() {
    const t = useTranslations("Nila");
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
        <figure className={styles.nilaDemo} aria-label={t("label")}>
            <div className={styles.nilaStage}>
                <canvas ref={canvasRef} aria-hidden />
                {!ready && (
                    <Image
                        src="/home/nila/thumbnail.png"
                        alt={t("image_alt")}
                        fill
                        sizes="(max-width: 700px) 90vw, 480px"
                        unoptimized
                    />
                )}
                <div className={styles.nilaSpeech} aria-live="polite">
                    {expression.line && (
                        <span>
                            {t.has(`line_${expression.name}`)
                                ? `“${t(`line_${expression.name}`)}”`
                                : expression.line}
                        </span>
                    )}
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
                    {sound ? t("sound_on") : t("sound_off")}
                </button>
                <div className={styles.nilaStatus}>
                    <span className={styles.nilaLive}>
                        <span data-live={ready} aria-hidden />
                        {failed ? t("unavailable") : t("live")}
                    </span>
                    {cost !== undefined && (
                        <span className={styles.nilaCost}>
                            {t("frame_cost", { cost: cost.toFixed(2) })}
                        </span>
                    )}
                </div>
            </div>
            <figcaption className={styles.nilaCaption}>
                <fieldset
                    className={styles.nilaControls}
                    aria-label={t("expressions_label")}
                    disabled={!ready}
                >
                    {expressions.map((name) => (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={expression.name === name}
                            onClick={() => runtimeRef.current?.play(name)}
                        >
                            {t(`expression_${name}`)}
                        </button>
                    ))}
                </fieldset>
            </figcaption>
        </figure>
    );
}

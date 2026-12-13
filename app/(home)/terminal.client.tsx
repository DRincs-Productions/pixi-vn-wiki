"use client";

import { DenoIcon } from "@/components/ui/icons";
import { Check, Copy, Download, Gamepad2, Terminal as TerminalIcon } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./home.module.css";

const tools = [
    {
        label: "Bun",
        icon: "/home/bun.svg",
        href: "https://bun.sh/docs/installation",
        command: "bun create pixi-vn@latest",
    },
    {
        label: "Node.js",
        icon: "/home/nodejs.svg",
        href: "https://nodejs.org/en/download",
        command: "npm create pixi-vn@latest",
    },
    {
        label: "Deno",
        icon: DenoIcon,
        href: "https://docs.deno.com/runtime/getting_started/installation/",
        command: "deno create npm:pixi-vn@latest",
    },
    {
        label: "pnpm",
        icon: "/home/pnpm.svg",
        href: "https://pnpm.io/installation",
        command: "pnpm create pixi-vn@latest",
    },
] as const;

export function Terminal() {
    const t = useTranslations("Terminal");
    const [active, setActive] = useState(0);
    const [copy, setCopy] = useState<{ command: string; done: boolean }>();
    const [run, setRun] = useState(0);
    const terminalRef = useRef<HTMLDivElement>(null);
    const { label, href, command } = tools[active];
    const feedback = copy?.command === command ? copy : undefined;
    const commandStart = command.indexOf(" ");

    useEffect(() => {
        const terminal = terminalRef.current;
        if (!terminal) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setRun((current) => current || 1);
                observer.disconnect();
            },
            { threshold: 0.25 },
        );
        observer.observe(terminal);
        return () => observer.disconnect();
    }, []);

    async function copyCommand() {
        try {
            await navigator.clipboard.writeText(command);
            setCopy({ command, done: true });
        } catch {
            setCopy({ command, done: false });
        }
    }

    return (
        <>
            <p>{t("intro")}</p>
            <fieldset
                className={`${styles.choiceTabs} ${styles.toolTabs}`}
                aria-label={t("tooling_label")}
            >
                {tools.map(({ icon: Icon, label }, index) => (
                    <button
                        key={label}
                        type="button"
                        aria-pressed={index === active}
                        onClick={() => {
                            setActive(index);
                            setCopy(undefined);
                        }}
                    >
                        {typeof Icon === "string" ? (
                            <Image src={Icon} alt="" width={20} height={20} unoptimized />
                        ) : (
                            <Icon width={20} height={20} aria-hidden />
                        )}
                        {label}
                    </button>
                ))}
            </fieldset>
            <a className={styles.textLink} href={href}>
                <Download aria-hidden /> {t("install", { tool: label })}
            </a>
            <div className={styles.terminalControls}>
                <button
                    className={styles.terminalReplay}
                    type="button"
                    onClick={() => setRun((current) => current + 1)}
                    aria-label={t("try_it_label")}
                >
                    {t("try_it")}
                </button>
                <div className={styles.terminalCopy}>
                    <code>
                        {command.slice(0, commandStart)}{" "}
                        <span>{command.slice(commandStart + 1)}</span>
                    </code>
                    <button type="button" onClick={copyCommand} aria-label={t("copy_label")}>
                        {feedback?.done ? <Check aria-hidden /> : <Copy aria-hidden />}
                    </button>
                </div>
            </div>
            <small className={styles.terminalStatus} role="status">
                {feedback && (feedback.done ? t("copied") : t("copy_failed"))}
            </small>
            <div
                className={styles.terminal}
                ref={terminalRef}
                onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setRun((current) => current + 1);
                }}
            >
                <div className={styles.stageBar}>
                    <span>
                        <TerminalIcon aria-hidden /> {t("terminal")}
                    </span>
                    <span className={styles.terminalLight} aria-hidden />
                </div>
                <div
                    key={`${command}-${run}`}
                    className={styles.terminalBody}
                    data-playing={run > 0}
                    style={{ "--command-steps": command.length } as CSSProperties}
                    aria-hidden
                >
                    <code className={styles.terminalInput}>
                        <b>$</b> <span>{command}</span>
                    </code>
                    <div className={styles.terminalPrompts}>
                        <div>
                            <b>◇</b> {t("project_name")}
                            <br />│ {t("project_name_value")}
                        </div>
                        <div>
                            <b>◆</b> {t("choose_template")}
                            <br />│ ● {t("template_visual_novel")}
                            <br />│ ○ {t("template_point_and_click")}
                            <br />│ ○ {t("template_interactive_fiction")}
                        </div>
                    </div>
                    <div className={styles.terminalLaunch}>
                        <strong>
                            <Gamepad2 /> {t("preview_title")}
                        </strong>
                        <span>{t("launched")}</span>
                    </div>
                </div>
            </div>
        </>
    );
}

"use client";

import { Check, Copy, Download, Gamepad2, Terminal as TerminalIcon } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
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
        icon: "/home/deno.svg",
        darkIcon: "/home/deno-dark.svg",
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
            <p>Choose your tooling, install it, and run the starter.</p>
            <fieldset
                className={`${styles.choiceTabs} ${styles.toolTabs}`}
                aria-label="Project tooling"
            >
                {tools.map((tool, index) => (
                    <button
                        key={tool.label}
                        type="button"
                        aria-pressed={index === active}
                        onClick={() => {
                            setActive(index);
                            setCopy(undefined);
                        }}
                    >
                        <Image
                            src={tool.icon}
                            alt=""
                            width={20}
                            height={20}
                            className={"darkIcon" in tool ? "dark:hidden" : undefined}
                            unoptimized
                        />
                        {"darkIcon" in tool && (
                            <Image
                                src={tool.darkIcon}
                                alt=""
                                width={20}
                                height={20}
                                className="hidden dark:block"
                                unoptimized
                            />
                        )}
                        {tool.label}
                    </button>
                ))}
            </fieldset>
            <a className={styles.textLink} href={href}>
                <Download aria-hidden /> Install {label}
            </a>
            <div className={styles.terminalControls}>
                <button
                    className={styles.terminalReplay}
                    type="button"
                    onClick={() => setRun((current) => current + 1)}
                    aria-label="Try it out: replay the terminal demo"
                >
                    Try it out
                </button>
                <div className={styles.terminalCopy}>
                    <code>
                        {command.slice(0, commandStart)}{" "}
                        <span>{command.slice(commandStart + 1)}</span>
                    </code>
                    <button type="button" onClick={copyCommand} aria-label="Copy starter command">
                        {feedback?.done ? <Check aria-hidden /> : <Copy aria-hidden />}
                    </button>
                </div>
            </div>
            <small className={styles.terminalStatus} role="status">
                {feedback &&
                    (feedback.done ? "Command copied" : "Select the command to copy it manually")}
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
                        <TerminalIcon aria-hidden /> Terminal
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
                            <b>◇</b> Project name
                            <br />│ My Game
                        </div>
                        <div>
                            <b>◆</b> Choose a game template
                            <br />│ ● Visual Novel
                            <br />│ ○ Point &amp; Click
                            <br />│ ○ Interactive Fiction
                        </div>
                    </div>
                    <div className={styles.terminalLaunch}>
                        <strong>
                            <Gamepad2 /> Pixi’VN Preview
                        </strong>
                        <span>New game launched!</span>
                    </div>
                </div>
            </div>
        </>
    );
}

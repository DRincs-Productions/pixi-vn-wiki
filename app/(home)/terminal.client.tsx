"use client";

import { Check, Copy, Download, Terminal as TerminalIcon } from "lucide-react";
import { useState } from "react";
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
        icon: "/nodejs.svg",
        href: "https://nodejs.org/en/download",
        command: "npm create pixi-vn@latest",
    },
    {
        label: "Deno",
        icon: "/home/deno.svg",
        href: "https://docs.deno.com/runtime/getting_started/installation/",
        command: "deno create npm:pixi-vn@latest",
    },
    {
        label: "Yarn",
        icon: "/home/yarn.svg",
        href: "https://yarnpkg.com/getting-started/install",
        command: "yarn dlx create-pixi-vn@latest",
    },
] as const;

export function Terminal() {
    const [active, setActive] = useState(1);
    const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
    const { label, href, command } = tools[active];

    async function copyCommand() {
        try {
            await navigator.clipboard.writeText(command);
            setCopy("copied");
        } catch {
            setCopy("failed");
        }
    }

    return (
        <>
            <p>
                Choose your tooling, install it, and run the starter. Yarn uses Node.js underneath.
            </p>
            <fieldset className={styles.pills} aria-label="Project tooling">
                {tools.map((tool, index) => (
                    <button
                        key={tool.label}
                        type="button"
                        aria-pressed={index === active}
                        onClick={() => {
                            setActive(index);
                            setCopy("idle");
                        }}
                    >
                        <Image src={tool.icon} alt="" width={18} height={18} unoptimized />{" "}
                        {tool.label}
                    </button>
                ))}
            </fieldset>
            <a className={styles.textLink} href={href}>
                <Download aria-hidden /> Install {label}
            </a>
            <div className={styles.terminal}>
                <div className={styles.stageBar}>
                    <span>
                        <TerminalIcon aria-hidden /> Terminal
                    </span>
                    <button type="button" onClick={copyCommand} aria-label="Copy starter command">
                        {copy === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
                    </button>
                </div>
                <div className={styles.terminalBody}>
                    <code key={command}>
                        <b aria-hidden>$</b> {command}
                    </code>
                    <span aria-hidden>
                        ◇ Project name
                        <br />│ My Game
                        <br />◆ Choose a game template
                    </span>
                    <small role="status">
                        {copy === "copied"
                            ? "Command copied"
                            : copy === "failed"
                              ? "Select the command to copy it manually"
                              : ""}
                    </small>
                </div>
            </div>
        </>
    );
}

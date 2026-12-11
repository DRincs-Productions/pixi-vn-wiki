"use client";

import DynamicLink from "@/components/dynamiclink";
import { MatkDownIcon, PixiJSIcon, TanstackIcon } from "@/components/ui/icons";
import { ArrowUpRight, Clapperboard } from "lucide-react";
import { useState } from "react";
import styles from "./home.module.css";

const stack = [
    {
        name: "PixiJS",
        Icon: PixiJSIcon,
        heading: "A GPU-powered stage",
        description:
            "Draw sprites, text, filters, and effects on a fast 2D canvas using WebGL or WebGPU. Pixi’VN tracks your scene so it can be restored when a player loads a save.",
        href: "/start/canvas",
    },
    {
        name: "Anime.js",
        Icon: Clapperboard,
        heading: "Animate on a timeline",
        description:
            "Build tweens, sequences, and transitions with Anime.js, the animation engine that replaced Motion in Pixi’VN. Open the visual editor to inspect playback, scrub the timeline, and refine timings and easing.",
        href: "/start/canvas-animation",
    },
    {
        name: "Markdown",
        Icon: MatkDownIcon,
        heading: "Style the words on the page",
        description:
            "Use Markdown for dialogue and narration. When a scene needs custom markup or typography, render HTML and style it with CSS in your interface.",
        href: "/start/interface",
    },
    {
        name: "TanStack",
        Icon: TanstackIcon,
        heading: "Game controls built on web tools",
        description:
            "Pixi’VN’s React templates use TanStack libraries for common interface tasks, from navigating screens to handling keyboard shortcuts with TanStack Hotkeys.",
        href: "/start/templates",
    },
];

export function Wrappers() {
    const [active, setActive] = useState(0);
    const item = stack[active];

    return (
        <section className={styles.stack} aria-labelledby="home-stack">
            <h2 id="home-stack">Built on the tools you know.</h2>
            <fieldset className={styles.stackChoices} aria-label="Explore the technology stack">
                {stack.map(({ name, Icon }, index) => (
                    <button
                        key={name}
                        type="button"
                        aria-pressed={index === active}
                        onClick={() => setActive(index)}
                    >
                        <Icon aria-hidden /> {name}
                    </button>
                ))}
            </fieldset>
            <div className={styles.stackDetail} aria-live="polite">
                <h3>{item.heading}</h3>
                <p>{item.description}</p>
                <DynamicLink className={styles.textLink} href={item.href}>
                    Explore {item.name} in Pixi’VN <ArrowUpRight aria-hidden />
                </DynamicLink>
            </div>
        </section>
    );
}

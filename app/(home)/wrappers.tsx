"use client";

import { MatkDownIcon, PixiJSIcon, TanstackIcon, ViteIcon } from "@/components/ui/icons";
import Image from "next/image";
import { useState } from "react";
import styles from "./home.module.css";

const stack = [
    {
        name: "PixiJS",
        Icon: PixiJSIcon,
        heading: "A GPU-powered stage",
        description:
            "Draw sprites, text, filters, and effects on a fast 2D canvas using WebGL or WebGPU. Pixi’VN tracks your scene so it can be restored when a player loads a save.",
        image: "pixijs",
        alt: "A game canvas rendering a night canal with moving petals and layered scenery",
    },
    {
        name: "Anime.js",
        Icon: "/home/animejs.svg",
        heading: "Animate on a timeline",
        description:
            "Fine-tune every animation with Anime.js, from keyframes and timing to easing. Use the visual editor to scrub the timeline and adjust details while PixiJS’s ticker drives playback. Pixi’VN also includes ready-to-use transitions and effects.",
        image: "animejs",
        alt: "A visual animation editor with a petal preview, keyframes, and an easing curve",
    },
    {
        name: "Markdown",
        Icon: MatkDownIcon,
        heading: "Write your story in Markdown",
        description:
            "Already know Markdown? You can use it for dialogue and narration in every template. Use HTML and CSS when you want more control over how a scene looks.",
        image: "markdown",
        alt: "A Markdown source document beside the same story rendered with typography and color",
    },
    {
        name: "TanStack",
        Icon: TanstackIcon,
        heading: "A full React toolkit with devtools",
        description:
            "Pixi’VN’s React templates use TanStack libraries for screen navigation and keyboard shortcuts. The accompanying developer tools let you inspect routes and see what’s happening while the game runs.",
        image: "tanstack",
        alt: "A running game alongside developer panels for inspecting routes and game state",
    },
    {
        name: "Vite",
        Icon: ViteIcon,
        heading: "Reactive development",
        description:
            "Vite, vite! Start your game quickly and see changes as you work. Pixi’VN’s Vite plugin exposes testing APIs during development and generates TypeScript types for labels and characters, giving you and your coding agent type checks and autocomplete.",
        image: "vite",
        alt: "A violet and blue lightning bolt streaking past a browser preview",
    },
];

export function Wrappers() {
    const [active, setActive] = useState(0);
    const item = stack[active];

    return (
        <section className={styles.stack} aria-labelledby="home-stack">
            <h2 id="home-stack">Built on the shoulders of giants.</h2>
            <fieldset className={styles.stackChoices} aria-label="Explore the technology stack">
                {stack.map(({ name, Icon }, index) => (
                    <button
                        key={name}
                        type="button"
                        aria-pressed={index === active}
                        onClick={() => setActive(index)}
                    >
                        {typeof Icon === "string" ? (
                            <Image
                                src={Icon}
                                alt=""
                                width={27}
                                height={27}
                                className="invert dark:invert-0"
                            />
                        ) : (
                            <Icon aria-hidden />
                        )}
                        {name}
                    </button>
                ))}
            </fieldset>
            <div className={styles.stackDetail}>
                <div aria-live="polite">
                    <h3>{item.heading}</h3>
                    <p>{item.description}</p>
                </div>
                <Image
                    key={item.image}
                    className={styles.stackArt}
                    src={`/home/stack/${item.image}.webp`}
                    alt={item.alt}
                    width={900}
                    height={600}
                    sizes="(max-width: 700px) 85vw, 360px"
                />
            </div>
        </section>
    );
}

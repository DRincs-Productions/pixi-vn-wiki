"use client";

import {
    AnimeJsIcon,
    MatkDownIcon,
    PixiJSIcon,
    TanstackIcon,
    ViteIcon,
} from "@/components/ui/icons";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import styles from "./home.module.css";

const stack = [
    { name: "PixiJS", Icon: PixiJSIcon, key: "pixijs" },
    { name: "Anime.js", Icon: AnimeJsIcon, key: "animejs" },
    { name: "Markdown", Icon: MatkDownIcon, key: "markdown" },
    { name: "TanStack", Icon: TanstackIcon, key: "tanstack" },
    { name: "Vite", Icon: ViteIcon, key: "vite" },
] as const;

export function Wrappers() {
    const t = useTranslations("Stack");
    const [active, setActive] = useState(0);
    const item = stack[active];

    return (
        <section className={styles.stack} aria-labelledby="home-stack">
            <h2 id="home-stack">{t("title")}</h2>
            <fieldset className={styles.stackChoices} aria-label={t("choices_label")}>
                {stack.map(({ name, Icon }, index) => (
                    <button
                        key={name}
                        type="button"
                        aria-pressed={index === active}
                        onClick={() => setActive(index)}
                    >
                        <Icon aria-hidden />
                        {name}
                    </button>
                ))}
            </fieldset>
            <div className={styles.stackDetail}>
                <div aria-live="polite">
                    <h3>{t(`${item.key}_heading`)}</h3>
                    <p>{t(`${item.key}_description`)}</p>
                </div>
                <Image
                    key={item.key}
                    className={styles.stackArt}
                    src={`/home/stack/${item.key}.webp`}
                    alt={t(`${item.key}_alt`)}
                    width={900}
                    height={600}
                    sizes="(max-width: 700px) 85vw, 360px"
                />
            </div>
        </section>
    );
}

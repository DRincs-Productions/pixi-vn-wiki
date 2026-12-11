"use client";

import Mascot from "@/app/mascot_fullbody.png";
import { DiscordIcon } from "@/components/ui/icons";
import { discordUrl } from "@/lib/shared";
import { ArrowDownRight, ArrowUpRight, BookOpen, Gamepad2, MousePointer2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import DynamicLink from "@/components/dynamiclink";
import { useState } from "react";
import styles from "./home.module.css";

const demos = [
    { label: "demo_visual_novel", name: "visual-novel", Icon: Gamepad2 },
    { label: "demo_interactive_fiction", name: "interactive-fiction", Icon: BookOpen },
    { label: "demo_point_and_click", name: "point-and-click", Icon: MousePointer2 },
] as const;

export function Hero() {
    const t = useTranslations("HomePage");
    const [active, setActive] = useState(0);
    const demo = demos[active];
    const url = `https://pixi-vn-${demo.name}-example.pages.dev/demo`;

    return (
        <section className={styles.hero} aria-labelledby="home-title">
            <div className={styles.heroLayout}>
                <div className={styles.heroCopy}>
                    <h1 id="home-title">
                        Stories are
                        <br />
                        meant to be <em>played.</em>
                    </h1>
                    <p>
                        Pixi’VN is the open-source web game engine for visual novels, interactive
                        fiction, point-and-click adventures, and whatever story you build next.
                    </p>
                    <div className={styles.actions}>
                        <DynamicLink className={styles.primary} href="/start">
                            {t("getting_started")} <ArrowDownRight aria-hidden />
                        </DynamicLink>
                        <a
                            className={styles.discord}
                            href={discordUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <DiscordIcon aria-hidden /> {t("discord")}
                        </a>
                    </div>
                </div>
                <div className={styles.stage}>
                    <Image
                        src={Mascot}
                        alt=""
                        sizes="(max-width: 700px) 90px, 210px"
                        className={styles.mascot}
                    />
                    <div className={styles.stageBar}>
                        <span>
                            <Gamepad2 aria-hidden /> Playable demos
                        </span>
                        <a
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${t(demo.label)} in a new tab`}
                        >
                            <ArrowUpRight aria-hidden />
                        </a>
                    </div>
                    <iframe key={url} src={url} title={t(demo.label)} allowFullScreen />
                    <fieldset className={styles.demoChoices} aria-label="Choose a demo">
                        {demos.map(({ label, Icon }, index) => (
                            <button
                                key={label}
                                type="button"
                                aria-pressed={active === index}
                                onClick={() => setActive(index)}
                            >
                                <Icon aria-hidden /> {t(label)}
                            </button>
                        ))}
                    </fieldset>
                </div>
            </div>
        </section>
    );
}

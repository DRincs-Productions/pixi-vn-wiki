"use client";

import { Markdown } from "@/components/ui/markdown";
import { cn } from "@/lib/cn";
import { Braces, CodeXml, PenLine } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import styles from "./home.module.css";

const WritingTabs = [
    {
        name: "ink",
        value: "ink",
        Icon: PenLine,
        descriptionKey: "write_description_ink",
    },
    {
        name: "TypeScript",
        value: "ts",
        Icon: CodeXml,
        descriptionKey: "write_description_ts",
    },
    {
        name: "JSON",
        value: "json",
        Icon: Braces,
        descriptionKey: "write_description_json",
    },
] as const;
export function Writing({
    tabs: tabContents,
}: {
    tabs: Record<(typeof WritingTabs)[number]["value"], ReactNode>;
}) {
    const t = useTranslations("Introduction");
    const [tab, setTab] = useState<(typeof WritingTabs)[number]["value"]>("ink");
    const activeTab = WritingTabs.find((item) => item.value === tab);

    return (
        <div className="col-span-full">
            <fieldset className={cn(styles.pills, "mb-4")} aria-label="Story language">
                {WritingTabs.map(({ name, value, Icon }) => (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={value === tab}
                        onClick={() => setTab(value)}
                    >
                        <Icon aria-hidden /> {name}
                    </button>
                ))}
            </fieldset>
            {activeTab && (
                <Markdown className="mb-4 text-fd-muted-foreground">
                    {t(activeTab.descriptionKey)}
                </Markdown>
            )}
            {Object.entries(tabContents).map(([key, value]) => (
                <div
                    key={key}
                    aria-hidden={key !== tab}
                    className={cn("animate-fd-fade-in", key !== tab && "hidden")}
                >
                    {value}
                </div>
            ))}
        </div>
    );
}

import { KofiIcon, KofiLogo } from "@/components/ui/icons";
import { isLocalDev } from "@/lib/dev-mode";
import {
    fetchAllContributors,
    fetchCrowdinTranslators,
    fetchKofiSupporters,
} from "@/lib/get-contributors";
import { contributorRepos, gitConfig, kofiUrl } from "@/lib/shared";
import { Heart } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import styles from "./home.module.css";
import translatorsPreview from "./translators-preview.json";

export async function Contributing() {
    const t = await getTranslations("Contributing");

    return (
        <section aria-labelledby="home-community">
            <div className={styles.communityIntro}>
                <div>
                    <h2 id="home-community">{t("title")}</h2>
                    <p className="mt-3 text-fd-muted-foreground">{t("subtitle")}</p>
                </div>
                <a
                    className={styles.kofi}
                    href={kofiUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Support Pixi’VN on Ko-fi"
                >
                    <KofiLogo className="h-8 w-auto" />
                </a>
            </div>
            <div className={styles.communityGroups}>
                <KofiSupporters />
                <GithubContributors />
                <CrowdinTranslators />
            </div>
        </section>
    );
}

async function KofiSupporters() {
    const t = await getTranslations("Contributing");
    const supporters = await fetchKofiSupporters();

    return (
        <CommunityGroup
            variant="supporters"
            title={t("supporters")}
            people={supporters.map((supporter) => ({
                key: supporter.name,
                name: supporter.name,
                href: supporter.link,
                avatarUrl: supporter.icon,
                count: supporter.coffees,
                unit: "coffee",
            }))}
        />
    );
}

async function GithubContributors() {
    const t = await getTranslations("Contributing");
    const contributors = await fetchAllContributors(gitConfig.user, contributorRepos);

    return (
        <CommunityGroup
            variant="contributors"
            title={t("contributors")}
            people={contributors.map((contributor) => ({
                key: contributor.login,
                name: contributor.login,
                href: `https://github.com/${contributor.login}`,
                avatarUrl: contributor.avatar_url,
                count: contributor.contributions,
                unit: "contribution",
            }))}
        />
    );
}

async function CrowdinTranslators() {
    const t = await getTranslations("Contributing");
    const translators = await fetchCrowdinTranslators();
    const people = isLocalDev && translators.length === 0 ? translatorsPreview : translators;

    return (
        <CommunityGroup
            variant="translators"
            title={t("translators")}
            people={people.map((translator) => ({
                key: translator.login,
                name: translator.name || translator.login,
                href: translator.profileUrl,
                avatarUrl: translator.avatarUrl,
            }))}
        />
    );
}

type CommunityPerson = {
    key: string;
    name: string;
    href?: string;
    avatarUrl?: string;
} & ({ count: number; unit: "coffee" | "contribution" } | { count?: undefined });

function CommunityGroup({
    variant,
    title,
    people,
}: {
    variant: "supporters" | "contributors" | "translators";
    title: string;
    people: CommunityPerson[];
}) {
    const compact = variant === "translators";

    return (
        <div className={styles.communityGroup} data-group={variant}>
            <div className={styles.communityGroupHeading}>
                <h3>
                    {variant === "supporters" && (
                        <Heart className={styles.communityHeart} size={20} aria-hidden="true" />
                    )}
                    {title}
                </h3>
            </div>
            {people.length > 0 && (
                <ul className={styles.communityRoster}>
                    {people.map((person) => {
                        const content = (
                            <>
                                <span className={styles.communityAvatar} aria-hidden="true">
                                    {person.avatarUrl ? (
                                        <Image
                                            src={person.avatarUrl}
                                            alt=""
                                            width={40}
                                            height={40}
                                            unoptimized
                                            loading="lazy"
                                        />
                                    ) : (
                                        person.name.slice(0, 1).toUpperCase()
                                    )}
                                </span>
                                {!compact && (
                                    <span className={styles.communityName}>{person.name}</span>
                                )}
                                {person.count !== undefined && (
                                    <span className={styles.communityCount}>
                                        {person.unit === "coffee" && (
                                            <KofiIcon className="size-4" aria-hidden="true" />
                                        )}
                                        {person.unit === "coffee" ? (
                                            <>
                                                {person.count}
                                                <span>
                                                    {person.count === 1 ? " coffee" : " coffees"}
                                                </span>
                                            </>
                                        ) : (
                                            `${person.count.toLocaleString("en")} ${person.count === 1 ? "contribution" : "contributions"}`
                                        )}
                                    </span>
                                )}
                            </>
                        );

                        return (
                            <li key={person.key}>
                                {person.href ? (
                                    <a
                                        className={styles.communityPerson}
                                        aria-label={compact ? person.name : undefined}
                                        title={compact ? person.name : undefined}
                                        href={person.href}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    <div className={styles.communityPerson}>{content}</div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

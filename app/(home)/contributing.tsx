import { KofiIcon, KofiLogo } from "@/components/ui/icons";
import {
    fetchAllContributors,
    fetchCrowdinTranslators,
    fetchKofiSupporters,
} from "@/lib/get-contributors";
import { contributorRepos, gitConfig, kofiUrl } from "@/lib/shared";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import styles from "./home.module.css";

export async function Contributing() {
    const t = await getTranslations("Contributing");

    return (
        <section className={styles.community} aria-labelledby="home-community">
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
        <div>
            <h3>{t("supporters")}</h3>
            {supporters.length === 0 && (
                <a className={styles.textLink} href={kofiUrl}>
                    Visit Ko-fi
                </a>
            )}
            <div className="flex flex-row flex-wrap items-center gap-2">
                {supporters.map((supporter) => {
                    const className =
                        "flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3 py-1.5 text-sm";
                    const content = (
                        <>
                            {supporter.icon && (
                                <Image
                                    src={supporter.icon}
                                    alt={`${supporter.name}'s icon`}
                                    unoptimized
                                    width={20}
                                    height={20}
                                    loading="lazy"
                                    className="size-5 rounded-full"
                                />
                            )}
                            <span>{supporter.name}</span>
                            <span className="flex items-center gap-1 text-fd-muted-foreground">
                                <KofiIcon className="size-4" />
                                {supporter.coffees}
                            </span>
                        </>
                    );

                    return supporter.link ? (
                        <a
                            key={supporter.name}
                            href={supporter.link}
                            target="_blank"
                            rel="noreferrer noopener"
                            className={`${className} transition-colors hover:bg-fd-accent`}
                        >
                            {content}
                        </a>
                    ) : (
                        <div key={supporter.name} className={className}>
                            {content}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

async function GithubContributors() {
    const t = await getTranslations("Contributing");
    const contributors = await fetchAllContributors(gitConfig.user, contributorRepos);

    return (
        <AvatarGroup
            title={t("contributors")}
            fallback={{
                href: `https://github.com/${gitConfig.user}/${gitConfig.repo}/graphs/contributors`,
                label: "View contributors on GitHub",
            }}
            people={contributors.map((contributor) => ({
                key: contributor.login,
                href: `https://github.com/${contributor.login}`,
                avatarUrl: contributor.avatar_url,
                alt: `${contributor.login}'s avatar`,
            }))}
        />
    );
}

async function CrowdinTranslators() {
    const t = await getTranslations("Contributing");
    const translators = await fetchCrowdinTranslators();

    return (
        <AvatarGroup
            title={t("translators")}
            fallback={{
                href: "https://crowdin.com/project/pixi-vn",
                label: "Visit the Crowdin project",
            }}
            people={translators.map((translator) => ({
                key: translator.login,
                href: translator.profileUrl,
                avatarUrl: translator.avatarUrl,
                alt: `${translator.name || translator.login}'s avatar`,
            }))}
        />
    );
}

function AvatarGroup({
    title,
    people,
    fallback,
}: {
    title: string;
    people: { key: string; href: string; avatarUrl: string; alt: string }[];
    fallback: { href: string; label: string };
}) {
    return (
        <div>
            <h3>{title}</h3>
            {people.length === 0 && (
                <a className={styles.textLink} href={fallback.href}>
                    {fallback.label}
                </a>
            )}
            <div className="flex flex-row flex-wrap items-center md:pe-3">
                {people.map((person, i) => (
                    <a
                        key={person.key}
                        href={person.href}
                        rel="noreferrer noopener"
                        target="_blank"
                        title={person.key}
                        className="size-10 overflow-hidden rounded-full border-2 border-fd-background bg-fd-background motion-safe:transition-transform motion-safe:duration-200 hover:z-50 motion-safe:hover:scale-110 md:-mr-2 md:size-11"
                        style={{ zIndex: people.length - i }}
                    >
                        <Image
                            src={person.avatarUrl}
                            alt={person.alt}
                            unoptimized
                            width={48}
                            height={48}
                            loading="lazy"
                            className="size-full"
                        />
                    </a>
                ))}
            </div>
        </div>
    );
}

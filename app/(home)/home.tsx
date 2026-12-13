import { Contributing } from "@/app/(home)/contributing";
import { Hero } from "@/app/(home)/hero.client";
import { InterfaceGallery } from "@/app/(home)/interface-gallery";
import { NilaDemo } from "@/app/(home)/nila-demo.client";
import { Terminal } from "@/app/(home)/terminal.client";
import { Wrappers } from "@/app/(home)/wrappers";
import { Workflow } from "@/app/(home)/workflow.client";
import { AnybodyCanWrite } from "@/app/(home)/writing";
import { HomeJsonLd } from "@/components/json-ld";
import {
    BaseIcon,
    CloudeIcon,
    CodexBlossomIcon,
    GooglePlayLogo,
    ItchLogo,
    MotionIcon,
    OpenCodeIcon,
    ReactIcon,
    RedditLogo,
    ShadcnIcon,
    SpineLogo,
    SteamLogo,
    TailwindcssIcon,
    VeniceIcon,
} from "@/components/ui/icons";
import { homeDescription } from "@/lib/metadata";
import { ArrowUpRight, Braces, CodeXml, Gamepad2, Monitor } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import DynamicLink from "@/components/dynamiclink";
import styles from "./home.module.css";

const agents = [
    { name: "Claude Code", href: "https://claude.com/claude-code", Icon: CloudeIcon },
    { name: "Codex", href: "https://openai.com/codex/", Icon: CodexBlossomIcon },
    { name: "Venice", href: "https://venice.ai/", Icon: VeniceIcon },
    { name: "OpenCode", href: "https://opencode.ai/", Icon: OpenCodeIcon },
];

const interfaceTools = [
    { name: "React", href: "https://react.dev/", Icon: ReactIcon },
    { name: "shadcn/ui", href: "https://ui.shadcn.com/", Icon: ShadcnIcon },
    { name: "Tailwind CSS", href: "https://tailwindcss.com/", Icon: TailwindcssIcon },
    { name: "Base UI", href: "https://base-ui.com/", Icon: BaseIcon },
    { name: "Motion", href: "https://motion.dev/docs/react", Icon: MotionIcon },
];

const rigs = [
    { name: "Rigby2D", logo: "rigby.svg", href: "/start/canvas-rigby2d", width: 26, height: 26 },
    {
        name: "Spine",
        Logo: SpineLogo,
        href: "/start/canvas-spine2d",
        width: 88,
        height: 26,
    },
    {
        name: "Live2D",
        logo: "live2d-light.png",
        darkLogo: "live2d-dark.png",
        href: "/start/canvas-live2d",
        width: 140,
        height: 36,
    },
];

const distributionPlatforms = [
    { name: "Steam", href: "/start/distribution-steam", Logo: SteamLogo },
    { name: "itch.io", href: "/start/distribution-itchio", Logo: ItchLogo },
    { name: "Reddit", href: "/start/distribution-reddit", Logo: RedditLogo },
    { name: "Google Play", href: "/start/distribution-desktop-mobile", Logo: GooglePlayLogo },
];

export default async function Home() {
    const t = await getTranslations("HomePage");
    const tWorkflow = await getTranslations("Workflow");
    const tRigs = await getTranslations("Rigs");
    const tInterface = await getTranslations("Interface");
    const tAi = await getTranslations("AI");

    return (
        <main className={styles.home}>
            <Hero />
            <div className={styles.content}>
                <section className={styles.manifesto} aria-labelledby="home-manifesto">
                    <h2 id="home-manifesto">
                        {t.rich("manifesto_title", {
                            highlight: (chunks) => <span>{chunks}</span>,
                        })}
                    </h2>
                    <div className={styles.manifestoCopy}>
                        <p>{t("manifesto_1")}</p>
                        <p>{t("manifesto_2")}</p>
                    </div>
                </section>

                <section aria-labelledby="home-workflow">
                    <h2 id="home-workflow" className={styles.sectionTitle}>
                        {tWorkflow("title")}
                    </h2>
                    <Workflow>
                        <li className={`${styles.step} ${styles.centeredStep}`}>
                            <span className={styles.stepNumber} aria-hidden>
                                1
                            </span>
                            <h3>{tWorkflow("create_title")}</h3>
                            <Terminal />
                        </li>
                        <li className={`${styles.step} ${styles.centeredStep}`}>
                            <span className={styles.stepNumber} aria-hidden>
                                2
                            </span>
                            <h3>{tWorkflow("language_title")}</h3>
                            <AnybodyCanWrite />
                        </li>
                        <li className={`${styles.step} ${styles.shipping}`}>
                            <span className={styles.stepNumber} aria-hidden>
                                3
                            </span>
                            <h3>{tWorkflow("ship_title")}</h3>
                            <div>
                                <p>{tWorkflow("ship_description")}</p>
                                <p className="text-sm">{tWorkflow("ship_details")}</p>
                                <a className={styles.textLink} href="https://roves.pixi-vn.com/">
                                    {tWorkflow("explore_roves")} <ArrowUpRight aria-hidden />
                                </a>
                            </div>
                            <Image
                                src="/home/play-across-devices.webp"
                                width={1536}
                                height={512}
                                sizes="(max-width: 700px) 80vw, (max-width: 1328px) 44vw, 544px"
                                alt={tWorkflow("ship_image_alt")}
                                className={`${styles.featureImage} ${styles.shippingImage}`}
                            />
                            <div className={styles.shippingPlatforms}>
                                {distributionPlatforms.map(({ name, href, Logo }) => (
                                    <DynamicLink key={name} href={href} aria-label={name}>
                                        <Logo aria-hidden />
                                    </DynamicLink>
                                ))}
                            </div>
                        </li>
                    </Workflow>
                </section>

                <section
                    className={`${styles.feature} ${styles.rigFeature}`}
                    aria-labelledby="home-rigs"
                >
                    <div className={styles.featureCopy}>
                        <h2 id="home-rigs">{tRigs("title")}</h2>
                        <p>{tRigs("description")}</p>
                        <div className={styles.rigLinks}>
                            {rigs.map(({ name, href, Logo, logo, darkLogo, width, height }) => (
                                <DynamicLink
                                    key={name}
                                    href={href}
                                    aria-label={tRigs("guide_label", { name })}
                                >
                                    {Logo ? (
                                        <Logo width={width} height={height} aria-hidden />
                                    ) : (
                                        <Image
                                            src={`/home/${logo}`}
                                            alt=""
                                            width={width}
                                            height={height}
                                            className={darkLogo ? "dark:hidden" : undefined}
                                            unoptimized
                                        />
                                    )}
                                    {darkLogo && (
                                        <Image
                                            src={`/home/${darkLogo}`}
                                            alt=""
                                            width={width}
                                            height={height}
                                            className="hidden dark:block"
                                            unoptimized
                                        />
                                    )}
                                    {name === "Rigby2D" && (
                                        <span className={styles.rigLinkLabel}>{name}</span>
                                    )}
                                </DynamicLink>
                            ))}
                        </div>
                    </div>
                    <NilaDemo />
                </section>

                <section
                    className={`${styles.feature} ${styles.reverse}`}
                    aria-labelledby="home-interface"
                >
                    <div className={styles.featureCopy}>
                        <h2 id="home-interface">{tInterface("title")}</h2>
                        <p>{tInterface("description")}</p>
                        <p>{tInterface("description_2")}</p>
                        <div className={styles.pills}>
                            {interfaceTools.map(({ name, href, Icon }) => (
                                <a key={name} href={href}>
                                    <Icon aria-hidden /> {name}
                                </a>
                            ))}
                        </div>
                    </div>
                    <InterfaceGallery />
                </section>

                <section className={styles.feature} aria-labelledby="home-ai">
                    <div className={styles.featureCopy}>
                        <h2 id="home-ai">{tAi("title")}</h2>
                        <p>{tAi("description")}</p>
                        <p>{tAi("description_2")}</p>
                        <div className={styles.pills}>
                            {agents.map(({ name, href, Icon }) => (
                                <a key={name} href={href}>
                                    <Icon aria-hidden />
                                    {name}
                                </a>
                            ))}
                        </div>
                        <a
                            className={styles.textLink}
                            href="https://github.com/ChromeDevTools/chrome-devtools-mcp"
                        >
                            {tAi("explore_devtools")} <ArrowUpRight aria-hidden />
                        </a>
                        <DynamicLink className={styles.textLink} href="/start#agent-skills">
                            {tAi("install_skills")} <ArrowUpRight aria-hidden />
                        </DynamicLink>
                    </div>
                    <div className={styles.visual}>
                        <div className={styles.stageBar}>
                            <span>
                                <CodeXml aria-hidden /> {tAi("playtest_title")}
                            </span>
                        </div>
                        <ol className={styles.playtest}>
                            <li>
                                <Monitor aria-hidden /> <span>{tAi("playtest_open")}</span>
                            </li>
                            <li>
                                <Gamepad2 aria-hidden /> <span>{tAi("playtest_play")}</span>
                            </li>
                            <li>
                                <Braces aria-hidden /> <span>{tAi("playtest_inspect")}</span>
                            </li>
                        </ol>
                        <Image
                            src="/home/ai-browser-playtest.webp"
                            width={1440}
                            height={600}
                            sizes="(max-width: 700px) 90vw, (max-width: 1328px) 48vw, 600px"
                            alt={tAi("playtest_image_alt")}
                            className={styles.playtestImage}
                        />
                    </div>
                </section>

                <Wrappers />
                <Contributing />
            </div>
            <HomeJsonLd description={homeDescription} />
        </main>
    );
}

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
    GooglePlayLogo,
    ItchLogo,
    MotionIcon,
    OpenCodeIcon,
    ReactIcon,
    RedditLogo,
    ShadcnIcon,
    SteamLogo,
    TailwindcssIcon,
    VeniceIcon,
} from "@/components/ui/icons";
import { homeDescription } from "@/lib/metadata";
import { ArrowUpRight, Braces, CodeXml, Gamepad2, Monitor } from "lucide-react";
import Image from "next/image";
import DynamicLink from "@/components/dynamiclink";
import styles from "./home.module.css";

const agents = [
    { name: "Claude Code", href: "https://claude.com/claude-code", Icon: CloudeIcon },
    { name: "Codex", href: "https://openai.com/codex/", Icon: "/home/codex-blossom.svg" },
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
        logo: "spine.svg",
        darkLogo: "spine-bright.svg",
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

export default function Home() {
    return (
        <main className={styles.home}>
            <Hero />
            <div className={styles.content}>
                <section className={styles.manifesto} aria-labelledby="home-manifesto">
                    <h2 id="home-manifesto">
                        A <span>story-first</span> engine, built from the ground up.
                    </h2>
                    <div className={styles.manifestoCopy}>
                        <p>
                            Building a story-driven game shouldn’t mean carrying the weight of an
                            engine built for shooters. Pixi’VN starts with what these games need:
                            branching stories, expressive characters, and interfaces that respond to
                            the narrative.
                        </p>
                        <p>
                            Its modular design brings together proven game and web technologies, so
                            you can customize each part and spend your time building what makes your
                            game unique.
                        </p>
                    </div>
                </section>

                <section aria-labelledby="home-workflow">
                    <h2 id="home-workflow" className={styles.sectionTitle}>
                        From first line to launch.
                    </h2>
                    <Workflow>
                        <li className={`${styles.step} ${styles.centeredStep}`}>
                            <span className={styles.stepNumber} aria-hidden>
                                1
                            </span>
                            <h3>Create it with one command.</h3>
                            <Terminal />
                        </li>
                        <li className={`${styles.step} ${styles.centeredStep}`}>
                            <span className={styles.stepNumber} aria-hidden>
                                2
                            </span>
                            <h3>Choose your story language.</h3>
                            <AnybodyCanWrite />
                        </li>
                        <li className={`${styles.step} ${styles.shipping}`}>
                            <span className={styles.stepNumber} aria-hidden>
                                3
                            </span>
                            <h3>Take your game beyond the browser.</h3>
                            <div>
                                <p>
                                    Roves is a cross-platform runtime built for games. Bring your
                                    web game to desktop, Android, and iOS, with console support in
                                    development.
                                </p>
                                <p className="text-sm">
                                    Manage platform settings from one project configuration. Add
                                    diagnostics, mods and DLC, AI playtesting via MCP, or Steamworks
                                    features when your game needs them.
                                </p>
                                <a className={styles.textLink} href="https://roves.pixi-vn.com/">
                                    Explore Roves <ArrowUpRight aria-hidden />
                                </a>
                            </div>
                            <Image
                                src="/home/play-across-devices.webp"
                                width={1536}
                                height={512}
                                sizes="(max-width: 700px) 80vw, (max-width: 1328px) 44vw, 544px"
                                alt="A laptop and landscape smartphone showing the Pixi’VN mascot in the same underwater visual novel scene, beside a controller and falling cherry petals"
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
                        <h2 id="home-rigs">Give your characters a life of their own.</h2>
                        <p>
                            Bring skeletal rigs and expressive 2D characters into the scene with
                            Rigby2D, Spine, or Live2D. Play animation tracks, swap appearances, and
                            cue character reactions from the story.
                        </p>
                        <div className={styles.rigLinks}>
                            {rigs.map(({ name, href, logo, darkLogo, width, height }) => (
                                <DynamicLink
                                    key={name}
                                    href={href}
                                    aria-label={`Read the ${name} guide`}
                                >
                                    <Image
                                        src={`/home/${logo}`}
                                        alt=""
                                        width={width}
                                        height={height}
                                        className={darkLogo ? "dark:hidden" : undefined}
                                        unoptimized
                                    />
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
                        <h2 id="home-interface">Stravolgi l’interfaccia di base.</h2>
                        <p>
                            Start with fully working menus, dialogue, inventories, and settings, all
                            with a simple default design. Describe the style you want in a prompt,
                            and a coding agent can rework the visuals, layouts, and interactions,
                            then test the details in your running game.
                        </p>
                        <p>
                            The React templates use shadcn/ui, Tailwind CSS, Base UI, and Motion.
                            They give you an open canvas to make your own, with a large ecosystem of
                            compatible components, plugins, and integrations.
                        </p>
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
                        <h2 id="home-ai">Give your AI a play button.</h2>
                        <p>
                            Pixi’VN’s Agent Skills teach coding assistants how to use the engine’s
                            features, from writing dialogue and branching choices in ink to setting
                            up saves, interfaces, and animations.
                        </p>
                        <p>
                            With Chrome DevTools MCP and Pixi’VN’s development-only testing API, an
                            agent can play through branches in a real browser, query specific game
                            state to keep token use low, and read console errors and warnings,
                            including those reported by ink.
                        </p>
                        <div className={styles.pills}>
                            {agents.map(({ name, href, Icon }) => (
                                <a key={name} href={href}>
                                    {typeof Icon === "string" ? (
                                        <span
                                            aria-hidden
                                            className={styles.agentMark}
                                            style={{ maskImage: `url(${Icon})` }}
                                        />
                                    ) : (
                                        <Icon aria-hidden />
                                    )}
                                    {name}
                                </a>
                            ))}
                        </div>
                        <a
                            className={styles.textLink}
                            href="https://github.com/ChromeDevTools/chrome-devtools-mcp"
                        >
                            Explore Chrome DevTools MCP <ArrowUpRight aria-hidden />
                        </a>
                        <DynamicLink className={styles.textLink} href="/start#agent-skills">
                            Install Agent Skills <ArrowUpRight aria-hidden />
                        </DynamicLink>
                    </div>
                    <div className={styles.visual}>
                        <div className={styles.stageBar}>
                            <span>
                                <CodeXml aria-hidden /> Browser playtest
                            </span>
                        </div>
                        <ol className={styles.playtest}>
                            <li>
                                <Monitor aria-hidden /> <span>Open the game in Chrome</span>
                            </li>
                            <li>
                                <Gamepad2 aria-hidden /> <span>Play through a branch</span>
                            </li>
                            <li>
                                <Braces aria-hidden /> <span>Inspect the resulting game state</span>
                            </li>
                        </ol>
                        <Image
                            src="/home/ai-browser-playtest.webp"
                            width={1440}
                            height={600}
                            sizes="(max-width: 700px) 90vw, (max-width: 1328px) 48vw, 600px"
                            alt="An AI agent selects a dialogue choice in a separate browser game and receives the game state in return"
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

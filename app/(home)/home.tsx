import { Contributing } from "@/app/(home)/contributing";
import { Hero } from "@/app/(home)/hero.client";
import { NilaDemo } from "@/app/(home)/nila-demo.client";
import { Terminal } from "@/app/(home)/terminal.client";
import { Wrappers } from "@/app/(home)/wrappers";
import { Workflow } from "@/app/(home)/workflow.client";
import { AnybodyCanWrite } from "@/app/(home)/writing";
import { HomeJsonLd } from "@/components/json-ld";
import {
    BaseIcon,
    CloudeIcon,
    CodexIcon,
    OpenCodeIcon,
    ReactIcon,
    ShadcnIcon,
    TailwindcssIcon,
    VeniceIcon,
} from "@/components/ui/icons";
import { homeDescription } from "@/lib/metadata";
import { ArrowUpRight, Braces, CodeXml, Gamepad2, Monitor, Smartphone } from "lucide-react";
import Image from "next/image";
import DynamicLink from "@/components/dynamiclink";
import styles from "./home.module.css";

const agents = [
    { name: "Claude Code", href: "https://claude.com/claude-code", Icon: CloudeIcon },
    { name: "Codex", href: "https://openai.com/codex/", Icon: CodexIcon },
    { name: "Venice", href: "https://venice.ai/", Icon: VeniceIcon },
    { name: "OpenCode", href: "https://opencode.ai/", Icon: OpenCodeIcon },
];

const interfaceTools = [
    { name: "React", href: "https://react.dev/", Icon: ReactIcon },
    { name: "shadcn/ui", href: "https://ui.shadcn.com/", Icon: ShadcnIcon },
    { name: "Tailwind CSS", href: "https://tailwindcss.com/", Icon: TailwindcssIcon },
    { name: "Base UI", href: "https://base-ui.com/", Icon: BaseIcon },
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
                                    Roves packages web games built with any framework. Its prebuilt
                                    Rust and Servo runtime lets you ship a native desktop build
                                    without installing a Rust toolchain. Package mobile builds for
                                    Android and iOS, with consoles on the roadmap.
                                </p>
                                <p>
                                    Manage platform settings from one project configuration. Add
                                    diagnostics, mods and DLC, AI playtesting via MCP, or Steamworks
                                    features when your game needs them.
                                </p>
                                <div className={styles.targets}>
                                    <span>
                                        <Monitor aria-hidden /> Desktop
                                    </span>
                                    <span>
                                        <Smartphone aria-hidden /> Android and iOS
                                    </span>
                                    <span>
                                        <Gamepad2 aria-hidden /> Console roadmap
                                    </span>
                                </div>
                                <a className={styles.textLink} href="https://roves.pixi-vn.com/">
                                    Explore Roves <ArrowUpRight aria-hidden />
                                </a>
                            </div>
                            <Image
                                src="/home/packmaster.webp"
                                width={960}
                                height={613}
                                alt="The Roves Packmaster desktop packaging interface"
                                className={styles.featureImage}
                            />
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
                        <h2 id="home-interface">Make the interface part of the story.</h2>
                        <p>
                            Build your menus, inventory, dialogue, and in-world interfaces with
                            standard web elements. The narrative can open a screen or change what it
                            shows, and the UI can update game state or advance the story.
                        </p>
                        <p>
                            Use your preferred web framework. The React templates bring together
                            shadcn/ui, Tailwind CSS, and Base UI, giving you and your coding agent
                            familiar tools to customize.
                        </p>
                        <div className={styles.pills}>
                            {interfaceTools.map(({ name, href, Icon }) => (
                                <a key={name} href={href}>
                                    <Icon aria-hidden /> {name}
                                </a>
                            ))}
                        </div>
                        <DynamicLink className={styles.textLink} href="/start/interface">
                            Explore game interfaces <ArrowUpRight aria-hidden />
                        </DynamicLink>
                    </div>
                    <Image
                        src="/pointclick.png"
                        width={1920}
                        height={1080}
                        alt="A point-and-click game with a room view, navigation, inventory, and clock"
                        className={styles.featureImage}
                    />
                </section>

                <section className={styles.feature} aria-labelledby="home-ai">
                    <div className={styles.featureCopy}>
                        <h2 id="home-ai">Give your AI a play button.</h2>
                        <p>
                            Pixi’VN’s Agent Skills teach coding assistants one feature at a time,
                            from writing dialogue and branching choices to wiring saves, UI, and
                            animations.
                        </p>
                        <p>
                            With Chrome DevTools MCP and Pixi’VN’s testing API, an agent can open
                            your game, make choices, inspect state, and check branches in a real
                            browser.
                        </p>
                        <div className={styles.pills}>
                            {agents.map(({ name, href, Icon }) => (
                                <a key={name} href={href}>
                                    <Icon aria-hidden /> {name}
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
                            src="/devtool-info.png"
                            width={785}
                            height={209}
                            alt="Pixi’VN developer tools showing information about a running scene"
                            className={styles.inspector}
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

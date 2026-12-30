import { routing } from "@/i18n/routing";
import {
    faqSource,
    inkSource,
    inventorySource,
    nqtrSource,
    renpySource,
    source,
} from "@/lib/source";
import { Image } from "fumadocs-core/framework";
import type { DocsLayoutProps } from "fumadocs-ui/layouts/docs";
import type { LinkItemType } from "fumadocs-ui/layouts/shared";
import {
    Album,
    ArrowBigUpDash,
    Backpack,
    BookOpenText,
    Bot,
    Boxes,
    Brain,
    CircleQuestionMark,
    Compass,
    Crop,
    Database,
    FileCode2,
    FunctionSquare,
    Gamepad2,
    Globe,
    Hammer,
    Hash,
    History,
    ImageIcon,
    Keyboard,
    LayoutGrid,
    MessageCircleQuestion,
    Music,
    Palette,
    PlugZap,
    Replace,
    Rocket,
    Save,
    Sparkles,
    Type,
    User,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { VSCodeIcon } from "./ui/icons";

export async function startTree(lang?: string): Promise<DocsLayoutProps["tree"]> {
    const preUrl = lang ? `/${lang}` : "";
    const t = await getTranslations({ locale: lang ?? routing.defaultLocale, namespace: "layout" });
    return {
        ...source.pageTree,
        name: "Pixi’VN",
        children: [
            {
                type: "separator",
                name: t("introduction"),
            },
            {
                type: "folder",
                name: t("start"),
                icon: <Album />,
                index: {
                    type: "page",
                    name: t("start"),
                    url: `${preUrl}/start`,
                },
                children: [
                    {
                        type: "page",
                        name: t("templates"),
                        url: `${preUrl}/start/templates`,
                    },
                ],
            },
            {
                type: "folder",
                name: t("why"),
                icon: <MessageCircleQuestion />,
                index: {
                    type: "page",
                    name: t("why"),
                    url: `${preUrl}/start/why`,
                },
                children: [
                    {
                        type: "page",
                        name: t("versus-renpy"),
                        url: `${preUrl}/start/versus-renpy`,
                        icon: <Image width={16} height={16} src="/renpy.svg" alt="Ren'Py" />,
                    },
                ],
            },
            { type: "page", name: "llms.txt", url: `/llms.txt`, icon: <Brain /> },
            {
                type: "folder",
                name: t("make-your-first"),
                defaultOpen: true,
                icon: <Hammer />,
                children: [
                    {
                        type: "page",
                        name: t("make-visual-novel"),
                        url: `${preUrl}/start/make-visual-novel`,
                    },
                    {
                        type: "page",
                        name: t("make-interactive-fiction"),
                        url: `${preUrl}/start/make-interactive-fiction`,
                    },
                    {
                        type: "page",
                        name: t("make-point-and-click"),
                        url: `${preUrl}/nqtr/make-point-and-click`,
                    },
                    {
                        type: "page",
                        name: t("make-rpg"),
                        url: `${preUrl}/start/make-rpg`,
                    },
                    {
                        type: "page",
                        name: t("make-ide"),
                        url: `${preUrl}/start/make-ide`,
                    },
                    {
                        type: "page",
                        name: t("make-game-engine"),
                        url: `${preUrl}/start/make-game-engine`,
                    },
                ],
            },
            {
                type: "separator",
                name: t("first-steps"),
            },
            {
                type: "page",
                name: t("character"),
                url: `${preUrl}/start/character`,
                icon: <User />,
            },
            {
                type: "folder",
                name: t("narration"),
                icon: <BookOpenText />,
                index: {
                    type: "page",
                    name: t("narration"),
                    url: `${preUrl}/start/narration`,
                },
                children: [
                    {
                        type: "page",
                        name: t("ink"),
                        url: `${preUrl}/ink`,
                        icon: <Image width={16} height={16} src="/ink.svg" alt="ink" />,
                    },
                    {
                        type: "page",
                        name: t("renpy"),
                        url: `${preUrl}/renpy`,
                        icon: <Image width={16} height={16} src="/renpy.svg" alt="Ren'Py" />,
                    },
                    {
                        type: "folder",
                        name: t("js-ts"),
                        icon: (
                            <Image width={16} height={16} src="/typescript.svg" alt="TypeScript" />
                        ),
                        children: [
                            { type: "page", name: t("dialogue"), url: `${preUrl}/start/dialogue` },
                            {
                                type: "folder",
                                name: t("labels"),
                                index: {
                                    type: "page",
                                    name: t("labels"),
                                    url: `${preUrl}/start/labels`,
                                },
                                children: [
                                    {
                                        type: "page",
                                        name: t("labels-flow"),
                                        url: `${preUrl}/start/labels-flow`,
                                    },
                                    {
                                        type: "page",
                                        name: t("labels-advanced"),
                                        url: `${preUrl}/start/labels-advanced`,
                                    },
                                ],
                            },
                            { type: "page", name: t("choices"), url: `${preUrl}/start/choices` },
                            { type: "page", name: t("input"), url: `${preUrl}/start/input` },
                            {
                                type: "page",
                                name: t("other-features"),
                                url: `${preUrl}/start/other-narrative-features`,
                            },
                        ],
                    },
                    {
                        type: "folder",
                        name: t("markup"),
                        icon: <Sparkles />,
                        index: {
                            type: "page",
                            name: t("markup"),
                            url: `${preUrl}/start/markup`,
                        },
                        children: [
                            {
                                type: "page",
                                name: t("markup-markdown"),
                                url: `${preUrl}/start/markup-markdown`,
                                icon: (
                                    <Image
                                        width={16}
                                        height={16}
                                        src="/markdown.svg"
                                        alt="Markdown"
                                        style={{
                                            backgroundColor: "white",
                                            borderRadius: "50%",
                                        }}
                                    />
                                ),
                            },
                            {
                                type: "page",
                                name: t("markup-tailwindcss"),
                                url: `${preUrl}/start/markup-tailwindcss`,
                                icon: (
                                    <Image
                                        width={16}
                                        height={16}
                                        src="/tailwindcss.svg"
                                        alt="Tailwind CSS"
                                    />
                                ),
                            },
                        ],
                    },
                    {
                        type: "page",
                        name: t("history"),
                        icon: <History />,
                        url: `${preUrl}/start/history`,
                    },
                    {
                        type: "page",
                        name: t("translate"),
                        icon: <Globe />,
                        url: `${preUrl}/start/translate`,
                    },
                ],
            },
            {
                type: "folder",
                name: t("assets"),
                icon: <Boxes />,
                index: {
                    type: "page",
                    name: t("assets"),
                    url: `${preUrl}/start/assets`,
                },
                children: [
                    {
                        type: "page",
                        name: t("assets-management"),
                        url: `${preUrl}/start/assets-management`,
                    },
                ],
            },
            {
                type: "folder",
                name: t("canvas"),
                icon: <ImageIcon />,
                index: {
                    type: "page",
                    name: t("canvas"),
                    url: `${preUrl}/start/canvas`,
                },
                children: [
                    { type: "page", name: t("canvas-alias"), url: `${preUrl}/start/canvas-alias` },
                    {
                        type: "folder",
                        name: t("canvas-components"),
                        index: {
                            type: "page",
                            name: t("canvas-components"),
                            url: `${preUrl}/start/canvas-components`,
                        },
                        children: [
                            {
                                defaultOpen: true,
                                type: "folder",
                                name: t("base-components"),
                                children: [
                                    {
                                        type: "page",
                                        name: t("canvas-image"),
                                        url: `${preUrl}/start/canvas-image`,
                                    },
                                    {
                                        type: "page",
                                        name: t("canvas-image-container"),
                                        url: `${preUrl}/start/canvas-image-container`,
                                    },
                                    {
                                        type: "page",
                                        name: t("canvas-video"),
                                        url: `${preUrl}/start/canvas-video`,
                                    },
                                    {
                                        type: "page",
                                        name: t("canvas-text"),
                                        url: `${preUrl}/start/canvas-text`,
                                    },
                                    {
                                        type: "page",
                                        name: t("canvas-animated-sprite"),
                                        url: `${preUrl}/start/canvas-animated-sprite`,
                                    },
                                ],
                            },
                            {
                                defaultOpen: true,
                                type: "folder",
                                name: t("additional-components"),
                                children: [
                                    {
                                        type: "page",
                                        name: t("canvas-spine2d"),
                                        url: `${preUrl}/start/canvas-spine2d`,
                                    },
                                    {
                                        type: "page",
                                        name: t("canvas-rigby2d"),
                                        url: `${preUrl}/start/canvas-rigby2d`,
                                    },
                                    {
                                        type: "page",
                                        name: t("canvas-live2d"),
                                        url: `${preUrl}/start/canvas-live2d`,
                                    },
                                    // {
                                    //     type: "page",
                                    //     name: t("canvas-filters"),
                                    //     url: `${preUrl}/start/canvas-filters`,
                                    // },
                                    // {
                                    //     type: "page",
                                    //     name: t("canvas-lights"),
                                    //     url: `${preUrl}/start/canvas-lights`,
                                    // },
                                ],
                            },
                        ],
                    },
                    {
                        type: "page",
                        name: t("canvas-functions"),
                        url: `${preUrl}/start/canvas-functions`,
                    },
                    {
                        type: "page",
                        name: t("canvas-position"),
                        url: `${preUrl}/start/canvas-position`,
                    },
                    {
                        type: "folder",
                        name: t("canvas-animations-effects"),
                        index: {
                            type: "page",
                            name: t("canvas-animations-effects"),
                            url: `${preUrl}/start/canvas-animations-effects`,
                        },
                        children: [
                            {
                                type: "folder",
                                name: t("canvas-animation"),
                                index: {
                                    type: "page",
                                    name: t("canvas-animation"),
                                    url: `${preUrl}/start/canvas-animation`,
                                },
                                children: [
                                    {
                                        type: "page",
                                        name: t("canvas-articulated-animations-effects"),
                                        url: `${preUrl}/start/canvas-articulated-animations-effects`,
                                    },
                                    {
                                        type: "page",
                                        name: t("canvas-motion"),
                                        url: `${preUrl}/start/canvas-motion`,
                                    },
                                ],
                            },
                            {
                                type: "page",
                                name: t("canvas-transition"),
                                url: `${preUrl}/start/canvas-transition`,
                            },
                            {
                                type: "page",
                                name: t("canvas-tickers"),
                                url: `${preUrl}/start/canvas-tickers`,
                            },
                        ],
                    },
                ],
            },
            {
                type: "page",
                name: t("sound"),
                url: `${preUrl}/start/sound`,
                icon: <Music />,
            },
            {
                type: "folder",
                name: t("storage"),
                icon: <Database />,
                index: {
                    type: "page",
                    name: t("storage"),
                    url: `${preUrl}/start/storage`,
                },
                children: [
                    {
                        type: "page",
                        name: t("temp-storage"),
                        url: `${preUrl}/start/temp-storage`,
                    },
                    {
                        type: "page",
                        name: t("flags"),
                        url: `${preUrl}/start/flags`,
                    },
                    {
                        type: "page",
                        name: t("stored-classes"),
                        url: `${preUrl}/start/stored-classes`,
                    },
                ],
            },
            {
                type: "folder",
                name: t("interface"),
                icon: <Crop />,
                index: {
                    type: "page",
                    name: t("interface"),
                    url: `${preUrl}/start/interface`,
                },
                children: [
                    {
                        type: "folder",
                        name: t("javascript-frameworks"),
                        defaultOpen: true,
                        children: [
                            {
                                type: "page",
                                name: t("interface-react"),
                                url: `${preUrl}/start/interface-react`,
                                icon: <Image width={16} height={16} src="/react.svg" alt="React" />,
                            },
                            {
                                type: "page",
                                name: t("interface-vue"),
                                url: `${preUrl}/start/interface-vue`,
                                icon: <Image width={16} height={16} src="/vue.svg" alt="Vue" />,
                            },
                            {
                                type: "page",
                                name: t("interface-pixijs"),
                                url: `${preUrl}/start/interface-pixijs`,
                                icon: (
                                    <Image width={16} height={16} src="/pixijs.svg" alt="PixiJS" />
                                ),
                            },
                        ],
                    },
                    {
                        type: "page",
                        name: t("interface-examples"),
                        url: `${preUrl}/start/interface-examples`,
                        icon: <LayoutGrid />,
                    },
                    {
                        type: "page",
                        name: t("interface-navigate"),
                        url: `${preUrl}/start/interface-navigate`,
                        icon: <Compass />,
                    },
                    {
                        type: "page",
                        name: t("interface-font"),
                        url: `${preUrl}/start/interface-font`,
                        icon: <Type />,
                    },
                    {
                        type: "page",
                        name: t("interface-connect-storage"),
                        url: `${preUrl}/start/interface-connect-storage`,
                        icon: <PlugZap />,
                    },
                    {
                        type: "page",
                        name: t("hotkeys"),
                        icon: <Keyboard />,
                        url: `${preUrl}/start/hotkeys`,
                    },
                ],
            },
            {
                type: "page",
                name: t("minigames"),
                icon: <Gamepad2 />,
                url: `${preUrl}/start/minigames`,
            },
            {
                type: "page",
                name: t("ai-generated-content"),
                icon: <Bot />,
                url: `${preUrl}/start/ai-generated-content`,
            },
            {
                type: "page",
                name: t("save"),
                icon: <Save />,
                url: `${preUrl}/start/save`,
            },
            {
                type: "folder",
                name: t("distribution"),
                icon: <Rocket />,
                index: {
                    type: "page",
                    name: t("distribution"),
                    url: `${preUrl}/start/distribution`,
                },
                children: [
                    {
                        type: "folder",
                        name: t("distribution-website"),
                        defaultOpen: true,
                        index: {
                            type: "page",
                            name: t("distribution-website"),
                            url: `${preUrl}/start/distribution-website`,
                        },
                        children: [
                            {
                                type: "page",
                                name: t("distribution-itchio"),
                                url: `${preUrl}/start/distribution-itchio`,
                            },
                            {
                                type: "page",
                                name: t("distribution-reddit"),
                                url: `${preUrl}/start/distribution-reddit`,
                            },
                        ],
                    },
                    {
                        type: "folder",
                        name: t("distribution-desktop-mobile"),
                        defaultOpen: true,
                        index: {
                            type: "page",
                            name: t("distribution-desktop-mobile"),
                            url: `${preUrl}/start/distribution-desktop-mobile`,
                        },
                        children: [
                            {
                                type: "page",
                                name: t("distribution-steam"),
                                url: `${preUrl}/start/distribution-steam`,
                            },
                        ],
                    },
                ],
            },
            {
                type: "page",
                name: t("brand"),
                icon: <Palette />,
                url: `${preUrl}/start/brand`,
            },
        ],
    };
}

export async function renpyTree(lang?: string): Promise<DocsLayoutProps["tree"]> {
    const preUrl = lang ? `/${lang}` : "";
    const t = await getTranslations({ locale: lang ?? routing.defaultLocale, namespace: "layout" });
    return {
        ...renpySource.pageTree,
        name: "Ren’Py",
        children: [
            {
                type: "separator",
                name: t("introduction"),
            },
            {
                type: "page",
                name: t("start"),
                icon: <Album />,
                url: `${preUrl}/renpy`,
            },
        ],
    };
}

export async function inkTree(lang?: string): Promise<DocsLayoutProps["tree"]> {
    const preUrl = lang ? `/${lang}` : "";
    const t = await getTranslations({ locale: lang ?? routing.defaultLocale, namespace: "layout" });
    return {
        ...inkSource.pageTree,
        name: "ink",
        children: [
            { type: "separator", name: t("introduction") },
            { type: "page", name: t("start"), icon: <Album />, url: `${preUrl}/ink` },
            {
                type: "page",
                name: t("vscode-extension"),
                url: `${preUrl}/ink/vscode-extension`,
                icon: <VSCodeIcon />,
            },
            { type: "page", name: "llms.txt", url: `/llms.txt`, icon: <Brain /> },
            {
                type: "folder",
                name: t("make-your-first"),
                icon: <Hammer />,
                children: [
                    {
                        type: "page",
                        name: t("make-visual-novel"),
                        url: `${preUrl}/start/make-visual-novel`,
                    },
                    {
                        type: "page",
                        name: t("make-interactive-fiction"),
                        url: `${preUrl}/start/make-interactive-fiction`,
                    },
                    {
                        type: "page",
                        name: t("make-point-and-click"),
                        url: `${preUrl}/nqtr/make-point-and-click`,
                    },
                    {
                        type: "page",
                        name: t("make-rpg"),
                        url: `${preUrl}/start/make-rpg`,
                    },
                    {
                        type: "page",
                        name: t("make-ide"),
                        url: `${preUrl}/start/make-ide`,
                    },
                    {
                        type: "page",
                        name: t("make-game-engine"),
                        url: `${preUrl}/start/make-game-engine`,
                    },
                ],
            },
            {
                type: "separator",
                name: t("first-steps"),
            },
            { type: "page", name: t("character"), url: `${preUrl}/ink/character`, icon: <User /> },
            {
                type: "folder",
                name: t("narration"),
                icon: <BookOpenText />,
                defaultOpen: true,
                children: [
                    { type: "page", name: "Knots", url: `${preUrl}/ink/labels` },
                    { type: "page", name: t("choices"), url: `${preUrl}/ink/choices` },
                    { type: "page", name: t("input"), url: `${preUrl}/ink/input` },
                    {
                        type: "page",
                        name: t("other-features"),
                        url: `${preUrl}/ink/other-narrative-features`,
                    },
                    {
                        type: "page",
                        name: t("markup"),
                        icon: <Sparkles />,
                        url: `${preUrl}/ink/markup`,
                    },
                    {
                        type: "page",
                        name: t("translate"),
                        icon: <Globe />,
                        url: `${preUrl}/ink/translate`,
                    },
                ],
            },
            {
                type: "folder",
                name: t("storage"),
                icon: <Database />,
                index: {
                    type: "page",
                    name: t("storage"),
                    url: `${preUrl}/ink/storage`,
                },
                children: [
                    { type: "page", name: t("temp-storage"), url: `${preUrl}/ink/temp-storage` },
                    {
                        type: "page",
                        name: t("arithmetic-logic"),
                        url: `${preUrl}/ink/arithmetic-logic`,
                    },
                ],
            },
            { type: "page", name: t("canvas"), url: `${preUrl}/ink/canvas`, icon: <ImageIcon /> },
            { type: "page", name: t("sound"), url: `${preUrl}/ink/sound`, icon: <Music /> },
            { type: "page", name: t("assets"), url: `${preUrl}/ink/assets`, icon: <Boxes /> },
            {
                type: "folder",
                name: t("other-features"),
                defaultOpen: true,
                children: [
                    {
                        type: "page",
                        name: t("replacement"),
                        url: `${preUrl}/ink/replacement`,
                        icon: <Replace />,
                    },
                    {
                        type: "page",
                        name: t("hashtag"),
                        url: `${preUrl}/ink/hashtag`,
                        icon: <Hash />,
                    },
                    {
                        type: "page",
                        name: t("functions"),
                        url: `${preUrl}/ink/functions`,
                        icon: <FunctionSquare />,
                    },
                ],
            },
        ],
    };
}

export async function faqTree(lang?: string): Promise<DocsLayoutProps["tree"]> {
    const preUrl = lang ? `/${lang}` : "";
    const t = await getTranslations({ locale: lang ?? routing.defaultLocale, namespace: "layout" });
    return {
        ...faqSource.pageTree,
        name: "FAQ",
        children: [
            {
                type: "page",
                name: t("faq"),
                icon: <CircleQuestionMark />,
                url: `${preUrl}/faq`,
            },
            {
                type: "page",
                name: "Migration",
                icon: <ArrowBigUpDash />,
                url: `${preUrl}/faq/migration`,
            },
        ],
    };
}

export async function homeLinks(lang?: string): Promise<LinkItemType[]> {
    const preUrl = lang ? `/${lang}` : "";
    const t = await getTranslations({ locale: lang ?? routing.defaultLocale, namespace: "layout" });
    return [
        {
            type: "menu",
            text: t("make-your-first"),
            items: [
                {
                    text: t("make-visual-novel"),
                    url: `${preUrl}/start/make-visual-novel`,
                },
                {
                    text: t("make-interactive-fiction"),
                    url: `${preUrl}/start/make-interactive-fiction`,
                },
                {
                    text: t("make-point-and-click"),
                    url: `${preUrl}/nqtr/make-point-and-click`,
                },
                {
                    text: t("make-rpg"),
                    url: `${preUrl}/start/make-rpg`,
                },
                {
                    text: t("make-ide"),
                    url: `${preUrl}/start/make-ide`,
                },
                {
                    text: t("make-game-engine"),
                    url: `${preUrl}/start/make-game-engine`,
                },
            ],
        },
        {
            text: t("start"),
            url: `${preUrl}/start`,
        },
        {
            text: t("templates"),
            url: `${preUrl}/start/templates`,
        },
        {
            text: t("ink"),
            url: `${preUrl}/ink`,
        },
        {
            text: t("faq"),
            url: `${preUrl}/faq`,
        },
    ];
}

export async function nqtrTree(lang?: string): Promise<DocsLayoutProps["tree"]> {
    const preUrl = lang ? `/${lang}` : "";
    const t = await getTranslations({ locale: lang ?? routing.defaultLocale, namespace: "layout" });
    return {
        ...nqtrSource.pageTree,
        name: "Navigation Quest Time Routine (NQTR)",
        children: [
            {
                type: "separator",
                name: t("introduction"),
            },
            {
                type: "page",
                name: t("start"),
                icon: <Album />,
                url: `${preUrl}/nqtr`,
            },
            { type: "page", name: "llms.txt", url: `/llms.txt`, icon: <Brain /> },
            {
                type: "folder",
                name: t("make-your-first"),
                icon: <Hammer />,
                children: [
                    {
                        type: "page",
                        name: t("make-visual-novel"),
                        url: `${preUrl}/start/make-visual-novel`,
                    },
                    {
                        type: "page",
                        name: t("make-interactive-fiction"),
                        url: `${preUrl}/start/make-interactive-fiction`,
                    },
                    {
                        type: "page",
                        name: t("make-point-and-click"),
                        url: `${preUrl}/nqtr/make-point-and-click`,
                    },
                    {
                        type: "page",
                        name: t("make-rpg"),
                        url: `${preUrl}/start/make-rpg`,
                    },
                    {
                        type: "page",
                        name: t("make-ide"),
                        url: `${preUrl}/start/make-ide`,
                    },
                    {
                        type: "page",
                        name: t("make-game-engine"),
                        url: `${preUrl}/start/make-game-engine`,
                    },
                ],
            },
            {
                type: "separator",
                name: t("first-steps"),
            },
            {
                type: "page",
                name: "Navigation and map",
                url: `${preUrl}/nqtr/navigation`,
            },
            {
                type: "page",
                name: "Time system",
                url: `${preUrl}/nqtr/time`,
            },
            {
                type: "page",
                name: "Activity",
                url: `${preUrl}/nqtr/activity`,
            },
            {
                type: "page",
                name: "Routine",
                url: `${preUrl}/nqtr/routine`,
            },
            {
                type: "page",
                name: "Quests",
                url: `${preUrl}/nqtr/quest`,
            },
        ],
    };
}

export async function inventoryTree(lang?: string): Promise<DocsLayoutProps["tree"]> {
    const preUrl = lang ? `/${lang}` : "";
    const t = await getTranslations({ locale: lang ?? routing.defaultLocale, namespace: "layout" });
    return {
        ...inventorySource.pageTree,
        name: "Inventory",
        children: [
            {
                type: "separator",
                name: t("introduction"),
            },
            {
                type: "page",
                name: t("start"),
                icon: <Album />,
                url: `${preUrl}/inventory`,
            },
            { type: "page", name: "llms.txt", url: `/llms.txt`, icon: <Brain /> },
            {
                type: "separator",
                name: t("first-steps"),
            },
            {
                type: "page",
                name: "Items",
                url: `${preUrl}/inventory/items`,
            },
            {
                type: "page",
                name: "Inventories and money",
                url: `${preUrl}/inventory/inventories`,
            },
            {
                type: "page",
                name: "Equipment",
                url: `${preUrl}/inventory/equipment`,
            },
            {
                type: "page",
                name: "Shops",
                url: `${preUrl}/inventory/shops`,
            },
        ],
    };
}

export async function sidebar(lang?: string): Promise<
    Partial<DocsLayoutProps["sidebar"]> & {
        enabled?: boolean;
        component?: ReactNode;
    }
> {
    const preUrl = lang ? `/${lang}` : "";
    // const t = await getTranslations("layout");
    return {
        tabs: [
            {
                title: "Pixi’VN",
                icon: <Image width={16} height={16} src="/icon.png" alt="Pixi’VN" />,
                description: "Getting started with Pixi’VN",
                url: `${preUrl}/start`,
            },
            {
                title: "NQTR",
                icon: <Image width={16} height={16} src="/nqtr.png" alt="NQTR" />,
                description: "Navigation Quest Time Routine",
                url: `${preUrl}/nqtr`,
            },
            {
                title: "Inventory",
                icon: <Backpack size={16} />,
                description: "Items, money and shops",
                url: `${preUrl}/inventory`,
            },
            {
                title: "ink",
                icon: <Image width={16} height={16} src="/ink.svg" alt="ink" />,
                description: "ink narration",
                url: `${preUrl}/ink`,
            },
            {
                title: "FAQ",
                icon: <CircleQuestionMark size={16} />,
                description: "Frequently Asked Questions",
                url: `${preUrl}/faq`,
            },
            {
                title: "JS Docs",
                icon: <FileCode2 size={16} />,
                description: "Auto-generated API reference",
                url: "https://jsdocs.pixi-vn.com/",
            },
        ],
    };
}

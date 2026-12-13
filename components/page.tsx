import { getMDXComponents } from "@/components/mdx";
import { routing } from "@/i18n/routing";
import {
    faqSource,
    getPageMarkdownUrl,
    inkSource,
    inventorySource,
    nqtrSource,
    renpySource,
    source,
} from "@/lib/source";
import {
    DocsBody,
    DocsDescription,
    DocsPage,
    DocsTitle,
    EditOnGitHub,
    PageLastUpdate,
} from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { Edit } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ViewOptionsPopover } from "./ai/page-actions";
import { GiscusComments } from "./giscus-comments";
import { DocsPageJsonLd } from "./json-ld";
import { KofiButton, TranslateButton } from "./page-actions";

export default async function MDXPage({
    lang,
    slug,
    folther,
}: {
    lang?: string;
    slug?: string[];
    folther: "start" | "ink" | "faq" | "renpy" | "nqtr" | "inventory";
}) {
    let page;
    let pageBase;
    switch (folther) {
        case "start":
            page = source.getPage(slug, lang);
            pageBase = source.getPage(slug);
            break;
        case "ink":
            page = inkSource.getPage(slug, lang);
            pageBase = inkSource.getPage(slug);
            break;
        case "faq":
            page = faqSource.getPage(slug, lang);
            pageBase = faqSource.getPage(slug);
            break;
        case "renpy":
            page = renpySource.getPage(slug, lang);
            pageBase = renpySource.getPage(slug);
            break;
        case "nqtr":
            page = nqtrSource.getPage(slug, lang);
            pageBase = nqtrSource.getPage(slug);
            break;
        case "inventory":
            page = inventorySource.getPage(slug, lang);
            pageBase = inventorySource.getPage(slug);
            break;
        default:
            notFound();
    }
    // If a localized page is missing, fall back to the base (source) page.
    if (!page && pageBase) {
        page = pageBase;
    }
    if (!page || !pageBase) notFound();
    const t = await getTranslations({ locale: lang ?? routing.defaultLocale, namespace: "common" });

    // the collections are `async` (see `lib/source.ts`): the compiled content is loaded on demand
    const { body: MDX, toc, lastModified } = await page.data.load();
    const markdownUrl = getPageMarkdownUrl(page, folther).url;

    return (
        <DocsPage toc={toc} full={page.data.full}>
            <DocsTitle>{page.data.title}</DocsTitle>
            <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
            <div className="flex flex-row gap-2 items-center border-b pb-6">
                <EditOnGitHub
                    href={`https://github.com/DRincs-Productions/pixi-vn-wiki/blob/main/content/${folther}/${pageBase.path}`}
                >
                    <Edit className="size-3.5" />
                    {t("edit_github")}
                </EditOnGitHub>
                <TranslateButton lang={lang} folther={folther} />
                <ViewOptionsPopover markdownUrl={markdownUrl} />
                <KofiButton />
            </div>
            <DocsBody>
                <MDX
                    components={getMDXComponents({
                        // this allows you to link to other pages with relative file paths
                        a: createRelativeLink(source, page),
                    })}
                />
            </DocsBody>
            {lastModified && <PageLastUpdate date={lastModified} />}
            <GiscusComments lang={lang} folther={folther} slug={slug} />
            <DocsPageJsonLd
                section={folther}
                slug={slug}
                lang={lang ?? routing.defaultLocale}
                title={page.data.title}
                description={page.data.description}
                lastModified={lastModified}
            />
        </DocsPage>
    );
}

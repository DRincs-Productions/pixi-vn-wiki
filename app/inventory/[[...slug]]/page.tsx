import MDXPage from "@/components/page";
import { createMetadata } from "@/lib/metadata";
import { inventorySource } from "@/lib/source";
import { setRequestLocale } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
    const { slug } = await params;
    setRequestLocale("en");

    return <MDXPage slug={slug} folther="inventory" />;
}

export async function generateStaticParams() {
    return inventorySource.generateParams();
}

export async function generateMetadata(props: { params: Promise<{ slug?: string[] }> }) {
    const params = await props.params;

    return createMetadata({ section: "inventory", slug: params.slug });
}

import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import { getTranslations } from "next-intl/server";
import styles from "./home.module.css";

const examples = ["dialogue", "settings", "fiction", "side-scroller", "quests", "phone"] as const;

export async function InterfaceGallery() {
    const t = await getTranslations("Interface");
    return (
        <figure className={styles.interfaceGallery}>
            <div className={styles.interfaceGrid}>
                {examples.map((file) => (
                    <ImageZoom
                        key={file}
                        src={`/home/interfaces/${file}-thumb.webp`}
                        zoomInProps={{ src: `/home/interfaces/${file}.webp` }}
                        alt={t(`alt_${file.replace("-", "_")}`)}
                        width={600}
                        height={400}
                        sizes="(max-width: 700px) 46vw, (max-width: 1200px) 24vw, 300px"
                        loading="lazy"
                        className={styles.interfaceThumbnail}
                    />
                ))}
            </div>
            <figcaption>{t("gallery_caption")}</figcaption>
        </figure>
    );
}

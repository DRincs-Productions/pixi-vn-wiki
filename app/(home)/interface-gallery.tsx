import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import styles from "./home.module.css";

const examples = [
    {
        file: "dialogue",
        alt: "Visual novel scene with the Pixi’VN mascot, two dialogue choices, and character portraits on a city street lined with cherry blossoms",
    },
    { file: "settings", alt: "Cyberpunk game settings with display and audio controls" },
    {
        file: "fiction",
        alt: "Medieval interactive fiction in a book on a lectern, with the Pixi’VN mascot as a mage and two story choices",
    },
    {
        file: "side-scroller",
        alt: "Pixel-art narrative side-scroller with the Pixi’VN mascot exploring a ruined city, a dialogue bar, and settings, save, and map icons",
    },
    { file: "quests", alt: "Fantasy quest journal with objectives and an illustrated map" },
    {
        file: "phone",
        alt: "A dark narrative scene set in 2007, with the Pixi’VN mascot and a rectangular touchscreen phone showing messages and a reply choice",
    },
];

export function InterfaceGallery() {
    return (
        <figure className={styles.interfaceGallery}>
            <div className={styles.interfaceGrid}>
                {examples.map(({ file, alt }) => (
                    <ImageZoom
                        key={file}
                        src={`/home/interfaces/${file}-thumb.webp`}
                        zoomInProps={{ src: `/home/interfaces/${file}.webp` }}
                        alt={alt}
                        width={600}
                        height={400}
                        sizes="(max-width: 700px) 46vw, (max-width: 1200px) 24vw, 300px"
                        loading="lazy"
                        className={styles.interfaceThumbnail}
                    />
                ))}
            </div>
            <figcaption>
                Six AI-generated concepts for game interfaces built with React and PixiJS.
            </figcaption>
        </figure>
    );
}

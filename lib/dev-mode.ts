/** Local development always serves the English routes only. */
export const isLocalDev = process.env.NODE_ENV === "development";

/**
 * `true` when the wiki runs with `next dev` in "light" mode (the default for local development).
 *
 * Light mode skips processed Markdown for the llms files to start faster and use less RAM.
 * The `llms.txt`, `llms-full.txt`, and `/llms.mdx/...` routes use the raw file instead.
 *
 * Set `WIKI_FULL_DEV=1` to enable full Markdown processing in local development.
 * The value is computed in `next.config.mjs` (`WIKI_LIGHT_DEV`), so it is the same on server and client.
 */
export const isLightDev = process.env.WIKI_LIGHT_DEV === "1";

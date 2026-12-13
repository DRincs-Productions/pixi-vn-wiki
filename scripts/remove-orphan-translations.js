// @ts-check
"use strict";

// Deletes translated pages (`page.<lang>.mdx`) whose English source page no longer exists.
// Crowdin keeps translations of removed pages on the l10n_main branch; after CI merges it,
// those orphans would still be built (and may import assets that were removed).

const fs = require("fs");
const path = require("path");

const CONTENT_DIR = path.join(__dirname, "..", "content");
const TRANSLATION_RE = /^(.+)\.[a-z]{2}\.(mdx?)$/;

/** @param {string} dir */
function walk(dir) {
    let removed = 0;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            removed += walk(full);
            continue;
        }
        const match = TRANSLATION_RE.exec(entry.name);
        if (!match) continue;
        const base = match[1];
        const hasSource = ["mdx", "md"].some((ext) =>
            fs.existsSync(path.join(dir, `${base}.${ext}`)),
        );
        if (!hasSource) {
            fs.unlinkSync(full);
            console.log(`Removed orphan translation ${path.relative(process.cwd(), full)}`);
            removed++;
        }
    }
    return removed;
}

const removed = walk(CONTENT_DIR);
console.log(`Removed ${removed} orphan translation(s).`);

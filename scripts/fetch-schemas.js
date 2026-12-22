// @ts-check
"use strict";

const { execFile } = require("node:child_process");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { promisify } = require("node:util");

const runGit = promisify(execFile);
const SCHEMAS_REPO = "https://github.com/DRincs-Productions/pixi-vn-json.git";
const NPM_LATEST_URL = "https://registry.npmjs.org/@drincs/pixi-vn-json/latest";

async function getLatestNpmVersion() {
    const response = await fetch(NPM_LATEST_URL);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status} fetching ${NPM_LATEST_URL}`);
    }

    const pkg = await response.json();
    if (typeof pkg.version !== "string" || !pkg.version) {
        throw new Error("version field missing in npm response for @drincs/pixi-vn-json");
    }
    return pkg.version;
}

async function main() {
    const latestVersion = await getLatestNpmVersion();
    const schemasDir = path.join(__dirname, "..", "public", "schemas");
    const checkoutDir = await fs.mkdtemp(path.join(os.tmpdir(), "pixi-vn-json-"));

    try {
        await runGit("git", ["clone", "--depth", "1", "--branch", "main", SCHEMAS_REPO, checkoutDir]);

        const sourceDir = path.join(checkoutDir, "schemas");
        const entries = await fs.readdir(sourceDir, { withFileTypes: true });
        const versions = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);

        if (!versions.includes(latestVersion)) {
            throw new Error(
                `Latest npm version ${latestVersion} not found in GitHub schemas (${versions.join(", ")})`,
            );
        }

        console.log(`Found ${versions.length} schema version(s): ${versions.join(", ")}`);
        console.log(`Latest npm version: ${latestVersion}`);

        for (const version of versions) {
            const destDir = path.join(schemasDir, version);
            await fs.mkdir(destDir, { recursive: true });
            await fs.copyFile(
                path.join(sourceDir, version, "schema.json"),
                path.join(destDir, "schema.json"),
            );
            console.log(`Saved schemas/${version}/schema.json`);
        }

        const latestDir = path.join(schemasDir, "latest");
        await fs.mkdir(latestDir, { recursive: true });
        await fs.copyFile(
            path.join(schemasDir, latestVersion, "schema.json"),
            path.join(latestDir, "schema.json"),
        );
        console.log(`Saved schemas/latest/schema.json -> ${latestVersion}`);
    } finally {
        await fs.rm(checkoutDir, { recursive: true, force: true });
    }
}

main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});

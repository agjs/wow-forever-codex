/**
 * Builds the Forever Codex addon:
 *   1. writes apps/addon/ForeverCodex/Data/*.lua from @codex/guide-data (shared data, then one folder per class)
 *   2. checks that the addon's TOC lists exactly those files
 *   3. zips the addon into apps/web/public/ForeverCodex.zip and writes addon-version.txt next to it
 *   4. publishes the Windows updater (tools/updater/update.ps1) next to them
 * Run with: pnpm build:addon
 */
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import * as guide from "@codex/guide-data";
import { addonDataFiles } from "./addonData/addonData.ts";
import { checkToc } from "./layout/layout.ts";
import { luaDataFile } from "./lua/serialize.ts";
import { release } from "./release/release.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const ADDON_NAME = "ForeverCodex";
const ADDON_ROOT = join(ROOT, "apps/addon");
const ADDON_DIR = join(ADDON_ROOT, ADDON_NAME);
const DATA_DIR = join(ADDON_DIR, "Data");
const TOC_NAME = `${ADDON_NAME}.toc`;
const PUBLIC_DIR = join(ROOT, "apps/web/public");

const files = addonDataFiles({
  classKeys: guide.classKeys,
  classGuides: guide.classGuides,
  dungeons: guide.dungeons,
  dungeonQuests: guide.dungeonQuests,
  questChains: guide.questChains,
  route: guide.route,
  professions: guide.professions,
});
checkToc(readFileSync(join(ADDON_DIR, TOC_NAME), "utf8"), files, `${ADDON_NAME}/${TOC_NAME}`);

rmSync(DATA_DIR, { recursive: true, force: true });
for (const file of files) {
  const path = join(DATA_DIR, file.path);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, luaDataFile(file));
}
mkdirSync(PUBLIC_DIR, { recursive: true });

const { version, zip } = release({ addonRoot: ADDON_ROOT, addonName: ADDON_NAME, outDir: PUBLIC_DIR });
copyFileSync(join(ROOT, "tools/updater/update.ps1"), join(PUBLIC_DIR, "update.ps1"));

const classes = guide.classKeys.map((key) => guide.classGuides[key].className);
const quests = guide.dungeonQuests.reduce((n, d) => n + d.quests.length, 0);
console.log(
  `Addon data: ${files.length} files (${guide.dungeonQuests.length} dungeons, ${quests} quests; classes: ${classes.join(", ")}).`,
);
console.log(`Release ${version}: ${relative(ROOT, zip)}`);

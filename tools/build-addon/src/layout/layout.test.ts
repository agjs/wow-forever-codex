import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as guide from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { addonDataFiles } from "../addonData/addonData.ts";
import type { AddonDataFile } from "../addonData/addonData.types.ts";
import { checkLayout, checkToc, tocLine } from "./layout.ts";

const shared = (path: string, entries: Record<string, unknown>): AddonDataFile => ({
  path,
  target: { kind: "shared" },
  entries,
});
const classFile = (token: string, path: string, entries: Record<string, unknown>): AddonDataFile => ({
  path,
  target: { kind: "class", classToken: token },
  entries,
});

describe("checkLayout", () => {
  it("accepts shared data and per-class data with distinct keys", () => {
    const files = [
      shared("Shared/Route.lua", { route: [] }),
      classFile("WARLOCK", "Classes/WARLOCK/Info.lua", { info: {} }),
      classFile("WARLOCK", "Classes/WARLOCK/Talents.lua", { talentOrder: [] }),
      classFile("DRUID", "Classes/DRUID/Info.lua", { info: {} }),
    ];
    expect(() => checkLayout(files)).not.toThrow();
  });

  it("fails when a class writes a key the shared data already has", () => {
    const files = [
      shared("Shared/Route.lua", { route: [] }),
      classFile("DRUID", "Classes/DRUID/Info.lua", { info: {} }),
      classFile("DRUID", "Classes/DRUID/Route.lua", { route: [] }),
    ];
    expect(() => checkLayout(files)).toThrow('"route", which the shared data already defines');
  });

  it("fails when a class has no Info.lua", () => {
    const files = [classFile("MAGE", "Classes/MAGE/Talents.lua", { talentOrder: [] })];
    expect(() => checkLayout(files)).toThrow("Class MAGE has no Info.lua");
  });

  it("fails when two files share a path", () => {
    const files = [shared("Shared/Route.lua", { route: [] }), shared("Shared/Route.lua", { other: [] })];
    expect(() => checkLayout(files)).toThrow("Data/Shared/Route.lua");
  });
});

describe("checkToc", () => {
  const files = [shared("Shared/Route.lua", { route: [] }), classFile("DRUID", "Classes/DRUID/Info.lua", { info: {} })];
  const toc = (lines: readonly string[]) => ["## Title: X", "Core\\Namespace.lua", ...lines, "Init.lua"].join("\n");

  it("passes when the TOC lists the files in order", () => {
    expect(() => checkToc(toc(files.map(tocLine)), files, "X.toc")).not.toThrow();
  });

  it("names a generated file the TOC leaves out", () => {
    expect(() => checkToc(toc([tocLine(files[0] as AddonDataFile)]), files, "X.toc")).toThrow(
      "missing from the TOC: Data\\Classes\\DRUID\\Info.lua",
    );
  });

  it("names a TOC line for a file that is not generated", () => {
    expect(() => checkToc(toc([...files.map(tocLine), "Data\\Old.lua"]), files, "X.toc")).toThrow(
      "in the TOC but not generated: Data\\Old.lua",
    );
  });

  it("fails on the same files in another order", () => {
    const reversed = [...files].reverse().map(tocLine);
    expect(() => checkToc(toc(reversed), files, "X.toc")).toThrow("in a different order");
  });
});

describe("the real addon", () => {
  const here = dirname(fileURLToPath(import.meta.url));
  const tocPath = join(here, "../../../../apps/addon/ForeverCodex/ForeverCodex.toc");

  it("has a TOC that lists exactly the files the build generates", () => {
    const files = addonDataFiles({
      classKeys: guide.classKeys,
      classGuides: guide.classGuides,
      dungeons: guide.dungeons,
      dungeonQuests: guide.dungeonQuests,
      questChains: guide.questChains,
      route: guide.route,
      professions: guide.professions,
    });
    expect(() => checkToc(readFileSync(tocPath, "utf8"), files, "ForeverCodex.toc")).not.toThrow();
  });
});

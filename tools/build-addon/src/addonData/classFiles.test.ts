import type { ClassGuide } from "@codex/guide-data";
import * as guide from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { classDataFiles, replacedBy, sharedDataFiles, toCraftingProfession } from "./addonData.ts";

const druid = guide.classGuides.druid;
const paths = (files: { path: string }[]) => files.map((f) => f.path);

describe("classDataFiles", () => {
  it("writes one folder per class with the parts the addon reads", () => {
    expect(paths(classDataFiles(druid))).toEqual([
      "Classes/DRUID/Info.lua",
      "Classes/DRUID/Dungeons.lua",
      "Classes/DRUID/Talents.lua",
      "Classes/DRUID/Trainer.lua",
      "Classes/DRUID/Gear.lua",
      "Classes/DRUID/Rotation.lua",
      "Classes/DRUID/Leveling.lua",
      "Classes/DRUID/Professions.lua",
      "Classes/DRUID/Plan.lua",
    ]);
  });

  it("writes the leveling route per class: the druid's with its notes, the warlock's shared steps", () => {
    const leveling = (guide_: ClassGuide) =>
      classDataFiles(guide_).find((f) => f.path.endsWith("Leveling.lua"))?.entries.route as
        | { lo: number; hi: number; how?: string }[]
        | undefined;
    const druidRoute = leveling(druid);
    expect(druidRoute?.[0]?.how).toContain("Zephras Isle");
    expect(druidRoute?.some((step) => step.lo === 21 && step.hi === 22)).toBe(true);
    const warlockRoute = leveling(guide.classGuides.warlock);
    expect(warlockRoute?.[0]?.lo).toBe(10);
    expect(warlockRoute?.[1]?.lo).toBe(13);
    expect(warlockRoute?.[1]?.how).toBeUndefined();
  });

  it("writes the dungeon notes only for a class that has them", () => {
    const dungeonNotes = (guide_: ClassGuide) =>
      classDataFiles(guide_).find((f) => f.path.endsWith("Dungeons.lua"))?.entries.dungeonNotes;
    expect(dungeonNotes(druid)).toHaveProperty("smgy");
    expect(dungeonNotes(guide.classGuides.warlock)).toBeUndefined();
  });

  it("writes the class's name and icon in Info.lua", () => {
    const [info] = classDataFiles(druid);
    expect(info?.entries.info).toMatchObject({
      className: "Druid",
      classToken: "DRUID",
      specName: "Bear tank",
      role: "tank",
    });
  });

  it("keeps the talent trees in the guide's display order", () => {
    const talents = classDataFiles(druid).find((f) => f.path.endsWith("Talents.lua"));
    const trees = talents?.entries.talentTrees as { key: string; name: string }[];
    expect(trees.map((t) => t.key)).toEqual(Object.keys(druid.talentTreeNames));
  });

  it("maps the crafting profession and its gathering profession", () => {
    const leatherworking = druid.crafting[0];
    if (!leatherworking) throw new Error("the druid guide has no crafting profession");
    const mapped = toCraftingProfession(leatherworking);
    expect(mapped.name).toBe(leatherworking.name);
    expect(mapped.gathering?.name).toBe(leatherworking.gathering?.name);
  });

  it("writes no Plan.lua for a class without a level 60 plan, tier set or defense", () => {
    const { endgamePlan: _plan, tierSet: _tier, defensePlan: _defense, ...rest } = druid;
    const minimal: ClassGuide = { ...rest, classToken: "MINIMAL" };
    const files = classDataFiles(minimal);
    expect(paths(files)).not.toContain("Classes/MINIMAL/Plan.lua");
    expect(files.flatMap((f) => Object.keys(f.entries))).not.toContain("plan");
    expect(paths(files)).toContain("Classes/MINIMAL/Info.lua");
  });

  it("refuses a class token that is not uppercase letters", () => {
    expect(() => classDataFiles({ ...druid, classToken: "Druid" })).toThrow("must be uppercase letters");
  });
});

describe("replacedBy", () => {
  it("reads which spell a newer one replaces from its trainer text", () => {
    expect(
      replacedBy({
        "Dire Bear Form": {
          category: "bear",
          icon: "ability_racial_bearform",
          text: "Replaces Bear Form: much more armor.",
        },
        Maul: { category: "bear", icon: "ability_druid_maul", text: "Hits hard." },
      }),
    ).toEqual({ "Bear Form": "Dire Bear Form" });
  });
});

describe("sharedDataFiles", () => {
  it("writes the shared data once, with Cooking and Fishing", () => {
    const files = sharedDataFiles({
      dungeons: guide.dungeons,
      dungeonQuests: guide.dungeonQuests,
      questChains: guide.questChains,
      route: guide.route,
      professions: guide.professions,
    });
    expect(paths(files)).toEqual([
      "Shared/Dungeons.lua",
      "Shared/DungeonGuides.lua",
      "Shared/Route.lua",
      "Shared/Professions.lua",
    ]);
    expect(files.at(-1)?.entries).toMatchObject({
      cooking: { key: "cook", name: "Cooking" },
      fishing: { key: "fish", name: "Fishing" },
    });
  });
});

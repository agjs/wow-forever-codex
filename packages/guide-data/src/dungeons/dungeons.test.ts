import { describe, expect, it } from "vitest";
import { dungeonNotes } from "../classes/druid/dungeons.data.ts";
import { dungeonQuests, dungeons, questChains } from "./dungeons.data.ts";

/**
 * Ability names only a druid has, and the word bear. Shared text is shown to every class, so none of these may appear
 * in it. (Hibernate is left out: a boss casts it on a pet.)
 */
const DRUID_ONLY = [
  "Feral Charge",
  "Bash",
  "Growl",
  "Swipe",
  "Maul",
  "Frenzied Regeneration",
  "Barkskin",
  "Challenging Roar",
  "Demoralizing Roar",
  "Cure Poison",
  "Lacerate",
  "Faerie Fire",
  "Bear Form",
  "bear",
];
// "bear-like" describes an enemy, so it is not the druid's bear form.
const DRUID_WORD = new RegExp(`(?<!Dire )\\b(${DRUID_ONLY.join("|")})\\b(?!-)`, "i");

/** Every sentence of the shared guide that a class sees, tank advice included. */
const sharedText = (d: (typeof dungeons)[number]): string[] => [
  d.where,
  d.foreverNote,
  d.levelNote ?? "",
  ...d.route,
  ...d.dangers,
  ...d.questNotes,
  ...d.bosses.flatMap((b) => [...b.abilities, b.tank]),
];

const allQuestIds = dungeonQuests.flatMap((d) => d.quests.map((q) => q.id));

describe("dungeon data", () => {
  it("has unique dungeon keys", () => {
    const keys = dungeons.map((d) => d.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("has valid level ranges", () => {
    for (const d of [...dungeons, ...dungeonQuests]) {
      expect(d.levels.min, d.name).toBeLessThanOrEqual(d.levels.max);
      expect(d.levels.max, d.name).toBeLessThanOrEqual(60);
    }
  });

  it("lists each dungeon quest once", () => {
    expect(new Set(allQuestIds).size).toBe(allQuestIds.length);
  });

  it("links every quest list to a known dungeon", () => {
    const known = new Set(dungeons.map((d) => d.key));
    for (const list of dungeonQuests) expect(known.has(list.key), list.key).toBe(true);
  });

  it("only has chains for quests that are in the lists", () => {
    const ids = new Set(allQuestIds.map(String));
    for (const key of Object.keys(questChains)) expect(ids.has(key), key).toBe(true);
  });

  it("gives coordinates as (x, y) within the map", () => {
    for (const q of dungeonQuests.flatMap((d) => d.quests)) {
      const m = q.where.match(/\(([\d.]+),\s*([\d.]+)\)/);
      if (!m) continue;
      expect(Number(m[1]), q.name).toBeLessThanOrEqual(100);
      expect(Number(m[2]), q.name).toBeLessThanOrEqual(100);
    }
  });

  it("keeps druid-only ability names and the word bear out of shared dungeon text", () => {
    for (const d of dungeons) {
      for (const text of sharedText(d)) expect(text, `${d.key}: ${text}`).not.toMatch(DRUID_WORD);
    }
  });

  it("keeps every druid note on a dungeon, boss or route step that exists", () => {
    for (const [key, notes] of Object.entries(dungeonNotes)) {
      const dungeon = dungeons.find((d) => d.key === key);
      expect(dungeon, key).toBeDefined();
      if (!dungeon) continue;
      for (const step of Object.keys(notes.route ?? {})) {
        expect(Number(step), `${key} route step ${step}`).toBeGreaterThanOrEqual(1);
        expect(Number(step), `${key} route step ${step}`).toBeLessThanOrEqual(dungeon.route.length);
      }
      for (const name of Object.keys(notes.tank ?? {}))
        expect(
          dungeon.bosses.some((b) => b.name === name),
          `${key} tank note for ${name}`,
        ).toBe(true);
    }
  });
});

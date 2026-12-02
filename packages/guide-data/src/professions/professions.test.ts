import { describe, expect, it } from "vitest";
import { classGuides } from "../classes/classes.data.ts";
import { professions } from "./professions.data.ts";

const CLASS_WORD = /\b(bear|tank|druid|feral|leatherworking)\b/i;

describe("secondary profession data", () => {
  it.each([
    ["cooking", professions.cooking.ranks],
    ["fishing", professions.fishing.ranks],
  ])("%s ranks raise the cap in order up to 300", (_, ranks) => {
    const caps = ranks.map((r) => r.cap);
    expect([...caps].sort((a, b) => a - b)).toEqual(caps);
    expect(caps.at(-1)).toBe(300);
  });

  it("names a role for every food, and shows each class only the foods for its role", () => {
    for (const food of professions.cooking.food) expect(food.roles.length, food.name).toBeGreaterThan(0);
    const forWarlock = professions.cooking.food.filter((f) => f.roles.includes(classGuides.warlock.role));
    expect(forWarlock).toEqual([]);
    const forDruid = professions.cooking.food.filter((f) => f.roles.includes(classGuides.druid.role));
    expect(forDruid.length).toBeGreaterThan(0);
  });

  it("keeps class words out of the shared Cooking text", () => {
    // Step notes name items such as Smoked Bear Meat, which every class can cook, so only the general text is checked.
    const shared = [...professions.cooking.changes, ...professions.cooking.gold];
    for (const text of shared) expect(text).not.toMatch(CLASS_WORD);
  });
});

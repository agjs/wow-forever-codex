import { type CraftStep, classGuides, type ProfessionRank, type Subcraft } from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { fail } from "../../testing/fail.ts";
import {
  clampSkill,
  expandSubcrafts,
  materialsFor,
  producedBySteps,
  splitRanks,
  splitSteps,
  subcraftsUsed,
  totalMaterials,
} from "./professions.utils.ts";

const step: CraftStep = {
  from: 100,
  to: 120,
  craft: "Heavy Armor Kit",
  spellId: 1,
  count: 10,
  skillColors: [],
  reagents: [
    { quantity: 5, name: "Medium Leather", itemId: 2319 },
    { quantity: 1, name: "Cured Medium Hide", itemId: 4233 },
  ],
  recipeFrom: "",
  note: "",
  origin: "forever",
};
const curing: Subcraft = {
  name: "Cured Medium Hide",
  spellId: 2,
  reagents: [
    { quantity: 1, name: "Medium Hide", itemId: 4232 },
    { quantity: 1, name: "Salt", itemId: 4289 },
  ],
  note: "",
  expandInTotals: true,
};
const rank = (skill: number, cap: number): ProfessionRank => ({
  skill,
  cap,
  name: `Rank ${skill}`,
  where: "",
  requirement: "",
  origin: "forever",
});

describe("profession utils", () => {
  it("multiplies reagents by the number of crafts", () => {
    expect(materialsFor(step)[0]).toEqual({ name: "Medium Leather", quantity: 50, itemId: 2319 });
  });

  it("counts raw materials for cured hides and adds up totals", () => {
    const raw = expandSubcrafts([...materialsFor(step), ...materialsFor(step)], [curing]);
    expect(totalMaterials(raw)).toEqual([
      { name: "Medium Leather", quantity: 100, itemId: 2319 },
      { name: "Medium Hide", quantity: 20, itemId: 4232 },
      { name: "Salt", quantity: 20, itemId: 4289 },
    ]);
    expect(subcraftsUsed(materialsFor(step), [curing])).toEqual([curing]);
  });

  it("splits steps and trainer ranks by skill", () => {
    expect(splitSteps([step], 120)).toEqual({ passed: [step], left: [] });
    const { upcoming, done } = splitRanks([rank(1, 75), rank(50, 150), rank(125, 0)], 150);
    expect(done.map((r) => r.skill)).toEqual([1, 50]);
    expect(upcoming.map((r) => r.skill)).toEqual([125]);
  });

  it("buys hides only for the crafts still needed when a craft makes several", () => {
    const pairs: Subcraft = { ...curing, makes: 2 };
    const curingStep: CraftStep = { ...step, craft: pairs.name, count: 3, reagents: pairs.reagents };
    const needed = [{ name: pairs.name, quantity: 33, itemId: 4233 }];
    expect(expandSubcrafts(needed, [pairs])).toEqual([
      { name: "Medium Hide", quantity: 17, itemId: 4232 },
      { name: "Salt", quantity: 17, itemId: 4289 },
    ]);
    expect(expandSubcrafts(needed, [pairs], producedBySteps([curingStep], [pairs]))).toEqual([
      { name: "Medium Hide", quantity: 14, itemId: 4232 },
      { name: "Salt", quantity: 14, itemId: 4289 },
    ]);
    expect(expandSubcrafts([{ name: pairs.name, quantity: 4 }], [pairs], new Map([[pairs.name, 6]]))).toEqual([]);
  });

  it("matches Wowhead's shopping list for Leatherworking from 210 to 300", () => {
    const lw = classGuides.druid.crafting[0] ?? fail("no crafting profession");
    const { left } = splitSteps(lw.steps, 210);
    const totals = totalMaterials(
      expandSubcrafts(left.flatMap(materialsFor), lw.subcrafts, producedBySteps(left, lw.subcrafts)),
    );
    expect(Object.fromEntries(totals.map((line) => [line.name, line.quantity]))).toEqual({
      "Thick Leather": 490,
      "Silken Thread": 140,
      "Rugged Hide": 17,
      "Refined Deeprock Salt": 17,
      "Rugged Leather": 568,
      "Black Dye": 35,
      "Rune Thread": 74,
      "Heavy Scorpid Scale": 420,
    });
  });

  it("keeps skill between 1 and 300", () => {
    expect([clampSkill(0), clampSkill(999), clampSkill(Number.NaN)]).toEqual([1, 300, 1]);
  });
});

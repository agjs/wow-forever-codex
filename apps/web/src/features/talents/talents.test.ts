import { type ClassGuide, classGuides } from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { fakeGuide } from "../../testing/fakeGuide.ts";
import { finalRanks, improves, orderProblems, pointsPerTree, tankRanksAt } from "./talents.utils.ts";

const druid = classGuides.druid;
const total = (ranks: Readonly<Record<string, number>>) => Object.values(ranks).reduce((a, b) => a + b, 0);

describe("talent utils", () => {
  it("finds no problems in the druid's order", () => {
    expect(orderProblems(druid)).toEqual([]);
  });

  it("reports a talent taken before its row unlocks", () => {
    const problems = orderProblems(druid, ["primalBite", ...druid.talentOrder.slice(1)]);
    expect(problems.some((p) => p.includes("row locked"))).toBe(true);
  });

  it("spends all 51 points by 60 and none before 10", () => {
    expect(total(finalRanks(druid))).toBe(51);
    expect(total(tankRanksAt(druid, 10))).toBe(1);
  });

  it("names what a talent improves, using the guide's filters", () => {
    expect(improves(druid, "ferocity")).toContain("Maul");
    expect(improves(fakeGuide({ talentFilters: [] }), "ferocity")).toEqual([]);
  });

  it("lists the points per tree in the guide's own tree names and order", () => {
    expect(pointsPerTree(druid)).toMatch(/^\d+ Balance, \d+ Feral Combat, \d+ Restoration$/);
  });

  it("reads the trees of any guide, not only the druid's", () => {
    const fake = fakeGuide();
    expect(pointsPerTree(fake)).toMatch(/^\d+ Alpha, \d+ Beta, \d+ Gamma$/);
    expect(orderProblems(fake)).toEqual([]);
  });

  it("uses a guide's own order and checks it against that guide's trees", () => {
    const fake: ClassGuide = fakeGuide({ talentOrder: ["nothing"] });
    expect(orderProblems(fake)).toContain("level 10: unknown talent nothing");
  });
});

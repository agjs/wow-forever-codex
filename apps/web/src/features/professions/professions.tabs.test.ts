import { classGuides } from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { fail } from "../../testing/fail.ts";
import { fakeGuide } from "../../testing/fakeGuide.ts";
import { professionTabs, skillKeyOf, startSkillOf } from "./professions.tabs.ts";

describe("profession tabs", () => {
  it("keeps the skill keys the original site saved", () => {
    expect(skillKeyOf("Leatherworking")).toBe("lw");
    expect(skillKeyOf("Skinning")).toBe("skin");
    expect(skillKeyOf("Cooking")).toBe("cook");
    expect(skillKeyOf("Fishing")).toBe("fish");
    expect(skillKeyOf("Tailoring")).toBe("tailoring");
  });

  it("starts Leatherworking at 150 and everything else at 1", () => {
    expect([startSkillOf("Leatherworking"), startSkillOf("Tailoring")]).toEqual([150, 1]);
  });

  it("lists each crafting profession with its gathering spots, then the shared tabs", () => {
    expect(professionTabs(classGuides.druid).map((tab) => [tab.id, tab.label])).toEqual([
      ["lw", "Leatherworking"],
      ["lw-gather", "Skinning spots"],
      ["cook", "Cooking"],
      ["fish", "Fishing"],
      ["gold", "Gold"],
    ]);
  });

  it("gives the Warlock Tailoring and Enchanting tabs with no gathering tab, and the shared Gold tab", () => {
    expect(professionTabs(classGuides.warlock).map((tab) => [tab.id, tab.label])).toEqual([
      ["tailoring", "Tailoring"],
      ["enchanting", "Enchanting"],
      ["cook", "Cooking"],
      ["fish", "Fishing"],
      ["gold", "Gold"],
    ]);
  });

  it("adds no gathering tab for a profession without one", () => {
    const [craft] = fakeGuide().crafting;
    const { gathering: _gathering, ...plain } = craft ?? fail("no crafting profession");
    const tabs = professionTabs(fakeGuide({ crafting: [plain] }));
    expect(tabs.map((tab) => tab.view.kind)).toEqual(["craft", "cook", "fish", "gold"]);
  });
});

import { describe, expect, it } from "vitest";
import { sharedGold } from "./gold.data.ts";

describe("shared gold", () => {
  it("has no profession bands, so only the class's own bands are listed", () => {
    expect("bands" in sharedGold).toBe(false);
  });

  it("names no class, race or profession", () => {
    const text = [
      sharedGold.mount.text,
      ...sharedGold.mountSummary.map((s) => s.text),
      ...sharedGold.general.map((g) => `${g.title} ${g.text}`),
    ].join(" ");
    expect(text).not.toMatch(/\b(bear|druid|feral|warlock|paladin|skyborne|leatherworking|skinning|bags?)\b/i);
  });
});

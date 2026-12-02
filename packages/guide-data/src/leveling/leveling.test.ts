import { describe, expect, it } from "vitest";
import { route } from "./leveling.data.ts";

/** Words only one class or race has. The shared route is shown to every Horde character, so none may appear in it. */
const CLASS_WORD = /\b(druid|bear|cat form|travel form|feral|zephras|skycutter|thunder bluff|moonglade|tank)\b/i;

describe("leveling route", () => {
  it("covers every level from its start to 60 without gaps", () => {
    const first = route[0]?.levels.min ?? 0;
    for (let level = first; level <= 60; level++) {
      expect(
        route.some((step) => level >= step.levels.min && level <= step.levels.max),
        `level ${level}`,
      ).toBe(true);
    }
  });

  it("is in level order", () => {
    for (let i = 1; i < route.length; i++) {
      expect(route[i]?.levels.min ?? 0).toBeGreaterThanOrEqual(route[i - 1]?.levels.min ?? 0);
    }
  });

  it("names no class or race in the shared route", () => {
    for (const step of route) {
      const text = [step.zones, step.hub, step.how ?? "", step.notes, step.foreverNote ?? ""].join(" ");
      expect(text, `${step.levels.min}-${step.levels.max}`).not.toMatch(CLASS_WORD);
    }
  });
});

import { describe, expect, it } from "vitest";
import type { RouteStep } from "./leveling.types.ts";
import { classRoute, unmatchedNotes } from "./leveling.utils.ts";

const step = (min: number, max: number, extra: Partial<RouteStep> = {}): RouteStep => ({
  levels: { min, max },
  zones: `Zone ${min}`,
  hub: "Hub",
  notes: `Shared notes ${min}.`,
  changedInForever: false,
  ...extra,
});

describe("classRoute", () => {
  const shared = [step(13, 16, { how: "Walk." }), step(17, 20)];

  it("adds a class's notes to the step with the same levels, after the shared text", () => {
    const route = classRoute(shared, { "13-16": { how: "Fly.", notes: "Class note." } });
    expect(route[0]?.how).toBe("Walk. Fly.");
    expect(route[0]?.notes).toBe("Shared notes 13. Class note.");
    expect(route[1]).toBe(shared[1]);
  });

  it("keeps a step without a shared how-to when the class adds one", () => {
    const route = classRoute([step(13, 16)], { "13-16": { how: "Fly." } });
    expect(route[0]?.how).toBe("Fly.");
  });

  it("adds the class's own steps in level order", () => {
    const route = classRoute(shared, {}, [step(14, 15, { zones: "Own" })]);
    expect(route.map((r) => r.zones)).toEqual(["Zone 13", "Own", "Zone 17"]);
  });

  it("reports notes that match no shared step", () => {
    expect(unmatchedNotes(shared, { "13-16": {}, "21-22": {} })).toEqual(["21-22"]);
  });
});

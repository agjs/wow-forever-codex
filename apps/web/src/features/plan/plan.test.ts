import type { EndgamePhase } from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { allGoals, countDone, currentPhase } from "./plan.utils.ts";

const phase = (key: string, ...ids: string[]): EndgamePhase => ({
  key,
  title: key,
  focus: "",
  goals: ids.map((id) => ({ id, text: id, detail: "" })),
});

const PHASES = [phase("mount", "a", "b"), phase("dungeons", "c")];

describe("level 60 plan utils", () => {
  it("counts ticked goals", () => {
    expect(countDone(allGoals(PHASES), { a: true, c: false })).toEqual({ done: 1, total: 3 });
  });

  it("points at the first phase with a goal left", () => {
    expect(currentPhase(PHASES, {})?.key).toBe("mount");
    expect(currentPhase(PHASES, { a: true, b: true })?.key).toBe("dungeons");
    expect(currentPhase(PHASES, { a: true, b: true, c: true })).toBeUndefined();
  });
});

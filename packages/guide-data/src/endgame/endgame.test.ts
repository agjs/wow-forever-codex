import { describe, expect, it } from "vitest";
import { endgamePlan } from "./endgame.data.ts";

const goals = endgamePlan.phases.flatMap((phase) => phase.goals);

describe("level 60 plan", () => {
  it("gives every goal its own id, so saved ticks never collide", () => {
    const ids = goals.map((goal) => goal.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every phase its own key and at least one goal", () => {
    const keys = endgamePlan.phases.map((phase) => phase.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const phase of endgamePlan.phases) expect(phase.goals.length, phase.key).toBeGreaterThan(0);
  });

  it("never points two goals at the same item", () => {
    const items = goals.flatMap((goal) => (goal.itemId === undefined ? [] : [goal.itemId]));
    expect(new Set(items).size).toBe(items.length);
  });

  it("only asks for profession skill up to 300", () => {
    for (const goal of goals) if (goal.skill) expect(goal.skill.rank, goal.id).toBeLessThanOrEqual(300);
  });
});

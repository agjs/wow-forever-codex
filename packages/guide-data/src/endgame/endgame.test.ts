import { describe, expect, it } from "vitest";
import { defensePlan } from "./defense.data.ts";
import { endgamePlan } from "./endgame.data.ts";
import { feralheartGuide } from "./feralheart.data.ts";

const goals = endgamePlan.phases.flatMap((phase) => phase.goals);
const feralheartGoals = feralheartGuide.phases.flatMap((phase) => phase.goals);
const sum = (values: readonly number[]): number => values.reduce((total, value) => total + value, 0);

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

describe("Feralheart set guide", () => {
  it("shares saved ticks with the level 60 plan without colliding", () => {
    const ids = [...goals, ...feralheartGoals].map((goal) => goal.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every phase its own key and at least one goal", () => {
    const keys = feralheartGuide.phases.map((phase) => phase.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const phase of feralheartGuide.phases) expect(phase.goals.length, phase.key).toBeGreaterThan(0);
  });

  it("links every quest step to its own quest", () => {
    const quests = feralheartGoals.flatMap((goal) => (goal.questId === undefined ? [] : [goal.questId]));
    expect(new Set(quests).size).toBe(quests.length);
    const questSteps = feralheartGuide.phases.slice(1).flatMap((phase) => phase.goals);
    for (const goal of questSteps) expect(goal.questId, goal.id).toBeDefined();
  });
});

describe("Defense plan", () => {
  it("adds up to the totals it states", () => {
    const standard =
      defensePlan.base +
      sum(defensePlan.gear.map((source) => source.defense)) +
      sum(defensePlan.enchants.map((source) => source.defense));
    expect(standard).toBe(defensePlan.standardTotal);
    expect(standard + sum(defensePlan.extras.map((source) => source.defense))).toBe(defensePlan.maxTotal);
  });

  it("never claims to reach the cap before raids", () => {
    expect(defensePlan.maxTotal).toBeLessThan(defensePlan.cap);
  });
});

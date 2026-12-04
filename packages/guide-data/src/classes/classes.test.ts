import { describe, expect, it } from "vitest";
import { classGuides, classKeys } from "./classes.data.ts";
import type { ClassGuide } from "./classes.types.ts";

const TALENT_POINTS_AT_60 = 51;
const POINTS_PER_ROW = 5;

interface NodeRules {
  readonly max: number;
  readonly row: number;
  readonly tree: string;
  readonly requires?: string;
}

const nodeRules = (guide: ClassGuide): ReadonlyMap<string, NodeRules> =>
  new Map(
    Object.entries(guide.talentTree).flatMap(([tree, nodes]) =>
      nodes.map(
        (n) => [n.key, { max: n.maxRank, row: n.row, tree, ...(n.requires ? { requires: n.requires } : {}) }] as const,
      ),
    ),
  );

/** Walk a spend order and return the first rule it breaks, or null. */
function firstViolation(order: readonly string[], nodes: ReadonlyMap<string, NodeRules>) {
  const ranks = new Map<string, number>();
  const spentInTree = new Map<string, number>();
  for (const [index, key] of order.entries()) {
    const node = nodes.get(key);
    if (!node) return `point ${index + 1}: unknown talent "${key}"`;
    const rank = (ranks.get(key) ?? 0) + 1;
    if (rank > node.max) return `point ${index + 1}: ${key} above max rank ${node.max}`;
    const spent = spentInTree.get(node.tree) ?? 0;
    if (spent < node.row * POINTS_PER_ROW)
      return `point ${index + 1}: ${key} needs ${node.row * POINTS_PER_ROW} points in its tree, has ${spent}`;
    if (node.requires) {
      const required = nodes.get(node.requires);
      if (!required || (ranks.get(node.requires) ?? 0) < required.max)
        return `point ${index + 1}: ${key} needs ${node.requires} maxed first`;
    }
    ranks.set(key, rank);
    spentInTree.set(node.tree, spent + 1);
  }
  return null;
}

const sum = (values: readonly number[]): number => values.reduce((total, value) => total + value, 0);

describe("class guides", () => {
  it.each(classKeys)("%s has a role for the dungeon advice", (key) => {
    expect(["tank", "damage", "healer"]).toContain(classGuides[key].role);
  });

  it("are listed once each, with their own game class", () => {
    expect(Object.keys(classGuides).sort()).toEqual([...classKeys].sort());
    for (const key of classKeys) expect(classGuides[key].key).toBe(key);
    const tokens = classKeys.map((key) => classGuides[key].classToken);
    expect(new Set(tokens).size).toBe(tokens.length);
  });
});

describe.each(classKeys.map((key) => [key, classGuides[key]] as const))("%s guide", (_, guide) => {
  const nodes = nodeRules(guide);

  describe("talents", () => {
    it("spends exactly 51 points by level 60", () => {
      expect(guide.talentOrder).toHaveLength(TALENT_POINTS_AT_60);
    });

    it("names and gives a background to every tree", () => {
      for (const tree of Object.keys(guide.talentTree)) {
        expect(guide.talentTreeNames[tree], tree).toBeDefined();
        expect(guide.talentTreeBackgrounds[tree], tree).toBeDefined();
      }
    });

    it("only uses talents that are described and summarized", () => {
      for (const key of new Set(guide.talentOrder)) {
        expect(guide.talents[key], key).toBeDefined();
        expect(guide.talentSummaries[key], key).toBeDefined();
      }
    });

    it("puts every described talent in a tree that exists", () => {
      for (const talent of Object.values(guide.talents))
        expect(guide.talentTree[talent.tree], talent.key).toBeDefined();
    });

    it("follows tree rules in every order (row gates, max ranks, prerequisites)", () => {
      expect(firstViolation(guide.talentOrder, nodes)).toBeNull();
      for (const build of guide.secondSpec?.builds ?? [])
        expect(firstViolation(build.order, nodes), build.key).toBeNull();
    });
  });

  describe("rotation priority lists", () => {
    const steps = Object.values(guide.priorityLists).flat();

    it("are all named on the picker", () => {
      expect(guide.priorityListInfo.map((info) => info.key).sort()).toEqual(Object.keys(guide.priorityLists).sort());
    });

    it("only name spells with an icon and spell ID", () => {
      for (const step of [...steps, ...guide.emergencyButtons])
        expect(guide.spells[step.spell], step.spell).toBeDefined();
    });

    it("only unlock through talents that exist", () => {
      for (const { unlock } of steps)
        for (const key of [unlock.talent, unlock.onlyBefore]) if (key) expect(guide.talents[key], key).toBeDefined();
    });
  });

  describe("trainer", () => {
    it("labels every spell category", () => {
      for (const [name, info] of Object.entries(guide.trainerSpellInfo))
        expect(guide.trainerCategories[info.category], name).toBeDefined();
    });

    it("explains every spell the trainer teaches", () => {
      for (const spell of guide.trainerSpells) expect(guide.trainerSpellInfo[spell.name], spell.name).toBeDefined();
    });

    it("gives every class quest a level and at least one step", () => {
      for (const quest of guide.classQuests.quests) {
        expect(quest.level, quest.name).toBeGreaterThan(0);
        expect(quest.steps.length, quest.name).toBeGreaterThan(0);
      }
    });

    it("gives every demon grimoire a required level and item id", () => {
      for (const grimoire of guide.demonAbilities?.grimoires ?? []) {
        expect(grimoire.requiredLevel, grimoire.name).toBeGreaterThan(0);
        expect(grimoire.itemId, grimoire.name).toBeGreaterThan(0);
      }
    });

    it("places every grimoire vendor with map coordinates", () => {
      for (const grimoire of guide.demonAbilities?.grimoires ?? []) {
        if (grimoire.vendor) expect(grimoire.vendor.where, grimoire.name).toMatch(/\(\d+(\.\d+)?, \d+(\.\d+)?\)$/);
      }
    });
  });

  describe("road to 60", () => {
    it("has checkpoints that leave no level uncovered, and end at level 60", () => {
      const [first, ...rest] = guide.checkpoints;
      if (!first) return;
      let covered = first.levels.min - 1;
      for (const checkpoint of [first, ...rest]) {
        expect(checkpoint.levels.min, checkpoint.title).toBeLessThanOrEqual(covered + 1);
        expect(checkpoint.levels.max, checkpoint.title).toBeGreaterThanOrEqual(checkpoint.levels.min);
        covered = Math.max(covered, checkpoint.levels.max);
      }
      expect(covered).toBe(60);
    });

    it("only notes talent order levels from 10 to 60", () => {
      for (const level of Object.keys(guide.talentOrderNotes)) {
        expect(Number(level), level).toBeGreaterThanOrEqual(10);
        expect(Number(level), level).toBeLessThanOrEqual(60);
      }
    });
  });

  describe("spells removed from WoW: Forever", () => {
    const removed = guide.removedSpells.map((s) => s.name);

    it("are not taught by the trainer or listed as abilities", () => {
      for (const name of removed) {
        expect(
          guide.trainerSpells.some((s) => s.name === name),
          name,
        ).toBe(false);
        expect(
          guide.abilities.some((a) => a.name === name),
          name,
        ).toBe(false);
        expect(guide.spells[name], name).toBeUndefined();
      }
    });

    it("are not in any rotation or mentioned in guide text", () => {
      const text = JSON.stringify([guide.priorityLists, guide.checkpoints, guide.secondSpec ?? null]);
      for (const name of removed) expect(text.includes(name), name).toBe(false);
    });
  });

  describe("gear", () => {
    it("only lists items for slots the class fills", () => {
      for (const item of guide.gear) expect(guide.gearSlots, item.name).toContain(item.slot);
    });

    it("lists second-spec gear for slots the class fills, with a Wowhead item id", () => {
      for (const item of (guide.secondSpec?.builds ?? []).flatMap((build) => build.gear ?? [])) {
        expect(guide.gearSlots, item.name).toContain(item.slot);
        expect(item.itemId, item.name).toBeGreaterThan(0);
      }
    });

    it("gives every item a Wowhead item id and a quality from 1 to 5", () => {
      for (const item of guide.gear) {
        expect(item.itemId, item.name).toBeGreaterThan(0);
        expect(item.quality, item.name).toBeGreaterThanOrEqual(1);
        expect(item.quality, item.name).toBeLessThanOrEqual(5);
      }
    });
  });

  describe.skipIf(guide.crafting.length === 0)("main professions", () => {
    it.each(guide.crafting.map((p) => [p.name, p] as const))("%s ranks raise the cap in order up to 300", (_, p) => {
      for (const ranks of [p.ranks, ...(p.gathering ? [p.gathering.ranks] : [])]) {
        const caps = ranks.map((r) => r.cap);
        expect([...caps].sort((a, b) => a - b)).toEqual(caps);
        expect(caps.at(-1)).toBe(300);
      }
    });

    it.each(guide.crafting.map((p) => [p.name, p] as const))("%s steps are in order and never overlap", (_, p) => {
      for (let i = 1; i < p.steps.length; i++) expect(p.steps[i]?.from).toBeGreaterThanOrEqual(p.steps[i - 1]?.to ?? 0);
      for (const step of p.steps) expect(step.to, step.craft).toBeGreaterThan(step.from);
    });

    it.each(guide.crafting.map((p) => [p.name, p] as const))(
      "%s gaps sit between steps and never overlap them",
      (_, p) => {
        for (const gap of p.gaps ?? []) {
          expect(gap.to, `gap ${gap.from}`).toBeGreaterThan(gap.from);
          for (const step of p.steps)
            expect(gap.from >= step.to || gap.to <= step.from, `gap ${gap.from}-${gap.to}`).toBe(true);
        }
      },
    );

    it.each(guide.crafting.map((p) => [p.name, p] as const))("%s steps list materials", (_, p) => {
      for (const step of p.steps) {
        expect(step.reagents.length, step.craft).toBeGreaterThan(0);
        for (const r of step.reagents) expect(r.itemId, `${step.craft}: ${r.name}`).toBeGreaterThan(0);
      }
    });
  });

  const goals = guide.endgamePlan?.phases.flatMap((phase) => phase.goals) ?? [];
  const setGoals = guide.tierSet?.plan.phases.flatMap((phase) => phase.goals) ?? [];

  describe("level 60 plan and dungeon set", () => {
    it("gives every goal its own id, so saved ticks never collide", () => {
      const ids = [...goals, ...setGoals].map((goal) => goal.id);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it("gives every phase its own key and at least one goal", () => {
      for (const plan of [guide.endgamePlan, guide.tierSet?.plan]) {
        if (!plan) continue;
        const keys = plan.phases.map((phase) => phase.key);
        expect(new Set(keys).size).toBe(keys.length);
        for (const phase of plan.phases) expect(phase.goals.length, phase.key).toBeGreaterThan(0);
      }
    });

    it("never points two plan goals at the same item", () => {
      const items = goals.flatMap((goal) => (goal.itemId === undefined ? [] : [goal.itemId]));
      expect(new Set(items).size).toBe(items.length);
    });

    it("only asks for profession skill up to 300", () => {
      for (const goal of goals) if (goal.skill) expect(goal.skill.rank, goal.id).toBeLessThanOrEqual(300);
    });

    it("links every dungeon set quest step to its own quest", () => {
      const quests = setGoals.flatMap((goal) => (goal.questId === undefined ? [] : [goal.questId]));
      expect(new Set(quests).size).toBe(quests.length);
      const questSteps = guide.tierSet?.plan.phases.slice(1).flatMap((phase) => phase.goals) ?? [];
      for (const goal of questSteps) expect(goal.questId, goal.id).toBeDefined();
    });
  });

  describe("Defense plan", () => {
    const plan = guide.defensePlan;

    it.skipIf(!plan)("adds up to the totals it states and stays under the cap", () => {
      if (!plan) return;
      const standard =
        plan.base + sum(plan.gear.map((source) => source.defense)) + sum(plan.enchants.map((source) => source.defense));
      expect(standard).toBe(plan.standardTotal);
      expect(standard + sum(plan.extras.map((source) => source.defense))).toBe(plan.maxTotal);
      expect(plan.maxTotal).toBeLessThan(plan.cap);
    });
  });

  describe("leveling route", () => {
    it("covers every level from 13 to 60 without gaps, when the class has a route", () => {
      const route = guide.route;
      if (!route) return;
      for (let level = 13; level <= 60; level++)
        expect(
          route.some((step) => level >= step.levels.min && level <= step.levels.max),
          `level ${level}`,
        ).toBe(true);
    });
  });
});

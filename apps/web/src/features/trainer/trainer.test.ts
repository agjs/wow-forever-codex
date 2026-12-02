import type { TrainerSpell } from "@codex/guide-data";
import { classGuides } from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { fakeGuide } from "../../testing/fakeGuide.ts";
import { costOfNeeded, nextTrainerLevel, spellsAt, trainerLevels } from "./trainer.utils.ts";

const guide = classGuides.druid;

const spell = (name: string, cost: number, fromQuest = false, level = 20): TrainerSpell => ({
  level,
  name,
  rank: 1,
  spellId: 1,
  cost,
  fromQuest,
});

describe("trainer utils", () => {
  it("lists trainer levels in order from 10", () => {
    const levels = trainerLevels(guide);
    expect(levels[0]).toBeGreaterThanOrEqual(10);
    expect([...levels].sort((a, b) => a - b)).toEqual(levels);
  });

  it("finds the next visit after a level", () => {
    const levels = trainerLevels(guide);
    const level = levels[0] ?? 10;
    expect(nextTrainerLevel(guide, level)).toBe(levels[1]);
    expect(nextTrainerLevel(guide, 60)).toBeUndefined();
  });

  it("only counts spells you need and pay for", () => {
    expect(costOfNeeded(guide, [spell("Maul", 100), spell("Bear Form", 0, true)])).toBe(100);
  });

  it("filters spells by level", () => {
    expect(spellsAt(20, [spell("Maul", 1)])).toHaveLength(1);
    expect(spellsAt(22, [spell("Maul", 1)])).toHaveLength(0);
  });

  it("uses the levels of the guide it is given", () => {
    const fake = fakeGuide({ trainerSpells: [spell("Thing", 1, false, 14)] });
    expect(trainerLevels(fake)).toEqual([14]);
  });
});

import type { ClassGuide, TrainerSpell, TrainerSpellInfo } from "@codex/guide-data";
import { perGuide } from "../../lib/character/index.ts";
import { MIN_LEVEL } from "../../lib/level/index.ts";

/** The trainer category a spell has, with a fallback for spells the guide has no info for. */
export const spellInfo = (guide: ClassGuide, spell: TrainerSpell): TrainerSpellInfo =>
  guide.trainerSpellInfo[spell.name] ?? { category: "util", icon: "inv_misc_questionmark", text: "" };

/** Caster spells the guide marks as optional ("skip" category). */
export const isOptional = (guide: ClassGuide, spell: TrainerSpell): boolean =>
  spellInfo(guide, spell).category === "skip";

/** The label of a trainer category, or the key itself when the guide has no label for it. */
export const categoryLabel = (guide: ClassGuide, category: string): string =>
  guide.trainerCategories[category] ?? category;

/** Levels the trainer has something new at, from 10 up. */
export const trainerLevels = perGuide((guide): readonly number[] =>
  [...new Set(guide.trainerSpells.map((s) => s.level))].filter((level) => level >= MIN_LEVEL).sort((a, b) => a - b),
);

export const spellsAt = (level: number, spells: readonly TrainerSpell[]): TrainerSpell[] =>
  spells.filter((s) => s.level === level);

export const nextTrainerLevel = (guide: ClassGuide, level: number): number | undefined =>
  trainerLevels(guide).find((l) => l > level);

/** Copper for the spells you need: optional caster spells and class-quest rewards are free of it. */
export const costOfNeeded = (guide: ClassGuide, spells: readonly TrainerSpell[]): number =>
  spells.filter((s) => !isOptional(guide, s) && !s.fromQuest).reduce((total, s) => total + s.cost, 0);

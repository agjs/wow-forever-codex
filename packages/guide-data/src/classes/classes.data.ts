// Forever Codex guide data. The website and the addon are both built from this package.
import type { ClassGuide, ClassKey, ClassRole, UpcomingClass } from "./classes.types.ts";
import { druid } from "./druid/index.ts";
import { warlock } from "./warlock/index.ts";

/** Every class guide, in the order the class picker shows them. */
export const classGuides: Readonly<Record<ClassKey, ClassGuide>> = { druid, warlock };

export const classKeys: readonly ClassKey[] = ["druid", "warlock"];

/** Classes whose guide is being written. The class picker lists them as "soon". */
export const upcomingClasses: readonly UpcomingClass[] = [];

/** The class shown to a visitor who has not picked one. */
export const DEFAULT_CLASS: ClassKey = "druid";

/** The role as a word for a sentence: "Best food for a tank". */
export const ROLE_NAMES: Readonly<Record<ClassRole, string>> = {
  tank: "tank",
  damage: "damage dealer",
  healer: "healer",
};

export const isClassKey = (value: unknown): value is ClassKey => classKeys.some((key) => key === value);

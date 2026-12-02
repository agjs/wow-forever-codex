// Forever Codex guide data. The website and the addon are both built from this package.
import type { ClassGuide, ClassKey, UpcomingClass } from "./classes.types.ts";
import { druid } from "./druid/index.ts";
import { warlock } from "./warlock/index.ts";

/** Every class guide, in the order the class picker shows them. */
export const classGuides: Readonly<Record<ClassKey, ClassGuide>> = { druid, warlock };

export const classKeys: readonly ClassKey[] = ["druid", "warlock"];

/** Classes whose guide is being written. The class picker lists them as "soon". */
export const upcomingClasses: readonly UpcomingClass[] = [];

/** The class shown to a visitor who has not picked one. */
export const DEFAULT_CLASS: ClassKey = "druid";

export const isClassKey = (value: unknown): value is ClassKey => classKeys.some((key) => key === value);

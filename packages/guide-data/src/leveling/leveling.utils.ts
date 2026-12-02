import type { RouteStep, RouteStepNotes } from "./leveling.types.ts";

const key = (step: RouteStep): string => `${step.levels.min}-${step.levels.max}`;

const join = (...parts: readonly (string | undefined)[]): string | undefined => {
  const text = parts.filter((part) => part).join(" ");
  return text || undefined;
};

/**
 * A class's leveling route: the shared steps with the class's notes added to the matching step, plus the steps only
 * this class has. Steps stay in level order.
 */
export function classRoute(
  shared: readonly RouteStep[],
  notes: Readonly<Record<string, RouteStepNotes>>,
  own: readonly RouteStep[] = [],
): RouteStep[] {
  const merged = shared.map((step): RouteStep => {
    const extra = notes[key(step)];
    if (!extra) return step;
    const how = join(step.how, extra.how);
    const foreverNote = join(step.foreverNote, extra.foreverNote);
    return {
      ...step,
      notes: join(step.notes, extra.notes) ?? "",
      ...(how ? { how } : {}),
      ...(foreverNote ? { foreverNote } : {}),
    };
  });
  return [...merged, ...own].sort((a, b) => a.levels.min - b.levels.min);
}

/** Notes keys that match no shared step, so a typo in a note cannot go unnoticed. */
export function unmatchedNotes(
  shared: readonly RouteStep[],
  notes: Readonly<Record<string, RouteStepNotes>>,
): string[] {
  const keys = new Set(shared.map(key));
  return Object.keys(notes).filter((k) => !keys.has(k));
}

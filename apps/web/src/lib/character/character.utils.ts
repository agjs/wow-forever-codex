import { type ClassGuide, type ClassKey, isClassKey } from "@codex/guide-data";

/**
 * The class the original site was about. Its saved values keep their old keys ("btc:level"); every other
 * class gets its own keys ("btc:warlock:level").
 */
export const LEGACY_CHARACTER: ClassKey = "druid";

/**
 * The browser key for one class's value: the name for the legacy class, "<class>:<name>" for the rest.
 * Takes any class name, so a class added later gets its own keys without changes here.
 */
export const scopedKey = (character: string, name: string): string =>
  character === LEGACY_CHARACTER ? name : `${character}:${name}`;

/** The class in a page address ("druid" in /druid/talents/). Throws for an address that is not a class. */
export function characterOf(param: string | undefined): ClassKey {
  if (isClassKey(param)) return param;
  throw new Error(`Unknown class "${param ?? ""}"`);
}

/**
 * Memoizes a function of a guide per guide object. Guides are constants, so each one is built once.
 * Use it for values that are expensive to rebuild on every render (linkers, lookup tables).
 */
export function perGuide<T>(build: (guide: ClassGuide) => T): (guide: ClassGuide) => T {
  const cache = new WeakMap<ClassGuide, T>();
  return (guide) => {
    const cached = cache.get(guide);
    if (cached !== undefined) return cached;
    const value = build(guide);
    cache.set(guide, value);
    return value;
  };
}

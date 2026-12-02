import { type ClassKey, DEFAULT_CLASS, isClassKey } from "@codex/guide-data";
import { type StoredValue, storedValue } from "../storage/index.ts";
import { scopedKey } from "./character.utils.ts";

/** Which class the visitor last looked at. The root page sends them there. */
export const characterStore: StoredValue<ClassKey> = storedValue("character", DEFAULT_CLASS, isClassKey);

/** A value saved separately for each class. Get the store for a class, then read and write it. */
export type CharacterStore<T> = (character: ClassKey) => StoredValue<T>;

/** One stored value per class, created once per class and shared by every component that reads it. */
export function perCharacter<T>(name: string, fallback: T, isValid: (value: unknown) => value is T): CharacterStore<T> {
  const stores = new Map<ClassKey, StoredValue<T>>();
  return (character) => {
    const existing = stores.get(character);
    if (existing) return existing;
    const created = storedValue(scopedKey(character, name), fallback, isValid);
    stores.set(character, created);
    return created;
  };
}

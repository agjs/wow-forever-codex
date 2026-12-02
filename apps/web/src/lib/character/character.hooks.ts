import { useStored } from "../storage/index.ts";
import { useCharacter } from "./character.context.tsx";
import type { CharacterStore } from "./character.store.ts";

/** A value saved for the class being shown. Re-renders when it changes. */
export function useCharacterStored<T>(store: CharacterStore<T>): readonly [T, (value: T) => void] {
  return useStored(store(useCharacter()));
}

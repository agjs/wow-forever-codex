import { useCallback } from "react";
import { useCharacterStored } from "../character/index.ts";
import { levelStore } from "./level.store.ts";
import { clampLevel } from "./level.utils.ts";

export function useLevel(): readonly [number, (level: number) => void] {
  const [stored, setStored] = useCharacterStored(levelStore);
  const setLevel = useCallback((next: number) => setStored(clampLevel(next)), [setStored]);
  return [clampLevel(stored), setLevel];
}

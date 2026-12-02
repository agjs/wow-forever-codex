import { useEffect } from "react";
import { type CharacterProps, characterStore } from "../../lib/character/index.ts";

/** Saves the class being shown as the visitor's character, so the root page opens it next time. Renders nothing. */
export function RememberCharacter({ character }: CharacterProps) {
  useEffect(() => characterStore.set(character), [character]);
  return null;
}

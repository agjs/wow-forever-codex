import { type CharacterStore, perCharacter } from "../../lib/character/index.ts";
import { isNumber, isString } from "../../lib/storage/index.ts";
import { skillKeyOf, startSkillOf } from "./professions.tabs.ts";

/** The tab the visitor last opened on the professions page. */
export const tabStore = perCharacter("prof", "", isString);

const skillStores = new Map<string, CharacterStore<number>>();

/** Skill in one profession, saved as "skill:lw" etc. like the original site. */
export function skillStore(name: string): CharacterStore<number> {
  const key = skillKeyOf(name);
  const existing = skillStores.get(key);
  if (existing) return existing;
  const created = perCharacter(`skill:${key}`, startSkillOf(name), isNumber);
  skillStores.set(key, created);
  return created;
}

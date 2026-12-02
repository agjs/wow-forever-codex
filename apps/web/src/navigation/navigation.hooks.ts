import { useCharacter } from "../lib/character/index.ts";
import { classPath, pageHref } from "./navigation.utils.ts";

/** Link to a section of the class being shown. */
export function useSectionHref(): (slug: string, hash?: string) => string {
  const character = useCharacter();
  return (slug, hash) => pageHref(import.meta.env.BASE_URL, classPath(character, slug), hash);
}

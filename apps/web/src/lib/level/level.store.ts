import { perCharacter } from "../character/index.ts";
import { isNumber } from "../storage/index.ts";
import { MIN_LEVEL } from "./level.utils.ts";

/**
 * The player's level for each class, saved in the browser. Every island of a class page shares it.
 * The server renders at level 10 so every section's full content is in the HTML for search engines.
 */
export const levelStore = perCharacter("level", MIN_LEVEL, isNumber);

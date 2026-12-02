import { linkify, useLinker } from "../../lib/wowhead/index.ts";
import { WowLink } from "../WowLink/index.ts";

interface RichProps {
  readonly text: string | undefined;
}

/** Guide text with spell, item, NPC and quest names linked to Wowhead (first mention of each). */
export function Rich({ text }: RichProps) {
  const linker = useLinker();
  if (!text) return null;
  let offset = 0;
  return linkify(text, linker).map((part) => {
    const key = offset;
    offset += part.text.length;
    return part.path ? (
      <WowLink key={key} path={part.path} className="wh">
        {part.text}
      </WowLink>
    ) : (
      <span key={key}>{part.text}</span>
    );
  });
}

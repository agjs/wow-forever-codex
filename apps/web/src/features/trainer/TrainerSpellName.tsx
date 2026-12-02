import type { TrainerSpell } from "@codex/guide-data";
import { Icon } from "../../components/Icon/index.ts";
import { WowLink } from "../../components/WowLink/index.ts";
import { useGuide } from "../../lib/character/index.ts";
import { spellInfo } from "./trainer.utils.ts";

export function TrainerSpellName({ spell }: { readonly spell: TrainerSpell }) {
  const guide = useGuide();
  return (
    <>
      <WowLink path={`spell=${spell.spellId}`}>
        <Icon name={spellInfo(guide, spell).icon} alt={spell.name} /> {spell.name}
      </WowLink>
      {spell.rank > 0 && <span className="rk"> rank {spell.rank}</span>}
    </>
  );
}

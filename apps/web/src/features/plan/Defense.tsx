import type { DefenseSource } from "@codex/guide-data";
import { WowLink } from "../../components/WowLink/index.ts";
import { useGuide, withCharacter } from "../../lib/character/index.ts";

function Rows({ sources }: { readonly sources: readonly DefenseSource[] }) {
  return sources.map((source) => (
    <tr key={source.name}>
      <td>{source.slot}</td>
      <td>
        {source.itemId === undefined ? (
          <b>{source.name}</b>
        ) : (
          <WowLink path={`item=${source.itemId}`} className="wh">
            {source.name}
          </WowLink>
        )}
        <br />
        <span className="muted">{source.how}</span>
      </td>
      <td className="c">+{source.defense}</td>
    </tr>
  ));
}

function Total({ label, value }: { readonly label: string; readonly value: number }) {
  return (
    <tr>
      <td colSpan={2}>
        <b>{label}</b>
      </td>
      <td className="c">{value}</td>
    </tr>
  );
}

/** Every point of Defense before raids: the gear list, its enchants, then the swaps that add more. */
function DefensePage() {
  const guide = useGuide();
  const plan = guide.defensePlan;
  if (!plan) return null;
  const { base, cap, intro, gear, enchants, standardTotal, extras, maxTotal, verdict } = plan;
  return (
    <>
      <p>{intro}</p>
      <div className="tablewrap">
        <table className="mx">
          <thead>
            <tr>
              <th>Slot</th>
              <th>What</th>
              <th>Defense</th>
            </tr>
          </thead>
          <tbody>
            <Total label="A level 60 character with no gear" value={base} />
            <Rows sources={gear} />
            <Rows sources={enchants} />
            <Total label="The pre-raid gear list with its enchants" value={standardTotal} />
            <Rows sources={extras} />
            <Total label="The most you can reach before raids" value={maxTotal} />
            <Total label="No more critical hits from raid bosses" value={cap} />
          </tbody>
        </table>
      </div>
      <p>{verdict}</p>
    </>
  );
}

export const Defense = withCharacter(DefensePage);

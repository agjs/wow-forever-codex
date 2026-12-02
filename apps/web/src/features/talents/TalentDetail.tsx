import { Icon } from "../../components/Icon/index.ts";
import { Rich } from "../../components/Rich/index.ts";
import { WowLink } from "../../components/WowLink/index.ts";
import { useGuide } from "../../lib/character/index.ts";
import { levelsTaking, plural } from "../../lib/level/index.ts";
import { finalRanks, improves, nodeByKey } from "./talents.utils.ts";

const MAX_STARS = 5;

interface TalentDetailProps {
  readonly talentKey: string;
  readonly rank: number;
}

/** The side panel on the talent page: plain summary, in-game text, when to take it and why. */
export function TalentDetail({ talentKey, rank }: TalentDetailProps) {
  const guide = useGuide();
  const node = nodeByKey(guide, talentKey);
  if (!node) return null;
  const talent = guide.talents[talentKey];
  const levels = levelsTaking(guide.talentOrder, talentKey);
  const shownRank = Math.max(1, rank);
  /** Only talents with text for every rank can show the text of the rank being planned. */
  const hasEveryRank = node.descriptions.length >= node.maxRank;
  const affects = improves(guide, talentKey);
  const prerequisite = node.requires ? nodeByKey(guide, node.requires) : undefined;
  const planned = finalRanks(guide)[talentKey];
  const summary = guide.talentSummaries[talentKey];

  return (
    <aside className="tdetail">
      <div className="hd">
        <Icon name={node.icon} className="ico lg" />
        <div>
          <b>
            <WowLink path={`spell=${node.spellId}`}>{node.name}</WowLink>
          </b>
          <span>
            {guide.talentTreeNames[node.tree]} · {node.maxRank} {plural(node.maxRank, "rank")}
          </span>
        </div>
      </div>
      {summary && <p className="big">{summary.summary}</p>}
      <div className="gametip">
        {hasEveryRank ? (
          <>
            <small>In-game text, rank {shownRank}</small>
            {node.descriptions[shownRank - 1]}
            {node.maxRank > 1 && rank < node.maxRank && (
              <>
                <small>
                  At {node.maxRank}/{node.maxRank}
                </small>
                {node.descriptions[node.maxRank - 1]}
              </>
            )}
          </>
        ) : (
          <>
            <small>In-game text, rank 1 (higher ranks are not written here)</small>
            {node.descriptions[0]}
          </>
        )}
      </div>
      <dl>
        {talent && (
          <>
            <dt>For your build</dt>
            <dd>
              <span className="stars">
                {"★".repeat(talent.value)}
                {"☆".repeat(Math.max(0, MAX_STARS - talent.value))}
              </span>
            </dd>
          </>
        )}
        <dt>You have</dt>
        <dd>
          {rank} of {node.maxRank}
          {planned ? ` · plan: ${planned}` : " · not in this build"}
        </dd>
        {levels.length > 0 && (
          <>
            <dt>Take at</dt>
            <dd>level {levels.join(", ")}</dd>
          </>
        )}
        {affects.length > 0 && (
          <>
            <dt>Improves</dt>
            <dd>{affects.join(", ")}</dd>
          </>
        )}
        {prerequisite && (
          <>
            <dt>Needs</dt>
            <dd>{prerequisite.name} fully learned first</dd>
          </>
        )}
      </dl>
      {talent?.why && (
        <div className="why">
          <Rich text={talent.why} />
        </div>
      )}
    </aside>
  );
}

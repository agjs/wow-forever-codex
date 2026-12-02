import { Segmented } from "../../components/Segmented/index.ts";
import { useCharacterStored, useGuide, withCharacter } from "../../lib/character/index.ts";
import { useLevel } from "../../lib/level/index.ts";
import { useWowheadRefresh } from "../../lib/wowhead/index.ts";
import { Cooking } from "./Cooking.tsx";
import { Crafting } from "./Crafting.tsx";
import { Fishing } from "./Fishing.tsx";
import { Gathering } from "./Gathering.tsx";
import { Gold } from "./Gold.tsx";
import { tabStore } from "./professions.store.ts";
import { type ProfessionTab, professionTabs } from "./professions.tabs.ts";

function TabView({ tab, level }: { readonly tab: ProfessionTab; readonly level: number }) {
  const view = tab.view;
  switch (view.kind) {
    case "craft":
      return <Crafting profession={view.profession} />;
    case "gather":
      return <Gathering profession={view.profession} gathering={view.gathering} level={level} />;
    case "cook":
      return <Cooking level={level} />;
    case "fish":
      return <Fishing />;
    case "gold":
      return <Gold level={level} />;
  }
}

/** The professions page: one tab per profession, with the skill you enter and what to do at it. */
function ProfessionsPage() {
  const guide = useGuide();
  const [level] = useLevel();
  const [saved, setTab] = useCharacterStored(tabStore);
  useWowheadRefresh();
  const tabs = professionTabs(guide);
  const tab = tabs.find((t) => t.id === saved) ?? tabs[0];
  if (!tab) return null;

  return (
    <>
      <Segmented
        label="Profession"
        options={tabs.map((t) => [t.id, t.label] as const)}
        value={tab.id}
        onChange={setTab}
      />
      <TabView tab={tab} level={level} />
    </>
  );
}

export const Professions = withCharacter(ProfessionsPage);

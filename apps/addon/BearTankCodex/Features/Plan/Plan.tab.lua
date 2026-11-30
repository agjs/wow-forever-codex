local _, ns = ...
local Selectors = ns.module("Plan.selectors")
local Store = ns.module("Core.Store")
local Tabs = ns.module("UI.Tabs")

Tabs.register({
  id = "plan",
  label = "Level 60 plan",
  icon = "inv_misc_head_dragon_01",
  group = "Play",
  order = 4,
  topics = { "player", "skills", "gear", "quests" },
  build = function(ctx)
    local rows = Selectors.rows(ctx, ns.data.plan, Store.get("plan"))
    rows[#rows + 1] = Selectors.defenseCard(ns.data.defense)
    return rows
  end,
})

-- The Feralheart set guide is the same kind of checklist and shares the plan's saved ticks.
Tabs.register({
  id = "feralheart",
  label = "Feralheart set",
  icon = "inv_bracer_09",
  group = "Play",
  order = 5,
  topics = { "player", "gear", "quests" },
  build = function(ctx)
    return Selectors.rows(ctx, ns.data.feralheart, Store.get("plan"), {
      title = "Feralheart set",
      sub = "Collect the blue Wildheart pieces, then Mokvar in Orgrimmar turns them into Feralheart. Click a step to tick it. Quests you have done tick themselves.",
    })
  end,
})

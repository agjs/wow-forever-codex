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
  requires = { "plan" },
  build = function(ctx)
    local rows = Selectors.rows(ctx, ns.data.plan, Store.get("plan"))
    if ns.data.defense then
      rows[#rows + 1] = Selectors.defenseCard(ns.data.defense)
    end
    return rows
  end,
})

-- A class's tier set guide (its title and icon come from the class) is the same kind of checklist. It shares the
-- plan's saved ticks.
Tabs.register({
  id = "tierSet",
  label = function(data)
    return data.tierSet.title
  end,
  icon = function(data)
    return data.tierSet.icon
  end,
  group = "Play",
  order = 5,
  topics = { "player", "gear", "quests" },
  requires = { "tierSet", "tierSetPlan" },
  build = function(ctx)
    return Selectors.rows(ctx, ns.data.tierSetPlan, Store.get("plan"), {
      title = ns.data.tierSet.title,
      sub = "Click a step to tick it. Quests you have done tick themselves.",
    })
  end,
})

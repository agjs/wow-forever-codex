local _, ns = ...
local Selectors = ns.module("Plan.selectors")
local Store = ns.module("Core.Store")

ns.module("UI.Tabs").register({
  id = "plan",
  label = "Level 60 plan",
  icon = "inv_misc_head_dragon_01",
  group = "Play",
  order = 4,
  topics = { "player", "skills", "gear" },
  build = function(ctx)
    return Selectors.rows(ctx, ns.data.plan, Store.get("plan"))
  end,
})

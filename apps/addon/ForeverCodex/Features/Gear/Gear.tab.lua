local _, ns = ...
local Selectors = ns.module("Gear.selectors")

ns.module("UI.Tabs").register({
  id = "gear",
  label = "Gear",
  icon = "inv_chest_leather_04",
  group = "Your class",
  order = 12,
  topics = { "player", "gear", "bags" },
  requires = { "info", "gear" },
  build = function(ctx)
    return Selectors.rows(ctx, ns.data)
  end,
})

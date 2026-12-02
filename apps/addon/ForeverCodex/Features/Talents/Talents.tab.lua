local _, ns = ...
local Selectors = ns.module("Talents.selectors")

ns.module("UI.Tabs").register({
  id = "talents",
  label = "Talents",
  icon = function(data)
    return data.info.icon
  end,
  group = "Your class",
  order = 10,
  topics = { "player" },
  requires = { "info" },
  build = function(ctx)
    return Selectors.rows(ctx, ns.data)
  end,
})

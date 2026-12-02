local _, ns = ...
local Selectors = ns.module("Rotation.selectors")
local Store = ns.module("Core.Store")

ns.module("UI.Tabs").register({
  id = "rotation",
  label = "Rotation",
  icon = function(data)
    return data.info.icon
  end,
  group = "Your class",
  order = 11,
  topics = { "player" },
  requires = { "info" },
  build = function(ctx)
    return Selectors.rows(ctx, ns.data, Store.get("rotation"))
  end,
})

-- Init: wires everything once the addon and its SavedVariables are loaded.
local _, ns = ...
local Events = ns.module("Core.Events")
local Store = ns.module("Core.Store")
local Text = ns.module("Core.Text")

Events.on("ADDON_LOADED", function(_, name)
  if name ~= ns.name then
    return
  end
  Store.load()
  -- /codex first, so the command exists even if a later step fails
  ns.module("Commands.Slash").init()
  ns.module("Services.State").init()
  ns.module("UI.Window").init()
  ns.module("QuestTags").init()
  ns.module("MinimapButton").init()
  Text.say("version " .. ns.version .. " loaded. Type /codex to open, /codex help for more.")
end)

-- Once the character is in the world: its saved settings, and the class data for its class.
Events.on("PLAYER_LOGIN", function()
  local Api = ns.module("Services.Api")
  local _, token = Api.classInfo()
  Store.useCharacter(Api.characterKey() or "unknown")
  ns.module("Core.Classes").select(token)
  ns.module("MinimapButton").refresh()
end)

-- Namespace: module registry shared by every file through the addon's private `ns` table.
local addonName, ns = ...

ns.name = addonName
ns.version = "4.3.3"

-- Shared data (dungeons, the shared route as sharedRoute, Cooking, Fishing), filled by Data/Shared/*.lua. Every
-- character sees it. A class's own route and dungeon notes come from its Data/Classes folder.
ns.data = ns.data or {}

-- Class data, filled by Data/Classes/<TOKEN>/*.lua: ns.classes.DRUID = { talents = ..., ... }. Only the entries of
-- the logged-in character's class are visible through ns.data (see Core/Classes.lua).
ns.classes = ns.classes or {}

-- The table a generated class file writes into. Creates it on first use.
function ns.classData(token)
  local data = ns.classes[token]
  if not data then
    data = {}
    ns.classes[token] = data
  end
  return data
end

local modules = {}

-- ns.module("Feature.part") returns the same table every time, so files can extend each other.
function ns.module(name)
  local m = modules[name]
  if not m then
    m = {}
    modules[name] = m
  end
  return m
end

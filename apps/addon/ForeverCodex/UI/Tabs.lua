-- Tabs: registry of the window's sections. Each feature registers one in its <Feature>.tab.lua.
-- tab = { id, label, icon, group, order, topics = { "quests", ... }, requires = { "info" }, build = function(ctx) }
-- label and icon are strings, or functions of the class data when the class names its own (the tier set's title).
-- requires lists the ns.data keys a tab needs. A class whose guide lacks one of them, or has an empty list for it
-- (a class with no gear yet), does not get the tab.
-- Sections show in the sidebar by `order`, under their `group` heading (Play, Your class, Professions).
local _, ns = ...
local Tabs = ns.module("UI.Tabs")

local list = {}

function Tabs.register(tab)
  list[#list + 1] = tab
  table.sort(list, function(a, b)
    return a.order < b.order
  end)
end

function Tabs.all()
  return list
end

-- A key counts as present when it is set and, for a list or table, not empty.
local function present(value)
  if value == nil then
    return false
  end
  return type(value) ~= "table" or next(value) ~= nil
end

-- Whether the data has everything the tab requires.
function Tabs.available(tab, data)
  for _, key in ipairs(tab.requires or {}) do
    if not present(data[key]) then
      return false
    end
  end
  return true
end

-- The tabs this data shows, in sidebar order.
function Tabs.visible(data)
  local out = {}
  for _, tab in ipairs(list) do
    if Tabs.available(tab, data) then
      out[#out + 1] = tab
    end
  end
  return out
end

local function resolve(value, data)
  if type(value) == "function" then
    return value(data)
  end
  return value
end

function Tabs.label(tab, data)
  return resolve(tab.label, data)
end

function Tabs.icon(tab, data)
  return resolve(tab.icon, data)
end

function Tabs.get(id)
  for _, t in ipairs(list) do
    if t.id == id then
      return t
    end
  end
end

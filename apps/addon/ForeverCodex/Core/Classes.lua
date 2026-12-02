-- Classes: picks the class data for the logged-in character. ns.data holds the shared data and, through a lookup
-- into the active class, the entries of the one class the character plays. A class with no guide has none.
local _, ns = ...
local Classes = ns.module("Core.Classes")

local active = {}

-- The entries of one class, or none when the addon has no guide for it. Pure: `all` is ns.classes.
function Classes.dataFor(all, token)
  return (token and all[token]) or {}
end

-- Makes ns.data show this class's entries from now on. Safe to call again (for example, after a class change).
function Classes.select(token)
  active = Classes.dataFor(ns.classes, token)
end

-- Reading a key that is not shared falls through to the active class. Selectors read ns.data and never know which.
setmetatable(ns.data, {
  __index = function(_, key)
    return active[key]
  end,
})

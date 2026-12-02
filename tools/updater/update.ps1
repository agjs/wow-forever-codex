<#
  Forever Codex updater for Windows.

  Run once from PowerShell:
    irm https://agjs.github.io/wow-forever-codex/update.ps1 | iex

  What it does:
    1. Finds your WoW: Forever AddOns folder (registry, common paths, or asks once) and remembers it.
    2. Compares the installed version with the latest one on the site; downloads only when newer.
    3. Replaces AddOns\ForeverCodex and removes the old AddOns\BearTankCodex and AddOns\BearTankQuests.
    4. On the first run, offers to update automatically every time you sign in to Windows,
       and puts an "Update Forever Codex" shortcut on your desktop.
    5. Moves over from the Bear Tank Codex updater: its settings, sign-in task and desktop shortcut are
       replaced by the Forever Codex ones, so only one updater runs.

  Flags (when run as a saved script): -Quiet (no prompts, used by the automatic task), -Force (reinstall).
#>
param([switch]$Quiet, [switch]$Force)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"   # makes Invoke-WebRequest much faster in Windows PowerShell 5.1

$Site = "https://agjs.github.io/wow-forever-codex"
$AddonName = "ForeverCodex"
# Folders of earlier versions of the addon (Bear Tank Codex, and before it Bear Tank Quests), removed on install
$LegacyAddons = @("BearTankCodex", "BearTankQuests")
$ConfigDir = Join-Path $env:APPDATA "ForeverCodex"
$ConfigFile = Join-Path $ConfigDir "config.json"
$LocalScript = Join-Path $ConfigDir "update.ps1"
$TaskName = "Forever Codex updater"
# What the Bear Tank Codex updater left behind on this PC: its sign-in task, desktop shortcut and settings folder
$LegacyTaskName = "Bear Tank Codex updater"
$LegacyShortcut = "Update Bear Tank Codex.lnk"
$LegacyConfigFile = Join-Path $env:APPDATA "BearTankCodex\config.json"

function Say($msg, $color = "Gray") { if (-not $Quiet) { Write-Host $msg -ForegroundColor $color } }

function Read-Config {
  # the settings from the Bear Tank Codex updater (the WoW folder) carry over when there are none yet
  foreach ($file in @($ConfigFile, $LegacyConfigFile)) {
    if (Test-Path $file) { return Get-Content $file -Raw | ConvertFrom-Json }
  }
  return [pscustomobject]@{ addonsPath = $null }
}

function Save-Config($config) {
  New-Item -ItemType Directory -Force -Path $ConfigDir | Out-Null
  $config | ConvertTo-Json | Set-Content -Path $ConfigFile -Encoding UTF8
}

# ---------- find the AddOns folder ----------

function Find-WowRoot {
  $keys = @(
    "HKLM:\SOFTWARE\WOW6432Node\Blizzard Entertainment\World of Warcraft",
    "HKLM:\SOFTWARE\Blizzard Entertainment\World of Warcraft"
  )
  foreach ($key in $keys) {
    $p = (Get-ItemProperty -Path $key -ErrorAction SilentlyContinue).InstallPath
    if ($p) {
      # InstallPath usually points at a flavor folder like ...\World of Warcraft\_retail_\
      $root = $p.TrimEnd("\")
      if ((Split-Path $root -Leaf) -like "_*_") { $root = Split-Path $root -Parent }
      if (Test-Path $root) { return $root }
    }
  }
  $candidates = @(
    "${env:ProgramFiles(x86)}\World of Warcraft",
    "$env:ProgramFiles\World of Warcraft",
    "C:\Games\World of Warcraft",
    "D:\World of Warcraft",
    "D:\Games\World of Warcraft"
  )
  foreach ($c in $candidates) { if ($c -and (Test-Path $c)) { return $c } }
  return $null
}

function Resolve-AddonsPath($config) {
  if ($config.addonsPath -and (Test-Path $config.addonsPath)) { return $config.addonsPath }
  $root = Find-WowRoot
  if ($root -and (Test-Path (Join-Path $root "_forever_"))) {
    $path = Join-Path $root "_forever_\Interface\AddOns"
  } elseif ($Quiet) {
    throw "WoW: Forever folder not found. Run the updater once by hand to set it."
  } else {
    Say "I couldn't find WoW: Forever automatically." Yellow
    Say "In the Battle.net app, pick WoW: Forever, click the gear next to Play, choose 'Show in Explorer'," Yellow
    Say "and paste the path of the World of Warcraft folder it opens (the one that contains _forever_)." Yellow
    $root = (Read-Host "World of Warcraft folder").Trim('"', ' ')
    if (-not (Test-Path (Join-Path $root "_forever_"))) { throw "No _forever_ folder in '$root'." }
    $path = Join-Path $root "_forever_\Interface\AddOns"
  }
  New-Item -ItemType Directory -Force -Path $path | Out-Null
  $config.addonsPath = $path
  Save-Config $config
  return $path
}

# ---------- versions ----------

function Get-InstalledVersion($addonsPath) {
  $toc = Join-Path $addonsPath "$AddonName\$AddonName.toc"
  if (-not (Test-Path $toc)) { return $null }
  $line = Select-String -Path $toc -Pattern "^## Version:\s*(.+)$" | Select-Object -First 1
  if ($line) { return $line.Matches[0].Groups[1].Value.Trim() }
  return $null
}

function Get-LatestVersion {
  $nocache = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
  return (Invoke-WebRequest -UseBasicParsing "$Site/addon-version.txt?t=$nocache").Content.Trim()
}

# ---------- install ----------

function Install-Latest($addonsPath, $version) {
  $tmp = Join-Path $env:TEMP "ForeverCodex-$version"
  $zip = "$tmp.zip"
  Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
  Invoke-WebRequest -UseBasicParsing "$Site/$AddonName.zip?v=$version" -OutFile $zip
  Expand-Archive -Path $zip -DestinationPath $tmp -Force
  $source = Join-Path $tmp $AddonName
  if (-not (Test-Path (Join-Path $source "$AddonName.toc"))) { throw "The download doesn't look right (no $AddonName.toc)." }

  $target = Join-Path $addonsPath $AddonName
  Remove-Item -Recurse -Force $target -ErrorAction SilentlyContinue
  Move-Item -Path $source -Destination $target
  foreach ($old in $LegacyAddons) { Remove-Item -Recurse -Force (Join-Path $addonsPath $old) -ErrorAction SilentlyContinue }
  Remove-Item -Recurse -Force $tmp, $zip -ErrorAction SilentlyContinue
}

# ---------- moving over from the Bear Tank Codex updater ----------

# Removes the old updater's desktop shortcut, sign-in task and settings folder. Its sign-in task would otherwise keep
# running the old script, which installs the old addon again.
function Remove-Legacy {
  $desktop = [Environment]::GetFolderPath("Desktop")
  Remove-Item -Force (Join-Path $desktop $LegacyShortcut) -ErrorAction SilentlyContinue
  Unregister-ScheduledTask -TaskName $LegacyTaskName -Confirm:$false -ErrorAction SilentlyContinue
  Remove-Item -Recurse -Force (Join-Path $env:APPDATA "BearTankCodex") -ErrorAction SilentlyContinue
}

# ---------- first-run setup: keep a local copy, desktop shortcut, optional sign-in task ----------

function Ensure-LocalCopy {
  New-Item -ItemType Directory -Force -Path $ConfigDir | Out-Null
  Invoke-WebRequest -UseBasicParsing "$Site/update.ps1" -OutFile $LocalScript
}

function Ensure-Shortcut {
  $desktop = [Environment]::GetFolderPath("Desktop")
  $lnk = Join-Path $desktop "Update Forever Codex.lnk"
  if (Test-Path $lnk) { return }
  $shell = New-Object -ComObject WScript.Shell
  $s = $shell.CreateShortcut($lnk)
  $s.TargetPath = "powershell.exe"
  $s.Arguments = "-NoProfile -ExecutionPolicy Bypass -File `"$LocalScript`""
  $s.WorkingDirectory = $ConfigDir
  $s.Save()
  Say "Added an 'Update Forever Codex' shortcut to your desktop." Green
}

# $hadLegacyTask: the Bear Tank Codex updater had a sign-in task, so the new one takes its place without asking again.
function Ensure-SignInTask($config, $hadLegacyTask) {
  if ($Quiet) { return }
  if (-not $hadLegacyTask -and $config.askedAboutTask) { return }
  $answer = if ($hadLegacyTask) { "y" } else { Read-Host "Update automatically every time you sign in to Windows? (Y/n)" }
  $config | Add-Member -NotePropertyName askedAboutTask -NotePropertyValue $true -Force
  Save-Config $config
  if ($answer -match "^(n|no)$") { return }
  $action = New-ScheduledTaskAction -Execute "powershell.exe" `
    -Argument "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$LocalScript`" -Quiet"
  $trigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
  Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Force | Out-Null
  Say "Done: it will update quietly every time you sign in." Green
}

# ---------- main ----------

try {
  $config = Read-Config
  $addonsPath = Resolve-AddonsPath $config
  Save-Config $config
  $installed = Get-InstalledVersion $addonsPath
  $latest = Get-LatestVersion
  $hadLegacyTask = [bool](Get-ScheduledTask -TaskName $LegacyTaskName -ErrorAction SilentlyContinue)

  if ($Force -or $installed -ne $latest) {
    Say "Installing Forever Codex $latest into $addonsPath ..." Cyan
    Install-Latest $addonsPath $latest
    Say "Forever Codex $latest installed. Type /reload in game (or restart it) to load it." Green
  } else {
    Say "Forever Codex is up to date ($installed)." Green
  }
  Remove-Legacy

  if (-not $Quiet) {
    Ensure-LocalCopy
    Ensure-Shortcut
    Ensure-SignInTask $config $hadLegacyTask
  }
} catch {
  if ($Quiet) { exit 1 }
  Write-Host "Update failed: $($_.Exception.Message)" -ForegroundColor Red
}

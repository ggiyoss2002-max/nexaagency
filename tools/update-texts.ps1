# Reads "ТЕКСТЫ САЙТА.txt" (the easy-to-edit texts file) and writes texts.js - the texts the site shows.
# Runs from update-works.bat; the local preview server also runs it on every page load.
#
# Format of the texts file:
#   [key]            address of the text on the site (do not change)
#   ru: text         Russian text
#   uz: text         Uzbek text
#   en: text         English text
#   # ...            comment
# Inside texts:  //  new line,  *text*  lime accent,  **text**  bold  (only in the big titles)
param([switch]$Quiet)

$root = Split-Path -Parent $PSScriptRoot
# "ТЕКСТЫ САЙТА.txt" written with char codes, so this script works in any encoding
$name = (-join [char[]](0x422, 0x415, 0x41A, 0x421, 0x422, 0x42B, 0x20, 0x421, 0x410, 0x419, 0x422, 0x410)) + ".txt"
$src  = Join-Path $root $name
$out  = Join-Path $root "texts.js"
if (-not (Test-Path -LiteralPath $src)) { if (-not $Quiet) { Write-Host "Texts file not found: $src" }; exit 0 }

# texts shown as HTML (titles with line breaks and accents); all others are plain text
$htmlKeys = @("hero.title", "services.title", "compare.title", "process.title", "contact.title", "works.hint")

function To-Html([string]$key, [string]$v) {
  $v = $v.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;")
  if ($key -eq "hero.title") {
    $parts = [regex]::Split($v.Trim(), '\s*//\s*') | Where-Object { $_ -ne "" }
    return ($parts | ForEach-Object {
      if ($_ -match '^\*(.+)\*$') { '<span class="line grad-text">' + $matches[1] + '</span>' }
      else { '<span class="line">' + $_ + '</span>' }
    }) -join ""
  }
  $v = [regex]::Replace($v, '\*\*(.+?)\*\*', '<b>$1</b>')
  $v = [regex]::Replace($v, '\*(.+?)\*', '<span class="grad-text">$1</span>')
  return [regex]::Replace($v, '\s*//\s*', '<br>')
}
function Js([string]$s) {
  return '"' + $s.Replace('\', '\\').Replace('"', '\"').Replace("`r", "").Replace("`n", '\n').Replace("`t", " ") + '"'
}

$data = @{ en = [ordered]@{}; ru = [ordered]@{}; uz = [ordered]@{} }
$key = $null; $problems = @()
$n = 0
foreach ($line in [IO.File]::ReadAllLines($src, [Text.Encoding]::UTF8)) {
  $n++
  $l = $line.Trim()
  if ($l -eq "" -or $l.StartsWith("#")) { continue }
  if ($l -match '^\[([\w.\-]+)\]$') { $key = $matches[1]; continue }
  if ($l -match '^(en|ru|uz)\s*:\s?(.*)$') {
    if (-not $key) { $problems += "line ${n}: text without [key] above it"; continue }
    $lang = $matches[1]; $val = $matches[2].Trim()
    if ($val -eq "") { continue }
    if ($htmlKeys -contains $key) { $val = To-Html $key $val }
    $data[$lang][$key] = $val
    continue
  }
  if ($l -match '^[=\-]+$' -or -not $key) { continue }   # header lines at the top of the file
  $problems += "line ${n}: not understood: $l"
}

$sb = New-Object Text.StringBuilder
[void]$sb.Append("/* Generated from the texts file by tools/update-texts.ps1 - edit the texts file, not this one. */`n")
[void]$sb.Append("window.I18N = {`n")
foreach ($lang in @("en", "ru", "uz")) {
  [void]$sb.Append("  ${lang}: {`n")
  foreach ($k in $data[$lang].Keys) { [void]$sb.Append("    " + (Js $k) + ": " + (Js $data[$lang][$k]) + ",`n") }
  [void]$sb.Append("  },`n")
}
[void]$sb.Append("};`n")
[IO.File]::WriteAllText($out, $sb.ToString(), (New-Object Text.UTF8Encoding $false))

if (-not $Quiet) {
  Write-Host "texts.js updated: en $($data.en.Count), ru $($data.ru.Count) texts, uz $($data.uz.Count) texts"
  foreach ($p in $problems) { Write-Host "  check $p" }
}

# Scans the Assets folder and writes works.js - the list of works the site shows.
# Run it after adding or removing files in Assets (or double-click update-works.bat).
# The local preview server also runs it automatically on every page load.
param([switch]$Quiet)

$root   = Split-Path -Parent $PSScriptRoot
$assets = Join-Path $root "Assets"
$out    = Join-Path $root "works.js"
$media  = @(".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg", ".mp4", ".webm", ".mov", ".m4v")
$pad    = [Text.RegularExpressions.MatchEvaluator] { param($m) $m.Value.PadLeft(8, "0") }

function Esc([string]$s) { return $s.Replace('\', '\\').Replace('"', '\"') }
# "creatives (2).png.webp" -> "creatives (00000002).png": web copies sort next to their original, 2 before 10
function SortKey($f) {
  $name = $f.Name
  if ($f.Directory.Name -ieq "Compressed" -and $name -match '\.\w+\.(webp|png)$') { $name = $name -replace '\.(webp|png)$', '' }
  return [regex]::Replace($name.ToLower(), '\d+', $pad)
}

# true when the site should show the light copy from Compressed instead of this file
function Has-Copy($f) {
  if ($f.Directory.Name -ieq "Compressed") { return $false }
  $c = Join-Path $f.DirectoryName "Compressed"
  if (@(".mp4", ".webm", ".mov", ".m4v") -contains $f.Extension.ToLower()) {
    return Test-Path -LiteralPath (Join-Path $c ([IO.Path]::GetFileNameWithoutExtension($f.Name) + ".mp4"))
  }
  return (Test-Path -LiteralPath (Join-Path $c ($f.Name + ".webp"))) -or (Test-Path -LiteralPath (Join-Path $c ($f.Name + ".png")))
}

$groups = @()
$total = 0
if (Test-Path $assets) {
  foreach ($dir in (Get-ChildItem -LiteralPath $assets -Directory | Sort-Object Name)) {
    # Original\ holds heavy source videos - the site uses the compressed copies instead.
    # *.poster.jpg are video covers, ~*.tmp.* are unfinished conversions.
    # A file that has a light copy in the Compressed\ folder next to it (<name>.mp4 for videos,
    # <name>.webp for big pictures, <name>.png for client logos) is replaced by that copy.
    $files = Get-ChildItem -LiteralPath $dir.FullName -File -Recurse |
      Where-Object {
        $media -contains $_.Extension.ToLower() -and
        -not $_.Name.StartsWith(".") -and -not $_.Name.StartsWith("~") -and
        -not $_.Name.ToLower().EndsWith(".poster.jpg") -and
        -not $_.Name.ToLower().EndsWith(".m.mp4") -and
        -not ($_.FullName.Substring($dir.FullName.Length) -match '(?i)[\\/]original[\\/]') -and
        -not (Has-Copy $_)
      } |
      Sort-Object { SortKey $_ }
    $items = @()
    foreach ($f in $files) {
      $rel = $f.FullName.Substring($root.Length).TrimStart('\').Replace('\', '/')
      $items += '"' + (Esc $rel) + '"'
    }
    $total += $items.Count
    $groups += '  { "folder": "' + (Esc $dir.Name) + '", "files": [' + ($items -join ', ') + '] }'
  }
}

$js = "/* Generated automatically by tools/update-works.ps1 - do not edit by hand. */`n" +
      "window.WORKS = [`n" + ($groups -join ",`n") + "`n];`n"
[IO.File]::WriteAllText($out, $js, (New-Object Text.UTF8Encoding $false))
if (-not $Quiet) { Write-Host "works.js updated: $($groups.Count) folders, $total files" }

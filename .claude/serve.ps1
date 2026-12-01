# Minimal static file server for local preview (no Node/Python needed).
# Serves several requests at once, so long video downloads don't block images.
param([int]$Port = 5500)
$root = Split-Path -Parent $PSScriptRoot
$generator = Join-Path $root "tools\update-works.ps1"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving $root on http://localhost:$Port/"

$handler = {
  param($ctx, $root, $generator)
  $types = @{
    ".html"="text/html; charset=utf-8"; ".css"="text/css; charset=utf-8"; ".js"="application/javascript; charset=utf-8";
    ".svg"="image/svg+xml"; ".png"="image/png"; ".jpg"="image/jpeg"; ".jpeg"="image/jpeg"; ".webp"="image/webp";
    ".gif"="image/gif"; ".mp4"="video/mp4"; ".m4v"="video/mp4"; ".webm"="video/webm"; ".mov"="video/quicktime";
    ".avif"="image/avif"; ".ico"="image/x-icon"; ".json"="application/json"; ".pdf"="application/pdf"
  }
  $res = $ctx.Response
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrEmpty($path)) { $path = "index.html" }
    # keep the works list fresh while previewing
    if ($path -eq "works.js" -and (Test-Path -LiteralPath $generator)) { & $generator -Quiet }
    if ($path -eq "texts.js") { $tg = Join-Path $root "tools\update-texts.ps1"; if (Test-Path -LiteralPath $tg) { & $tg -Quiet } }

    $full = [IO.Path]::GetFullPath((Join-Path $root $path))
    if ($full.StartsWith($root) -and (Test-Path -LiteralPath $full -PathType Leaf)) {
      $ext = [IO.Path]::GetExtension($full).ToLower()
      $res.ContentType = if ($types[$ext]) { $types[$ext] } else { "application/octet-stream" }
      $res.AddHeader("Cache-Control", "no-cache")
      $res.AddHeader("Accept-Ranges", "bytes")
      $fs = [IO.File]::Open($full, 'Open', 'Read', 'ReadWrite')
      try {
        $len = $fs.Length; $start = 0; $end = $len - 1
        $range = $ctx.Request.Headers["Range"]
        if ($range -and $range -match 'bytes=(\d*)-(\d*)') {
          if ($matches[1]) { $start = [int64]$matches[1] }
          if ($matches[2]) { $end = [Math]::Min([int64]$matches[2], $len - 1) }
          $res.StatusCode = 206
          $res.AddHeader("Content-Range", "bytes $start-$end/$len")
        }
        $count = $end - $start + 1
        $res.ContentLength64 = $count
        $fs.Seek($start, 'Begin') | Out-Null
        $buf = New-Object byte[] 262144
        while ($count -gt 0) {
          $n = $fs.Read($buf, 0, [Math]::Min($buf.Length, $count))
          if ($n -le 0) { break }
          $res.OutputStream.Write($buf, 0, $n)
          $count -= $n
        }
      } finally { $fs.Close() }
    } else {
      $res.StatusCode = 404
    }
  } catch {
    # client closed the connection mid-transfer (normal for video) - ignore
  } finally {
    try { $res.Close() } catch {}
  }
}

$pool = [RunspaceFactory]::CreateRunspacePool(1, 12)
$pool.Open()
$jobs = New-Object System.Collections.ArrayList
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $ps = [PowerShell]::Create().AddScript($handler).AddArgument($ctx).AddArgument($root).AddArgument($generator)
  $ps.RunspacePool = $pool
  [void]$jobs.Add(@{ ps = $ps; h = $ps.BeginInvoke() })
  # tidy up finished requests
  foreach ($j in @($jobs)) { if ($j.h.IsCompleted) { try { $j.ps.EndInvoke($j.h) } catch {}; $j.ps.Dispose(); $jobs.Remove($j) } }
}

# Makes light web copies of heavy media for the site (needs ffmpeg) and keeps them in sync.
#  - Videos: drop them anywhere in Assets (into a category folder, its Original\ subfolder, or a
#    subfolder like "Главный экран\Ролик"). The script writes <that folder>\Compressed\<name>.mp4
#    (720p H.264, no sound), <name>.m.mp4 (480p, for phones)
#    and <name>.poster.jpg. For Original\ the copy goes next to it, into
#    <category>\Compressed\. The site shows only the light copy.
#  - Big pictures (over 700 KB or wider/taller than 2000 px) get Compressed\<file name>.webp.
#  - Client logos become white logos without background: Клиенты\Compressed\<file name>.png.
#  - A file was replaced  -> its copy is made again.  A file was deleted -> its copy is deleted too.
# Originals are never changed.
param([switch]$Force)

$root   = Split-Path -Parent $PSScriptRoot
$assets = Join-Path $root "Assets"
$ffmpeg = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
if (-not $ffmpeg) { Write-Host "ffmpeg not found - media was not compressed."; exit 0 }
$videoExt = @(".mp4", ".mov", ".m4v", ".webm", ".mkv", ".avi")
$imageExt = @(".png", ".jpg", ".jpeg", ".webp")

function Is-Fresh($src, $out) {
  if ($Force -or -not (Test-Path -LiteralPath $out)) { return $false }
  return (Get-Item -LiteralPath $out).LastWriteTime -ge $src.LastWriteTime
}
function Is-Source($f) {   # a user's file, not one of our copies or a temp file
  return -not $f.Name.StartsWith(".") -and -not $f.Name.StartsWith("~") -and $f.Directory.Name -ine "Compressed"
}
# where the light copy of a file goes
function Out-Dir($f) {
  if ($f.Directory.Name -ieq "Original") { return Join-Path $f.Directory.Parent.FullName "Compressed" }
  return Join-Path $f.DirectoryName "Compressed"
}

# "Главный экран" (written with char codes, so the script works in any encoding).
# Its video is not compressed: it is cut into frames for the mouse-driven animation (see below).
$heroName = -join [char[]](0x413, 0x43B, 0x430, 0x432, 0x43D, 0x44B, 0x439, 0x20, 0x44D, 0x43A, 0x440, 0x430, 0x43D)
$heroDir  = Join-Path $assets $heroName

# ---------- videos ----------
$sources = @(Get-ChildItem -LiteralPath $assets -File -Recurse |
  Where-Object { $videoExt -contains $_.Extension.ToLower() -and (Is-Source $_) -and -not $_.FullName.StartsWith($heroDir + "\") })

$i = 0
foreach ($src in $sources) {
  $i++
  $catDir = Out-Dir $src
  New-Item -ItemType Directory -Force -Path $catDir | Out-Null
  $base   = [IO.Path]::GetFileNameWithoutExtension($src.Name)
  $out    = Join-Path $catDir ($base + ".mp4")
  $poster = Join-Path $catDir ($base + ".poster.jpg")
  $mobile = Join-Path $catDir ($base + ".m.mp4")   # lighter copy for phones
  if ((Is-Fresh $src $out) -and (Test-Path -LiteralPath $mobile)) { continue }

  Write-Host "[video $i/$($sources.Count)] $($src.Name)"
  # On the site videos always play muted, so the copies have no sound track (lighter files).
  $tmp  = Join-Path $catDir ("~" + $base + ".tmp.mp4")
  $tmpM = Join-Path $catDir ("~" + $base + ".m.tmp.mp4")
  & $ffmpeg -hide_banner -loglevel error -y -i $src.FullName `
    -vf "scale='if(gt(iw,ih),min(1280,iw),min(720,iw))':-2,fps=30" `
    -c:v libx264 -preset slow -crf 28 -profile:v high -pix_fmt yuv420p `
    -an -movflags +faststart $tmp
  $ok = $LASTEXITCODE -eq 0
  if ($ok) {
    & $ffmpeg -hide_banner -loglevel error -y -i $src.FullName `
      -vf "scale='if(gt(iw,ih),min(854,iw),min(480,iw))':-2,fps=30" `
      -c:v libx264 -preset slow -crf 29 -profile:v high -pix_fmt yuv420p `
      -an -movflags +faststart $tmpM
    $ok = $LASTEXITCODE -eq 0
  }
  if ($ok) {
    Move-Item -LiteralPath $tmp -Destination $out -Force
    Move-Item -LiteralPath $tmpM -Destination $mobile -Force
    & $ffmpeg -hide_banner -loglevel error -y -ss 1 -i $out -frames:v 1 -vf "scale=540:-2" -q:v 4 $poster
  } else {
    Remove-Item -LiteralPath $tmpM -ErrorAction SilentlyContinue
    Remove-Item -LiteralPath $tmp -ErrorAction SilentlyContinue
    Write-Host "  failed: $($src.Name)"
  }
}

# ---------- client logos -> white silhouettes on a transparent background ----------
# "Клиенты" written with char codes, so the script works whatever encoding PowerShell reads it in
$clientsName = -join [char[]](0x41A, 0x43B, 0x438, 0x435, 0x43D, 0x442, 0x44B)
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Collections.Generic; using System.Drawing; using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class LogoBaker {
  // Removes the background (white, black, coloured or transparent), paints the mark white
  // and trims empty margins. Result: a PNG that is the logo shape only.
  public static void Bake(string src, string dst) {
    using (var raw = new Bitmap(src)) {
      double k = Math.Min(1.0, 800.0 / Math.Max(raw.Width, raw.Height));
      int W = Math.Max(1, (int)Math.Round(raw.Width * k)), H = Math.Max(1, (int)Math.Round(raw.Height * k));
      using (var bmp = new Bitmap(W, H, PixelFormat.Format32bppArgb)) {
        using (var g = Graphics.FromImage(bmp)) {
          g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.HighQualityBicubic;
          g.DrawImage(raw, new Rectangle(0, 0, W, H));
        }
        var data = bmp.LockBits(new Rectangle(0, 0, W, H), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
        int stride = data.Stride; var px = new byte[stride * H];
        Marshal.Copy(data.Scan0, px, 0, px.Length);
        Func<int, double> lum = i => 0.0722 * px[i] + 0.7152 * px[i + 1] + 0.2126 * px[i + 2];   // BGRA

        // background = what is on the edges of the picture
        var edge = new List<int>();
        for (int x = 0; x < W; x++) { edge.Add(x * 4); edge.Add((H - 1) * stride + x * 4); }
        for (int y = 0; y < H; y++) { edge.Add(y * stride); edge.Add(y * stride + (W - 1) * 4); }
        int clear = 0; var solid = new List<double>();
        foreach (int i in edge) { if (px[i + 3] < 16) clear++; else solid.Add(lum(i)); }
        bool transparentBg = clear > edge.Count * 0.3;
        solid.Sort(); double bg = solid.Count > 0 ? solid[solid.Count / 2] : 255;

        int x0 = W, y0 = H, x1 = -1, y1 = -1;
        for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
          int i = y * stride + x * 4;
          double a = px[i + 3] / 255.0;
          // on a solid background the mark is everything clearly different from it
          if (!transparentBg) a *= Math.Min(1, Math.Max(0, (Math.Abs(lum(i) - bg) - 40) / 30.0));
          px[i] = px[i + 1] = px[i + 2] = 255; px[i + 3] = (byte)Math.Round(a * 255);
          if (a > 0.1) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        }
        Marshal.Copy(px, 0, data.Scan0, px.Length);
        bmp.UnlockBits(data);
        if (x1 < 0) throw new Exception("logo is empty");

        int pad = 2; var crop = new Rectangle(x0, y0, x1 - x0 + 1, y1 - y0 + 1);
        using (var res = new Bitmap(crop.Width + pad * 2, crop.Height + pad * 2, PixelFormat.Format32bppArgb)) {
          using (var g = Graphics.FromImage(res)) {
            g.Clear(Color.Transparent);
            g.DrawImage(bmp, new Rectangle(pad, pad, crop.Width, crop.Height), crop, GraphicsUnit.Pixel);
          }
          res.Save(dst, ImageFormat.Png);
        }
      }
    }
  }
}
"@
$clientsDir = Join-Path $assets $clientsName
if (Test-Path -LiteralPath $clientsDir) {
  $logoOut = Join-Path $clientsDir "Compressed"
  New-Item -ItemType Directory -Force -Path $logoOut | Out-Null
  Get-ChildItem -LiteralPath $clientsDir -File |
    Where-Object { @(".png", ".jpg", ".jpeg", ".bmp", ".gif") -contains $_.Extension.ToLower() -and -not $_.Name.StartsWith(".") -and -not $_.Name.StartsWith("~") } |
    ForEach-Object {
      $out = Join-Path $logoOut ($_.Name + ".png")
      if (Is-Fresh $_ $out) { return }
      Write-Host "[logo] $($_.Name)"
      try { [LogoBaker]::Bake($_.FullName, $out) } catch { Write-Host "  failed: $($_.Exception.Message)" }
    }
}

# ---------- first screen: video -> frames for the mouse-driven animation ----------
# The first video in "Главный экран" is cut into frames (every 2nd frame; the site blends between them):
#   Frames\f001.webp ...    full video resolution, high quality - for computers and large screens
#   Frames\m\f001.webp ...  1440 px wide, lighter - for phones and tablets held upright
# The site shows frame N depending on where the mouse is. New or replaced video -> frames are made again.
$HERO_FRAMES_VERSION = "v3-full-q88-m1440"   # change to force re-cutting after changing the settings below
if (Test-Path -LiteralPath $heroDir) {
  $heroVideo = Get-ChildItem -LiteralPath $heroDir -File |
    Where-Object { $videoExt -contains $_.Extension.ToLower() -and (Is-Source $_) } |
    Sort-Object Name | Select-Object -First 1
  $framesDir = Join-Path $heroDir "Frames"
  $stamp     = Join-Path $framesDir ".source"          # remembers which video the frames came from
  if ($heroVideo) {
    $sig = "$HERO_FRAMES_VERSION|$($heroVideo.Name)|$($heroVideo.Length)|$($heroVideo.LastWriteTimeUtc.Ticks)"
    $old = if (Test-Path -LiteralPath $stamp) { (Get-Content -LiteralPath $stamp -Raw).Trim() } else { "" }
    if ($Force -or $old -ne $sig) {
      Write-Host "[hero frames] $($heroVideo.Name)"
      $mobileDir = Join-Path $framesDir "m"
      New-Item -ItemType Directory -Force -Path $framesDir, $mobileDir | Out-Null
      Get-ChildItem -LiteralPath $framesDir -File -Filter "f*.webp" | Remove-Item
      Get-ChildItem -LiteralPath $mobileDir -File -Filter "f*.webp" | Remove-Item
      $pick = "select='not(mod(n\,2))'"                      # every 2nd frame
      & $ffmpeg -hide_banner -loglevel error -y -i $heroVideo.FullName `
        -vf "$pick,scale='min(2560,iw)':-2:flags=lanczos" -fps_mode vfr `
        -c:v libwebp -quality 88 -compression_level 6 (Join-Path $framesDir "f%03d.webp")
      $ok = $LASTEXITCODE -eq 0
      & $ffmpeg -hide_banner -loglevel error -y -i $heroVideo.FullName `
        -vf "$pick,scale='min(1440,iw)':-2:flags=lanczos" -fps_mode vfr `
        -c:v libwebp -quality 82 -compression_level 6 (Join-Path $mobileDir "f%03d.webp")
      if ($ok -and $LASTEXITCODE -eq 0) { Set-Content -LiteralPath $stamp -Value $sig -NoNewline }
      else { Write-Host "  failed: $($heroVideo.Name)" }
    }
  } elseif (Test-Path -LiteralPath $framesDir) {
    Remove-Item -LiteralPath $framesDir -Recurse -Force        # video removed -> frames removed too
    Write-Host "[hero frames] removed"
  }
}

# ---------- big pictures ----------
$pics = Get-ChildItem -LiteralPath $assets -File -Recurse |
  Where-Object { $imageExt -contains $_.Extension.ToLower() -and (Is-Source $_) -and
                 $_.DirectoryName -ne (Join-Path $assets $clientsName) -and -not $_.Name.ToLower().EndsWith(".poster.jpg") -and
                 -not $_.FullName.StartsWith($heroDir + "\") }   # first-screen frames are already prepared
foreach ($p in $pics) {
  $out = Join-Path (Out-Dir $p) ($p.Name + ".webp")
  if (Is-Fresh $p $out) { continue }
  $dims = (& ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 $p.FullName) -split ","
  $big = $p.Length -gt 700KB -or [int]$dims[0] -gt 2000 -or [int]$dims[1] -gt 2000
  if (-not $big) { continue }
  New-Item -ItemType Directory -Force -Path (Split-Path $out) | Out-Null
  Write-Host "[picture] $($p.FullName.Substring($assets.Length + 1))"
  & $ffmpeg -hide_banner -loglevel error -y -i $p.FullName `
    -vf "scale='if(gt(iw,ih),min(1600,iw),-2)':'if(gt(iw,ih),-2,min(1600,ih))'" `
    -c:v libwebp -quality 82 -compression_level 5 $out
  if ($LASTEXITCODE -ne 0) { Remove-Item -LiteralPath $out -ErrorAction SilentlyContinue; Write-Host "  failed: $($p.Name)" }
}

# ---------- remove copies whose original was deleted ----------
foreach ($cdir in (Get-ChildItem -LiteralPath $assets -Directory -Recurse | Where-Object { $_.Name -ieq "Compressed" })) {
  $parent = $cdir.Parent.FullName
  $orig   = Join-Path $parent "Original"
  # base names of videos the copies can come from
  $videoBases = @(@($parent, $orig) | Where-Object { Test-Path -LiteralPath $_ } |
    ForEach-Object { Get-ChildItem -LiteralPath $_ -File } |
    Where-Object { $videoExt -contains $_.Extension.ToLower() } |
    ForEach-Object { [IO.Path]::GetFileNameWithoutExtension($_.Name).ToLower() })
  foreach ($c in (Get-ChildItem -LiteralPath $cdir.FullName -File)) {
    $n = $c.Name; $gone = $false
    if ($n -match '(?i)^(.+)\.poster\.jpg$')        { $gone = $videoBases -notcontains $matches[1].ToLower() }
    elseif ($n -match '(?i)^(.+)\.m\.mp4$')         { $gone = $videoBases -notcontains $matches[1].ToLower() }
    elseif ($n -match '(?i)^(.+)\.mp4$')            { $gone = $videoBases -notcontains $matches[1].ToLower() }
    elseif ($n -match '(?i)^(.+\.\w+)\.(webp|png)$') { $gone = -not (Test-Path -LiteralPath (Join-Path $parent $matches[1])) }
    if ($gone) { Write-Host "[removed copy] $($c.FullName.Substring($assets.Length + 1))"; Remove-Item -LiteralPath $c.FullName }
  }
}
Write-Host "Media done."

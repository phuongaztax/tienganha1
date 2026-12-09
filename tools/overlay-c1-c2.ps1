# Composite exact C1/C2 story captions over generated illustration-only PNGs.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot

function Add-RoundedRect($graphics, $brush, [float]$x, [float]$y, [float]$w, [float]$h, [float]$radius) {
  $p = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $d = $radius * 2
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  $graphics.FillPath($brush, $p)
  $p.Dispose()
}

$jobs = @()
foreach ($level in @('c1', 'c2')) {
  foreach ($file in Get-ChildItem (Join-Path $root "de-bai-tranh/$level") -Filter '*.md') {
    $id = $file.BaseName
    $lines = Get-Content -LiteralPath $file.FullName -Encoding utf8
    for ($i = 0; $i -lt $lines.Count; $i++) {
      if ($lines[$i] -match '^### Trang (\d+)/(\d+)') {
        $page = [int]$Matches[1]; $total = [int]$Matches[2]
        if ($lines[$i + 1] -match '\*\*(.+)\*\*') {
          $jobs += [pscustomobject]@{ Level=$level; Id=$id; Page=$page; Total=$total; Text=$Matches[1] }
        }
      }
    }
  }
}

foreach ($job in $jobs) {
  $num = $job.Page.ToString('00')
  $src = Join-Path $root "tmp/c1-c2-raw/$($job.Id)/$num.png"
  $dstDir = Join-Path $root "truyen-ngan-$($job.Level)/$($job.Id)"
  $dst = Join-Path $dstDir "$num.png"
  if (!(Test-Path -LiteralPath $src)) { throw "Missing raw artwork: $src" }
  New-Item -ItemType Directory -Force -Path $dstDir | Out-Null
  $source = [System.Drawing.Image]::FromFile($src)
  $bitmap = [System.Drawing.Bitmap]::new(1080, 1920)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  try {
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.DrawImage($source, 0, 0, 1080, 1920)

    $captionBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(248, 255, 250, 235))
    Add-RoundedRect $graphics $captionBrush 54 1570 972 300 30
    $format = [System.Drawing.StringFormat]::new()
    $format.Alignment = [System.Drawing.StringAlignment]::Center
    $format.LineAlignment = [System.Drawing.StringAlignment]::Center
    $textBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 38, 50, 56))
    $rect = [System.Drawing.RectangleF]::new(90, 1585, 900, 270)
    $fontSize = 40
    do {
      $font = [System.Drawing.Font]::new('Arial', $fontSize, [System.Drawing.FontStyle]::Bold)
      $measured = $graphics.MeasureString($job.Text, $font, $rect.Size, $format)
      if ($measured.Height -le 242 -or $fontSize -le 30) { break }
      $font.Dispose(); $fontSize -= 2
    } while ($true)
    $graphics.DrawString($job.Text, $font, $textBrush, $rect, $format)

    $badgeBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(230, 35, 45, 55))
    Add-RoundedRect $graphics $badgeBrush 46 46 142 64 22
    $badgeFont = [System.Drawing.Font]::new('Arial', 30, [System.Drawing.FontStyle]::Bold)
    $badgeFormat = [System.Drawing.StringFormat]::new()
    $badgeFormat.Alignment = [System.Drawing.StringAlignment]::Center
    $badgeFormat.LineAlignment = [System.Drawing.StringAlignment]::Center
    $graphics.DrawString("$($job.Page)/$($job.Total)", $badgeFont, [System.Drawing.Brushes]::White, [System.Drawing.RectangleF]::new(46, 46, 142, 64), $badgeFormat)
    $bitmap.Save($dst, [System.Drawing.Imaging.ImageFormat]::Png)
    $font.Dispose(); $badgeFont.Dispose(); $format.Dispose(); $badgeFormat.Dispose()
    $captionBrush.Dispose(); $textBrush.Dispose(); $badgeBrush.Dispose()
  } finally {
    $graphics.Dispose(); $bitmap.Dispose(); $source.Dispose()
  }
  Write-Output "$($job.Id) $($job.Page)/$($job.Total): captioned"
}

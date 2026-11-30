param(
  [string]$OutputDirectory = "release/itch",
  [string]$CaptureDirectory = "screenshots/pt"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$version = (Get-Content -LiteralPath (Join-Path $root "VERSION") -Raw).Trim()
$output = Join-Path $root $OutputDirectory
$media = Join-Path $output ("v{0}-page-assets" -f $version)
$source = Join-Path $root "assets/lobby-general.jpg"
$cover = Join-Path $output ("CatoonsTD_v{0}-cover-630x500.jpg" -f $version)
$shots = @(Get-ChildItem -LiteralPath (Join-Path $root $CaptureDirectory) -Filter "*.jpg" -File)
if ($shots.Count -eq 0) { throw "Nenhuma captura .jpg encontrada em $CaptureDirectory." }

Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $media | Out-Null

$image = [System.Drawing.Image]::FromFile($source)
$bitmap = New-Object System.Drawing.Bitmap 630, 500
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
try {
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

  $scale = [Math]::Max(630 / $image.Width, 500 / $image.Height)
  $drawWidth = [int]($image.Width * $scale)
  $drawHeight = [int]($image.Height * $scale)
  $drawX = 630 - $drawWidth
  $drawY = [int]((500 - $drawHeight) / 2)
  $graphics.DrawImage($image, $drawX, $drawY, $drawWidth, $drawHeight)

  $overlay = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    [System.Drawing.Rectangle]::new(0, 0, 630, 205),
    [System.Drawing.Color]::FromArgb(241, 7, 16, 38),
    [System.Drawing.Color]::FromArgb(0, 7, 16, 38),
    [System.Drawing.Drawing2D.LinearGradientMode]::Vertical
  )
  $graphics.FillRectangle($overlay, 0, 0, 630, 205)
  $overlay.Dispose()

  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $titleFont = [System.Drawing.Font]::new("Segoe UI", 55, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $subtitleFont = [System.Drawing.Font]::new("Segoe UI", 19, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $salmon = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 204, 146))
  $graphics.DrawString("CATOONS TD", $titleFont, [System.Drawing.Brushes]::White, 29, 30)
  $graphics.DrawString("TOWER DEFENSE DE GATINHOS", $subtitleFont, $salmon, 34, 100)
  $titleFont.Dispose()
  $subtitleFont.Dispose()
  $salmon.Dispose()

  $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq "image/jpeg"
  $parameters = New-Object System.Drawing.Imaging.EncoderParameters 1
  $parameters.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 92L
  $bitmap.Save($cover, $encoder, $parameters)
  $parameters.Dispose()
}
finally {
  $graphics.Dispose()
  $bitmap.Dispose()
  $image.Dispose()
}

foreach ($shot in $shots) {
  Copy-Item -LiteralPath $shot.FullName -Destination (Join-Path $media $shot.Name) -Force
}
Copy-Item -LiteralPath (Join-Path $root "docs/ITCH_IO_RELEASE.md") -Destination (Join-Path $media "TEXTO_DA_PAGINA.md") -Force

$kit = Join-Path $output ("CatoonsTD_v{0}_ITCH_PAGE_KIT.zip" -f $version)
$kitFiles = @($cover, (Join-Path $media "TEXTO_DA_PAGINA.md"))
$kitFiles += $shots | ForEach-Object { Join-Path $media $_.Name }
Compress-Archive -LiteralPath $kitFiles -DestinationPath $kit -CompressionLevel Optimal -Force

Write-Host "Capa, capturas e kit da página do itch.io criados em: $output"

# Starts NatureGuard for a demo: the API, the site (production build), and a public link.
# Run from the project folder:   powershell -ExecutionPolicy Bypass -File .\start-demo.ps1
# Keep this window open during the demo. Press Ctrl+C to stop everything.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$cloudflared = @("C:\Program Files (x86)\cloudflared\cloudflared.exe", "C:\Program Files\cloudflared\cloudflared.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $cloudflared) { throw "cloudflared is not installed. Run: winget install --id Cloudflare.cloudflared -e" }

# Build once if a production build is missing.
if (-not (Test-Path "backend\dist\server.js")) { npm --prefix backend run build }
if (-not (Test-Path ".next\BUILD_ID")) {
  $env:NODE_OPTIONS = "--max-old-space-size=4096"
  npx next build
}

Write-Host "Starting API on :4000 and site on :3000..." -ForegroundColor Green
$api = Start-Process npm -ArgumentList "--prefix", "backend", "start" -PassThru -WindowStyle Minimized
$web = Start-Process npm -ArgumentList "run", "start" -PassThru -WindowStyle Minimized

try {
  Start-Sleep -Seconds 6
  Write-Host "Opening the public link (look for the https://...trycloudflare.com line below)" -ForegroundColor Green
  & $cloudflared tunnel --no-autoupdate --url http://localhost:3000
}
finally {
  foreach ($p in $api, $web) { if ($p -and -not $p.HasExited) { taskkill /PID $p.Id /T /F | Out-Null } }
}

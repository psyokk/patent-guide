# Starts the dev server (if not already running) and opens the site in the browser.
# Used by the desktop shortcut. Close the server window to stop the site.
Set-Location $PSScriptRoot
$url = 'http://localhost:3000'

function Test-Site {
  try { Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 2 | Out-Null; return $true }
  catch { return $false }
}

if (-not (Test-Site)) {
  Start-Process cmd.exe -ArgumentList '/k', 'title Patent Guide dev server && npm run dev' -WorkingDirectory $PSScriptRoot
  for ($i = 0; $i -lt 60 -and -not (Test-Site); $i++) { Start-Sleep -Seconds 1 }
}

Start-Process $url

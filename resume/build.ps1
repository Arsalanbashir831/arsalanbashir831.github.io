# Renders resume/resume.html to assets/Arsalan-Bashir-Resume.pdf with headless Edge (or Chrome).
$root = Split-Path $PSScriptRoot -Parent
$src  = Join-Path $PSScriptRoot 'resume.html'
$out  = Join-Path $root 'assets\Arsalan-Bashir-Resume.pdf'
$browser = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw 'Edge or Chrome is required.' }
$profileDir = Join-Path $env:TEMP 'resume-pdf-profile'
if (Test-Path $out) { Remove-Item $out }
$args = @('--headless=new', '--disable-gpu', '--no-pdf-header-footer', "--user-data-dir=`"$profileDir`"",
          "--print-to-pdf=`"$out`"", ("file:///" + ($src -replace '\\','/')))
Start-Process -FilePath $browser -ArgumentList $args -Wait -WindowStyle Hidden
for ($i = 0; $i -lt 20 -and -not (Test-Path $out); $i++) { Start-Sleep -Milliseconds 500 }
if (Test-Path $out) { "Wrote $out ({0} KB)" -f [int]((Get-Item $out).Length / 1KB) } else { throw 'PDF was not written.' }

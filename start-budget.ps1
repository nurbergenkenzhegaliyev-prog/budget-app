param(
  [string]$NodeHome = "D:\Tools\node"
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$npmCmd = Join-Path $NodeHome "npm.cmd"
$nodeExe = Join-Path $NodeHome "node.exe"
$backendPath = Join-Path $root "backend"
$frontendPath = Join-Path $root "frontend"

if (-not (Test-Path $nodeExe)) {
  Write-Error "node.exe not found in $NodeHome"
  exit 1
}

if (-not (Test-Path $npmCmd)) {
  Write-Error "npm.cmd not found in $NodeHome"
  exit 1
}

$backendCommand = "$env:Path = '$NodeHome;' + $env:Path; Set-Location '$backendPath'; & '$npmCmd' run dev"
$frontendCommand = "$env:Path = '$NodeHome;' + $env:Path; Set-Location '$frontendPath'; & '$npmCmd' run dev"

Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCommand | Out-Null
Start-Sleep -Seconds 2
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCommand | Out-Null

Write-Host "Budget app launch started."
Write-Host "Backend expected: http://localhost:5000"
Write-Host "Frontend expected: http://localhost:5173 or http://localhost:5174"

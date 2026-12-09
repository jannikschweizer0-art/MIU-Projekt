# Laedt PocketBase fuer Windows herunter.
# Ausfuehren im Ordner backend:  powershell -ExecutionPolicy Bypass -File setup.ps1
$ErrorActionPreference = "Stop"
$version = "0.40.6"
$arch = if ($env:PROCESSOR_ARCHITECTURE -eq "ARM64") { "arm64" } else { "amd64" }
$zip = "pocketbase_${version}_windows_${arch}.zip"
$url = "https://github.com/pocketbase/pocketbase/releases/download/v${version}/${zip}"

Set-Location $PSScriptRoot
Write-Host "Lade $url ..."
Invoke-WebRequest -Uri $url -OutFile $zip
$tmp = Join-Path $env:TEMP "pocketbase_download"
Expand-Archive -Path $zip -DestinationPath $tmp -Force
Move-Item -Path (Join-Path $tmp "pocketbase.exe") -Destination . -Force
Remove-Item $zip
Remove-Item $tmp -Recurse -Force
Write-Host "Fertig. Starten mit:  .\pocketbase.exe serve"

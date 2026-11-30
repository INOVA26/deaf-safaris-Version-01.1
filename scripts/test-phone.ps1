# test-phone.ps1 - Open Deaf Safaris on your Android phone and save a screenshot
#
# Usage (from the project folder):
#   .\scripts\test-phone.ps1          -> opens your local dev site (npm run dev must be running)
#   .\scripts\test-phone.ps1 -Live    -> opens the live site https://deafsafaris.com

param(
    [switch]$Live
)

$ErrorActionPreference = "Continue"
Set-Location -Path (Split-Path -Parent $PSScriptRoot)

function Say($text, $color = "Cyan") { Write-Host $text -ForegroundColor $color }

# 1. Check adb is installed
if (-not (Get-Command adb -ErrorAction SilentlyContinue)) {
    Say "adb is not installed or not in PATH. Install Android platform-tools first." "Red"
    exit 1
}

# 2. Start adb and wait for the phone (max 60 seconds)
adb start-server | Out-Null
Say "Waiting for phone... (plug in USB, unlock it, tap ALLOW if asked)" "Yellow"
$found = $false
for ($i = 0; $i -lt 60; $i++) {
    $state = (adb get-state 2>$null)
    if ($state -eq "device") { $found = $true; break }
    Start-Sleep -Seconds 1
}
if (-not $found) {
    Say "No phone found after 60 seconds." "Red"
    Say "Check: USB cable supports data, USB mode = File Transfer, USB debugging = ON." "Red"
    exit 1
}
$serial = (adb get-serialno)
Say "Phone connected: $serial" "Green"

# 3. Choose which site to open
if ($Live) {
    $url = "https://deafsafaris.com"
} else {
    $url = "http://localhost:5173"
    try {
        Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 3 | Out-Null
    } catch {
        Say "Your dev server is not running on port 5173." "Red"
        Say "Run 'npm run dev' in Antigravity first, or use: .\test-phone.ps1 -Live" "Red"
        exit 1
    }
    adb reverse tcp:5173 tcp:5173 | Out-Null
}

# 4. Open the site on the phone
Say "Opening $url on the phone..."
adb shell am start -a android.intent.action.VIEW -d $url | Out-Null
Start-Sleep -Seconds 6

# 5. Take a screenshot and copy it to the computer
$folder = Join-Path $PSScriptRoot "screenshots"
if (-not (Test-Path $folder)) { New-Item -ItemType Directory -Path $folder | Out-Null }
$name = "phone-" + (Get-Date -Format "yyyyMMdd-HHmmss") + ".png"
$localPath = Join-Path $folder $name

adb shell screencap -p /sdcard/deafsafaris-shot.png
adb pull /sdcard/deafsafaris-shot.png "$localPath" | Out-Null
adb shell rm /sdcard/deafsafaris-shot.png

if (Test-Path $localPath) {
    Say "Screenshot saved: screenshots\$name" "Green"
    Start-Process $localPath
} else {
    Say "Screenshot failed. Try running the script again." "Red"
}

# 6. Keep screenshots out of GitHub
$gitignore = Join-Path $PSScriptRoot ".gitignore"
if (Test-Path $gitignore) {
    if (-not (Select-String -Path $gitignore -Pattern "^screenshots/?$" -Quiet)) {
        Add-Content -Path $gitignore -Value "`nscreenshots/"
        Say "Added screenshots/ to .gitignore" "DarkGray"
    }
}

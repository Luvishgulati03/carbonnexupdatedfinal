$ProjectDir = "c:\Users\Luvish\OneDrive\Desktop\carbonnex-website"
$CarbonnexDir = "$ProjectDir\carbonnex-website"
$LogFile = "$ProjectDir\all_serveo_links.log"

# Clear old log
"Starting Servers and Serveo... $(Get-Date) `r`n----------------------------------------" | Out-File -FilePath $LogFile -Encoding utf8

# 1. Start/Ensure Database Service is Running
Write-Host "Ensuring MySQL Database is running..."
try {
    Start-Service -Name "MySQL84" -ErrorAction SilentlyContinue
    Write-Host "Database started successfully."
}
catch {
    Write-Host "MySQL service check complete."
}

# 2. Start Carbonnex Backend Server
Write-Host "Starting Carbonnex Backend (Port 5000)..."
Start-Process "cmd.exe" -ArgumentList "/k cd /d `"$CarbonnexDir\website-backend`" && npm start" -WindowStyle Minimized

# 3. Start Carbonnex Frontend Server
Write-Host "Starting Carbonnex Frontend (Port 5179)..."
Start-Process "cmd.exe" -ArgumentList "/k cd /d `"$CarbonnexDir\frontend`" && npm run dev -- --host --port 5179" -WindowStyle Minimized

# Wait for local servers
Start-Sleep -Seconds 5

# 4. Start Serveo Tunnels
Write-Host "Starting Serveo Tunnels..."
Start-Process "cmd.exe" -ArgumentList "/c `"ssh -T -o StrictHostKeyChecking=no -o ServerAliveInterval=60 -R 80:localhost:5000 serveo.net > `"$ProjectDir\backend_serveo.log`" 2>&1`"" -WindowStyle Minimized

Start-Process "cmd.exe" -ArgumentList "/c `"ssh -T -o StrictHostKeyChecking=no -o ServerAliveInterval=60 -R 80:localhost:5179 serveo.net > `"$ProjectDir\frontend_carbonnex_serveo.log`" 2>&1`"" -WindowStyle Minimized

Write-Host "Waiting for SSH tunnels to establish..."
Start-Sleep -Seconds 12

# Extract Links
"`r`n=== YOUR LIVE LINKS ===" | Add-Content -Path $LogFile

"`r`n[CARBONNEX BACKEND (API)]:" | Add-Content -Path $LogFile
if (Test-Path "$ProjectDir\backend_serveo.log") {
    Select-String -Path "$ProjectDir\backend_serveo.log" -Pattern "Forwarding HTTP traffic from" | ForEach-Object { $_.Line } | Add-Content -Path $LogFile
}
else {
    "Backend Serveo establishing, check log file later." | Add-Content -Path $LogFile
}

"`r`n[CARBONNEX FRONTEND]:" | Add-Content -Path $LogFile
if (Test-Path "$ProjectDir\frontend_carbonnex_serveo.log") {
    Select-String -Path "$ProjectDir\frontend_carbonnex_serveo.log" -Pattern "Forwarding HTTP traffic from" | ForEach-Object { $_.Line } | Add-Content -Path $LogFile
}
else {
    "Frontend Serveo establishing, check log file later." | Add-Content -Path $LogFile
}

"`r`n----------------------------------------`r`nIMPORTANT: Update Carbonnex frontend API_URL to match the new Carbonnex Backend Link above if needed." | Add-Content -Path $LogFile

# Open Log
Invoke-Item $LogFile

Write-Host "Deployment complete! Opening links log..."

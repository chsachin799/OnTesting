# PowerShell script to kill processes using ports 3000-3006
# This helps resolve EADDRINUSE errors when starting backend services

Write-Host "Checking for processes using ports 3000-3006..." -ForegroundColor Cyan

$ports = @(3000, 3001, 3002, 3003, 3004, 3005, 3006)
$killed = @()

foreach ($port in $ports) {
    try {
        $connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
        if ($connections) {
            $processIds = $connections | Select-Object -ExpandProperty OwningProcess -Unique
            foreach ($pid in $processIds) {
                try {
                    $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
                    if ($process) {
                        Write-Host "  [WARNING] Port $port is used by: $($process.ProcessName) (PID: $pid)" -ForegroundColor Yellow
                        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
                        $killed += "Port $port (PID: $pid)"
                        Write-Host "  [SUCCESS] Killed process on port $port" -ForegroundColor Green
                    }
                } catch {
                    Write-Host "  [INFO] Could not kill process on port $port (may require admin rights)" -ForegroundColor Yellow
                }
            }
        } else {
            Write-Host "  [OK] Port $port is free" -ForegroundColor Gray
        }
    } catch {
        Write-Host "  [OK] Port $port is free (or access denied)" -ForegroundColor Gray
    }
}

if ($killed.Count -gt 0) {
    Write-Host ""
    Write-Host "[SUCCESS] Killed processes on: $($killed -join ', ')" -ForegroundColor Green
    Write-Host "You can now start the services with: npm run start:all" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "[SUCCESS] All ports are free. You can start the services." -ForegroundColor Green
}

Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")


# PowerShell script to check if all services are running
Write-Host "Checking service health..." -ForegroundColor Green
Write-Host ""

$services = @(
    @{Name="Project API"; Port=3001},
    @{Name="Asset API"; Port=3000},
    @{Name="Validation API"; Port=3002},
    @{Name="AI Core"; Port=3003},
    @{Name="Rendering API"; Port=3004},
    @{Name="Publishing API"; Port=3005},
    @{Name="Analytics API"; Port=3006}
)

foreach ($service in $services) {
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:$($service.Port)/health" -TimeoutSec 2 -UseBasicParsing -ErrorAction Stop
        if ($response.StatusCode -eq 200) {
            Write-Host "✓ $($service.Name) (Port $($service.Port)) - Healthy" -ForegroundColor Green
        }
    } catch {
        Write-Host "✗ $($service.Name) (Port $($service.Port)) - Not responding" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Frontend should be running on http://localhost:5173" -ForegroundColor Cyan


# PowerShell script to set up environment files
Write-Host "Setting up environment files for all services..." -ForegroundColor Green

# Environment configurations for each service
$envConfigs = @{
    "project-api" = @"
# Project API Environment Variables
PORT=3001
MONGODB_URI=mongodb://localhost:27017/retail-media-tool
VALIDATION_API_URL=http://localhost:3002/api/v1/validate/creative
AI_CORE_URL=http://localhost:3003/api/v1/ai/suggest-layout
AI_VARIATION_URL=http://localhost:3003/api/v1/ai/generate-variations
AI_CAPTION_URL=http://localhost:3003/api/v1/ai/generate-caption
RENDERING_API_URL=http://localhost:3004/api/v1/render
PUBLISHING_API_URL=http://localhost:3005/api/v1/publish
ANALYTICS_API_URL=http://localhost:3006/api/v1/analytics
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
"@
    "asset-api" = @"
# Asset API Environment Variables
PORT=3000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PROJECT_API_ASSET_URL=http://localhost:3001/api/v1/assets
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
"@
    "validation-api" = @"
# Validation API Environment Variables
PORT=3002
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
"@
    "ai-core" = @"
# AI Core API Environment Variables
PORT=3003
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
"@
    "rendering-api" = @"
# Rendering API Environment Variables
PORT=3004
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
"@
    "publishing-api" = @"
# Publishing API Environment Variables
PORT=3005
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
"@
    "analytics-api" = @"
# Analytics API Environment Variables
PORT=3006
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
"@
}

foreach ($service in $envConfigs.Keys) {
    $envPath = "backend\services\$service\.env"
    
    if (-not (Test-Path $envPath)) {
        $envConfigs[$service] | Out-File -FilePath $envPath -Encoding utf8
        Write-Host "Created .env for $service" -ForegroundColor Green
    } else {
        Write-Host ".env already exists for $service (skipping)" -ForegroundColor Yellow
    }
}

Write-Host "`nEnvironment setup complete!" -ForegroundColor Green
Write-Host "Please edit the .env files in backend/services/*/ directories with your configuration." -ForegroundColor Cyan
Write-Host "Important: Update MONGODB_URI in backend/services/project-api/.env" -ForegroundColor Yellow


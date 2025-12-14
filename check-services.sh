#!/bin/bash

echo "Checking service health..."
echo ""

services=(
    "Project API:3001"
    "Asset API:3000"
    "Validation API:3002"
    "AI Core:3003"
    "Rendering API:3004"
    "Publishing API:3005"
    "Analytics API:3006"
)

for service in "${services[@]}"; do
    name=$(echo $service | cut -d: -f1)
    port=$(echo $service | cut -d: -f2)
    
    if curl -s -f "http://localhost:$port/health" > /dev/null 2>&1; then
        echo "✓ $name (Port $port) - Healthy"
    else
        echo "✗ $name (Port $port) - Not responding"
    fi
done

echo ""
echo "Frontend should be running on http://localhost:5173"


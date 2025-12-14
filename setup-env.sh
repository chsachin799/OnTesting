#!/bin/bash

# Bash script to set up environment files
echo "Setting up environment files for all services..."

services=(
    "project-api"
    "asset-api"
    "validation-api"
    "ai-core"
    "rendering-api"
    "publishing-api"
    "analytics-api"
)

for service in "${services[@]}"; do
    env_path="backend/services/$service/.env"
    example_path="backend/services/$service/.env.example"
    
    if [ -f "$example_path" ]; then
        if [ ! -f "$env_path" ]; then
            cp "$example_path" "$env_path"
            echo "Created .env for $service"
        else
            echo ".env already exists for $service"
        fi
    else
        echo "Warning: .env.example not found for $service"
    fi
done

echo ""
echo "Environment setup complete!"
echo "Please edit the .env files in backend/services/*/ directories with your configuration."


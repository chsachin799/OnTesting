# Retail Media Creative Tool

A comprehensive retail media creative management platform with AI-powered features, compliance validation, and multi-platform publishing capabilities.

## 🚀 Features

- **Asset Management**: Upload and manage brand assets (logos, images, fonts, etc.)
- **Creative Editor**: Drag-and-drop canvas editor with AI-powered suggestions
- **Compliance Validation**: Real-time guideline checking for brand and retailer requirements
- **AI Caption Generation**: Generate and validate captions with auto-fix capabilities
- **Multi-Platform Publishing**: Publish creatives to Instagram, Facebook, TikTok, and web banners
- **Performance Analytics**: Monitor ad performance and compliance metrics
- **Project Management**: List, search, and manage all your projects
- **Health Monitoring**: Built-in health check endpoints for all services
- **Error Handling**: Comprehensive error handling with proper logging

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

### Optional Services

- **Cloudinary Account** (for asset storage) - [Sign up](https://cloudinary.com/)
- **Gemini API Key** (for AI features) - [Get API Key](https://ai.google.dev/)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/chsachin799/Binary-Brains-.git
cd Binary-Brains-
```

### 2. Install Dependencies

#### Frontend
```bash
npm install
```

#### Backend (All Services)
```bash
cd backend
npm run install:all
```

### 3. Environment Configuration

#### Quick Setup (Recommended)

**Windows:**
```bash
.\setup-env.ps1
```

**Linux/macOS:**
```bash
chmod +x setup-env.sh
./setup-env.sh
```

#### Manual Setup

Create `.env` files for each backend service. Copy the example files and fill in your values:

```bash
# Asset API
cp backend/services/asset-api/.env.example backend/services/asset-api/.env

# Project API
cp backend/services/project-api/.env.example backend/services/project-api/.env

# Validation API
cp backend/services/validation-api/.env.example backend/services/validation-api/.env

# AI Core
cp backend/services/ai-core/.env.example backend/services/ai-core/.env

# Rendering API
cp backend/services/rendering-api/.env.example backend/services/rendering-api/.env

# Publishing API
cp backend/services/publishing-api/.env.example backend/services/publishing-api/.env

# Analytics API
cp backend/services/analytics-api/.env.example backend/services/analytics-api/.env
```

#### Required Environment Variables

**Asset API** (`backend/services/asset-api/.env`):
```env
PORT=3000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PROJECT_API_ASSET_URL=http://localhost:3001/api/v1/assets
FRONTEND_URL=http://localhost:5173
```

**Project API** (`backend/services/project-api/.env`):
```env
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
```

**Other Services**: See `.env.example` files in each service directory.

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows
net start MongoDB

# macOS (using Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

## 🚀 Running the Application

### Option 1: Quick Start (Recommended)

#### Windows
```bash
start-dev.bat
```

#### Linux/macOS
```bash
chmod +x start-dev.sh
./start-dev.sh
```

### Option 2: Manual Start

#### Start Backend Services
```bash
cd backend
npm run start:all
```

This will start all microservices:
- Project API: http://localhost:3001
- Asset API: http://localhost:3000
- Validation API: http://localhost:3002
- AI Core: http://localhost:3003
- Rendering API: http://localhost:3004
- Publishing API: http://localhost:3005
- Analytics API: http://localhost:3006

#### Start Frontend (in a new terminal)
```bash
npm run dev
```

Frontend will be available at: http://localhost:5173

### Option 3: Start Individual Services

```bash
# Backend services individually
cd backend
npm run dev:proj    # Project API
npm run dev:asset   # Asset API
npm run dev:valid   # Validation API
npm run dev:ai      # AI Core
npm run dev:render  # Rendering API
npm run dev:publish # Publishing API
npm run dev:analytics # Analytics API
```

## 📁 Project Structure

```
.
├── backend/
│   ├── services/
│   │   ├── asset-api/          # Asset upload and management
│   │   ├── project-api/         # Project CRUD and orchestration
│   │   ├── validation-api/      # Compliance validation
│   │   ├── ai-core/             # AI-powered features
│   │   ├── rendering-api/       # Creative rendering
│   │   ├── publishing-api/     # Platform publishing
│   │   └── analytics-api/       # Performance analytics
│   └── server.js                # API Gateway (optional)
├── src/
│   ├── components/              # React components
│   ├── config/                  # Configuration files
│   ├── utils/                   # Utility functions
│   ├── App.jsx                  # Main application component
│   ├── AssetUploader.jsx        # Step 1: Asset upload
│   ├── CreativeEditor.jsx      # Step 2: Creative editing
│   ├── GuidelineValidator.jsx  # Step 3: Compliance validation
│   ├── CaptionGenerator.jsx     # Step 4: Caption generation
│   └── PerformanceMonitor.jsx  # Step 5: Performance monitoring
├── package.json
└── README.md
```

## 🔧 Development

### API Endpoints

#### Asset API
- `POST /api/v1/assets/upload` - Upload an asset

#### Project API
- `POST /api/v1/projects` - Create a new project
- `GET /api/v1/projects/:id` - Get project details
- `PUT /api/v1/projects/:id` - Update project
- `GET /api/v1/projects/templates` - Get templates
- `GET /api/v1/projects/required-assets` - Get required assets list

#### Validation API
- `POST /api/v1/validate/creative` - Validate creative compliance
- `POST /api/v1/validate/caption` - Validate caption
- `POST /api/v1/validate/font` - Check font compliance

#### AI Core
- `POST /api/v1/ai/suggest-layout` - Get layout suggestions
- `POST /api/v1/ai/generate-variations` - Generate creative variations
- `POST /api/v1/ai/generate-caption` - Generate captions
- `POST /api/v1/ai/compliance/autofix` - Auto-fix compliance issues

## 🏗️ Building for Production

### Frontend
```bash
npm run build
```

The production build will be in the `dist/` directory.

### Backend
```bash
cd backend
npm run start:prod
```

## ✅ Verify Setup

After installation, verify everything is set up correctly:

**Windows:**
```bash
.\test-setup.ps1
```

**Linux/macOS:**
```bash
chmod +x test-setup.sh  # If available
```

Check service health:
```bash
# Windows
.\check-services.ps1

# Linux/macOS
chmod +x check-services.sh
./check-services.sh
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod --version`
- Check connection string in `.env` files
- Verify MongoDB is accessible on `localhost:27017`

### Port Already in Use
- Change port numbers in `.env` files
- Or stop the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # Linux/macOS
  lsof -ti:3000 | xargs kill
  ```

### CORS Errors
- Ensure `FRONTEND_URL` in backend `.env` files matches your frontend URL
- Check that all services have CORS enabled

### Cloudinary Upload Failures
- Verify Cloudinary credentials in `backend/services/asset-api/.env`
- Check Cloudinary dashboard for usage limits

## 📝 Environment Variables Summary

| Service | Key Variables |
|---------|--------------|
| Asset API | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` |
| Project API | `MONGODB_URI` |
| AI Core | `GEMINI_API_KEY` (optional) |
| All Services | `PORT`, `FRONTEND_URL` |

## 🚢 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the frontend:
   ```bash
   npm run build
   ```

2. Deploy the `dist/` folder to your hosting service

3. Set environment variables:
   - `VITE_ASSET_API_URL`
   - `VITE_PROJECT_API_URL`
   - `VITE_VALIDATION_API_URL`
   - etc.

### Backend Deployment

Each microservice can be deployed independently:

1. Set up environment variables on your hosting platform
2. Deploy each service to its own container/server
3. Update service URLs in `.env` files to point to production URLs
4. Ensure MongoDB is accessible from production servers

### Docker Deployment (Future Enhancement)

Docker configuration can be added for containerized deployment.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

- Binary Brains Team

## 🙏 Acknowledgments

- Built with React, Vite, Express, and MongoDB
- Uses Cloudinary for asset management
- AI features powered by Google Gemini (optional)

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Note**: This is a development version. For production deployment, ensure all environment variables are properly configured and security best practices are followed.

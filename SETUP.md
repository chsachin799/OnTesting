# Quick Setup Guide

## 🚀 Quick Start (5 minutes)

### Step 1: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm run install:all
cd ..
```

### Step 2: Setup Environment Variables

**Minimum required setup** (for basic functionality without Cloudinary):

1. Create `.env` files in each service directory:
   ```bash
   # Copy example files (they have default values)
   cp backend/services/project-api/.env.example backend/services/project-api/.env
   cp backend/services/asset-api/.env.example backend/services/asset-api/.env
   cp backend/services/validation-api/.env.example backend/services/validation-api/.env
   cp backend/services/ai-core/.env.example backend/services/ai-core/.env
   cp backend/services/rendering-api/.env.example backend/services/rendering-api/.env
   cp backend/services/publishing-api/.env.example backend/services/publishing-api/.env
   cp backend/services/analytics-api/.env.example backend/services/analytics-api/.env
   ```

2. **Important**: Update `MONGODB_URI` in `backend/services/project-api/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/retail-media-tool
   ```

3. **Optional**: For file uploads, add Cloudinary credentials to `backend/services/asset-api/.env`:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

### Step 3: Start MongoDB

Make sure MongoDB is running:

```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB (if not running)
# Windows: net start MongoDB
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Step 4: Start the Application

#### Windows:
```bash
start-dev.bat
```

#### Linux/macOS:
```bash
chmod +x start-dev.sh
./start-dev.sh
```

#### Or manually:
```bash
# Terminal 1: Start backend
cd backend
npm run start:all

# Terminal 2: Start frontend
npm run dev
```

### Step 5: Access the Application

- **Frontend**: http://localhost:5173
- **Backend Services**: 
  - Project API: http://localhost:3001
  - Asset API: http://localhost:3000
  - Validation API: http://localhost:3002
  - AI Core: http://localhost:3003
  - Rendering API: http://localhost:3004
  - Publishing API: http://localhost:3005
  - Analytics API: http://localhost:3006

## ✅ Verification

1. Check backend services are running:
   ```bash
   curl http://localhost:3001/
   curl http://localhost:3000/
   curl http://localhost:3002/
   ```

2. Open http://localhost:5173 in your browser

3. Try uploading an asset (Step 1) - should work even without Cloudinary (will use fallback)

## 🐛 Common Issues

### MongoDB Connection Error
- Ensure MongoDB is installed and running
- Check `MONGODB_URI` in project-api/.env
- Try: `mongosh` to test MongoDB connection

### Port Already in Use
- Change PORT in .env files
- Or kill the process: `lsof -ti:3000 | xargs kill` (Linux/macOS)

### CORS Errors
- Ensure FRONTEND_URL in backend .env files matches http://localhost:5173

### Module Not Found
- Run `npm install` in root and `npm run install:all` in backend

## 📝 Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Configure Cloudinary for file uploads
- Add Gemini API key for enhanced AI features
- Customize environment variables for your setup


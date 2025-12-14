# Quick Start Guide - Get Running in 5 Minutes

## 🚀 Fastest Way to Run

### Step 1: Setup Environment (30 seconds)

**Windows:**
```powershell
.\setup-env.ps1
```

**Linux/macOS:**
```bash
chmod +x setup-env.sh
./setup-env.sh
```

### Step 2: Install Dependencies (2 minutes)

```bash
# Frontend
npm install

# Backend
cd backend
npm run install:all
cd ..
```

### Step 3: Configure MongoDB (1 minute)

1. Make sure MongoDB is running:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

2. Update MongoDB URI in `backend/services/project-api/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/retail-media-tool
   ```

### Step 4: Start the Application (1 minute)

**Windows:**
```bash
.\start-dev.bat
```

**Linux/macOS:**
```bash
chmod +x start-dev.sh
./start-dev.sh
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

## ✅ Verify Everything Works

**Check service health:**
```bash
# Windows
.\check-services.ps1

# Linux/macOS
./check-services.sh
```

**Test endpoints:**
- http://localhost:3001/health
- http://localhost:3000/health
- http://localhost:3002/health

## 🎯 What's New

### Backend Features
- ✅ Health check endpoints on all services
- ✅ Better error handling
- ✅ Request logging
- ✅ Project search and listing
- ✅ Delete projects
- ✅ Enhanced CORS configuration

### Frontend Features
- ✅ Project list component
- ✅ Search functionality
- ✅ Better error handling

### Development Tools
- ✅ Environment setup scripts
- ✅ Service health check scripts
- ✅ Comprehensive test scripts

## 🐛 Common Issues & Solutions

### Issue: MongoDB Connection Error
**Solution:**
1. Check if MongoDB is running
2. Verify `MONGODB_URI` in `backend/services/project-api/.env`
3. Try: `mongosh` to test connection

### Issue: Port Already in Use
**Solution:**
- Change PORT in service `.env` files
- Or kill the process using the port

### Issue: CORS Errors
**Solution:**
- Ensure `FRONTEND_URL` in backend `.env` files matches `http://localhost:5173`

### Issue: Module Not Found
**Solution:**
```bash
# Reinstall dependencies
npm install
cd backend && npm run install:all
```

## 📝 Next Steps

1. **Configure Cloudinary** (optional, for file uploads):
   - Sign up at https://cloudinary.com/
   - Add credentials to `backend/services/asset-api/.env`

2. **Add Gemini API Key** (optional, for AI features):
   - Get key from https://ai.google.dev/
   - Add to `backend/services/ai-core/.env`

3. **Explore the Application**:
   - Upload assets
   - Create projects
   - Use the creative editor
   - Generate captions
   - Validate compliance

## 🎉 You're All Set!

The application is now running and ready to use. All services are integrated and working together.

For detailed documentation, see [README.md](README.md)


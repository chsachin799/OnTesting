# How to Start and Run the Platform

## 🚀 Quick Start (Easiest Method)

### Windows:
```powershell
.\start-dev.bat
```

### Linux/macOS:
```bash
chmod +x start-dev.sh
./start-dev.sh
```

This will automatically:
- Start all backend services
- Start the frontend
- Open in separate windows

---

## 📋 Manual Start (Step by Step)

### Step 1: Verify Prerequisites

**Check Node.js:**
```bash
node --version  # Should be v18 or higher
npm --version
```

**Check MongoDB:**
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Step 2: Install Dependencies (If Not Already Done)

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm run install:all
cd ..
```

### Step 3: Setup Environment Variables

**Run the setup script:**
```bash
# Windows
.\setup-env.ps1

# Linux/macOS
chmod +x setup-env.sh
./setup-env.sh
```

**Important:** Edit `backend/services/project-api/.env` and verify:
```env
MONGODB_URI=mongodb://localhost:27017/retail-media-tool
```
(Or your MongoDB Atlas connection string if using cloud)

### Step 4: Start Backend Services

**Option A: Start All Services Together**
```bash
cd backend
npm run start:all
```

**Option B: Start Services Individually (in separate terminals)**
```bash
cd backend

# Terminal 1: Project API
npm run dev:proj

# Terminal 2: Asset API
npm run dev:asset

# Terminal 3: Validation API
npm run dev:valid

# Terminal 4: AI Core
npm run dev:ai

# Terminal 5: Rendering API
npm run dev:render

# Terminal 6: Publishing API
npm run dev:publish

# Terminal 7: Analytics API
npm run dev:analytics
```

### Step 5: Start Frontend (In a New Terminal)

```bash
npm run dev
```

---

## ✅ Verify Everything is Running

### Check Service Health

**Windows:**
```powershell
.\check-services.ps1
```

**Linux/macOS:**
```bash
chmod +x check-services.sh
./check-services.sh
```

### Manual Health Checks

Open these URLs in your browser:
- Project API: http://localhost:3001/health
- Asset API: http://localhost:3000/health
- Validation API: http://localhost:3002/health
- AI Core: http://localhost:3003/health
- Rendering API: http://localhost:3004/health
- Publishing API: http://localhost:3005/health
- Analytics API: http://localhost:3006/health

### Access the Application

**Frontend:** http://localhost:5173/

---

## 🎯 Service Ports Reference

| Service | Port | URL |
|---------|------|-----|
| Frontend | 5173 | http://localhost:5173 |
| Project API | 3001 | http://localhost:3001 |
| Asset API | 3000 | http://localhost:3000 |
| Validation API | 3002 | http://localhost:3002 |
| AI Core | 3003 | http://localhost:3003 |
| Rendering API | 3004 | http://localhost:3004 |
| Publishing API | 3005 | http://localhost:3005 |
| Analytics API | 3006 | http://localhost:3006 |

---

## 🐛 Troubleshooting

### Issue: Port Already in Use

**Solution:**
1. Find the process using the port:
   ```powershell
   # Windows
   netstat -ano | findstr :3001
   
   # Linux/macOS
   lsof -i :3001
   ```

2. Kill the process or change the port in the service's `.env` file

### Issue: MongoDB Connection Error

**Solution:**
1. Check if MongoDB is running
2. Verify `MONGODB_URI` in `backend/services/project-api/.env`
3. Test connection:
   ```bash
   mongosh
   # or
   mongo
   ```

### Issue: Services Not Starting

**Solution:**
1. Check if dependencies are installed:
   ```bash
   cd backend
   npm run install:all
   ```

2. Check for errors in the terminal output

3. Verify `.env` files exist in each service directory

### Issue: Frontend Can't Connect to Backend

**Solution:**
1. Verify backend services are running
2. Check CORS settings in backend `.env` files:
   ```env
   FRONTEND_URL=http://localhost:5173
   ```
3. Check browser console for errors

---

## 📝 Production Mode

### Build Frontend:
```bash
npm run build
```

### Start Backend in Production:
```bash
cd backend
npm run start:prod
```

---

## 🎉 Success Indicators

You'll know everything is working when:

1. ✅ All services show "Listening on http://localhost:PORT"
2. ✅ Health checks return `{"status": "healthy"}`
3. ✅ Frontend loads at http://localhost:5173
4. ✅ No errors in browser console
5. ✅ No errors in backend terminal windows

---

## 💡 Pro Tips

1. **Use the Quick Start Script** - It's the easiest way
2. **Check Health Endpoints** - Quick way to verify services
3. **Keep Terminal Windows Open** - Services need to keep running
4. **Check Logs** - Terminal output shows what's happening
5. **Use MongoDB Compass** - Visual tool to check database

---

**Need Help?** Check the main [README.md](README.md) for more details.



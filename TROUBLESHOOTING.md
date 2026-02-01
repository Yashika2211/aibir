# 🔧 AIBIR Troubleshooting Guide

## 🚨 Common Issues & Solutions

### 1. Node.js Not Found
**Error**: `'node' is not recognized as an internal or external command`

**Solution**:
1. Download Node.js from https://nodejs.org/
2. Install the LTS version (recommended)
3. Restart your terminal/command prompt
4. Test: `node --version`

### 2. Python Not Found
**Error**: `Python was not found`

**Solution**:
1. Download Python from https://python.org/downloads/
2. **IMPORTANT**: Check "Add Python to PATH" during installation
3. Restart your terminal/command prompt
4. Test: `python --version`

### 3. npm install fails
**Error**: Various npm errors

**Solutions**:
```bash
# Clear cache and try again
npm cache clean --force
npm install

# Or delete node_modules and try again
rmdir /s node_modules
del package-lock.json
npm install
```

### 4. Backend Dependencies Fail
**Error**: pip install errors

**Solutions**:
```bash
# Upgrade pip first
python -m pip install --upgrade pip

# Install with no cache
pip install -r backend/requirements.txt --no-cache-dir

# If still fails, install core dependencies only
pip install fastapi uvicorn sqlalchemy pydantic
```

### 5. Port Already in Use
**Error**: `Port 5173 is already in use`

**Solution**:
- Close other applications using the port
- Or change port in `vite.config.js`

### 6. spaCy Model Missing
**Error**: `Can't find model 'en_core_web_sm'`

**Solution**:
```bash
python -m spacy download en_core_web_sm
```

## 🎯 Quick Start Options

### Option 1: Frontend Only (Easiest)
```bash
# Just run the frontend with mock data
npm install
npm run dev
```
**Result**: Fully functional demo at http://localhost:5173

### Option 2: Full Application
```bash
# Run the setup script
python setup_backend.py

# Start frontend
npm run dev

# Start backend (new terminal)
cd backend
venv\Scripts\activate
python main.py
```

### Option 3: Manual Setup
```bash
# Frontend
npm install
npm run dev

# Backend (new terminal)
cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn sqlalchemy pydantic
python main.py
```

## 🆘 Emergency Demo Mode

If nothing works, you can still demo the application:

1. **Use Online Demo**: Deploy to Vercel/Netlify (frontend only)
2. **Show Code**: Walk through the codebase and explain features
3. **Use Screenshots**: Prepare screenshots of the working application
4. **Mock Demo**: Explain the user flow without running the app

## 📞 Getting Help

### Check These First:
- [ ] Node.js installed and in PATH
- [ ] Python installed and in PATH
- [ ] Terminal restarted after installations
- [ ] Running from correct directory
- [ ] No antivirus blocking installations

### System Requirements:
- **Node.js**: 16.0 or higher
- **Python**: 3.8 or higher
- **RAM**: 4GB minimum
- **Storage**: 2GB free space

### Useful Commands:
```bash
# Check versions
node --version
npm --version
python --version
pip --version

# Check if ports are free
netstat -an | findstr :5173
netstat -an | findstr :8000

# Kill processes on ports (if needed)
taskkill /f /im node.exe
taskkill /f /im python.exe
```

## 🎬 Demo Backup Plan

If technical issues persist during demo:

1. **Show Frontend Code**: Highlight React components and design
2. **Explain Architecture**: Walk through the technical approach
3. **Use Mock Data**: Show how the AI recommendations work
4. **Discuss Innovation**: Focus on unique features and market impact
5. **Show Documentation**: Demonstrate thorough planning and execution

Remember: Judges understand technical difficulties. Focus on your solution's innovation and market potential!
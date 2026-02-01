@echo off
echo ========================================
echo    AIBIR - GitHub Upload Script
echo ========================================
echo.

echo Step 1: Initializing Git repository...
git init

echo.
echo Step 2: Adding all files...
git add .

echo.
echo Step 3: Creating initial commit...
git commit -m "Initial commit: AIBIR AI-Based Internship Recommendation System

- Complete React frontend with modern UI/UX
- Production FastAPI backend with real AI models  
- Advanced resume parsing and ATS scoring
- Smart job recommendations with ML algorithms
- Real Indian company job data integration
- Multi-format file upload support
- Comprehensive documentation and setup guides"

echo.
echo Step 4: Setting main branch...
git branch -M main

echo.
echo ========================================
echo    NEXT STEPS (Manual):
echo ========================================
echo.
echo 1. Go to https://github.com
echo 2. Click '+' and select 'New repository'
echo 3. Repository name: aibir-internship-recommendation
echo 4. Description: AI-Based Internship Recommendation System - Smart India Hackathon 2025
echo 5. Make it Public
echo 6. Click 'Create repository'
echo.
echo 7. Then run these commands with YOUR username:
echo    git remote add origin https://github.com/YOURUSERNAME/aibir-internship-recommendation.git
echo    git push -u origin main
echo.
echo ========================================
echo    Repository Topics to Add:
echo ========================================
echo ai, machine-learning, internship, resume-analysis, hackathon
echo react, fastapi, python, javascript, smart-india-hackathon
echo.
pause
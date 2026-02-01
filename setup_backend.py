#!/usr/bin/env python3
"""
AIBIR Backend Setup Script
Automates the setup process for the backend application
"""

import os
import sys
import subprocess
import sqlite3
from pathlib import Path

def run_command(command, description):
    """Run a shell command and handle errors"""
    print(f"🔄 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} completed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} failed: {e.stderr}")
        return False

def create_directories():
    """Create necessary directories"""
    directories = [
        "backend/uploads",
        "backend/logs",
        "backend/app",
        "backend/app/models",
        "backend/app/services", 
        "backend/app/utils",
        "backend/app/core"
    ]
    
    for directory in directories:
        Path(directory).mkdir(parents=True, exist_ok=True)
        print(f"📁 Created directory: {directory}")

def create_env_file():
    """Create .env file from template"""
    env_content = """# AIBIR Backend Environment Configuration
DEBUG=true
SECRET_KEY=aibir-hackathon-secret-key-2025-change-in-production
DATABASE_URL=sqlite:///./aibir.db

# Optional: Add your OpenAI API key for enhanced AI features
# OPENAI_API_KEY=your-openai-api-key-here

# Optional: Email configuration for cold email system
# SMTP_SERVER=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USERNAME=your-email@gmail.com
# SMTP_PASSWORD=your-app-password

# Optional: OAuth configuration
# LINKEDIN_CLIENT_ID=your-linkedin-client-id
# LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret
# GITHUB_CLIENT_ID=your-github-client-id
# GITHUB_CLIENT_SECRET=your-github-client-secret

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=uploads
"""
    
    env_path = "backend/.env"
    if not os.path.exists(env_path):
        with open(env_path, 'w') as f:
            f.write(env_content)
        print(f"✅ Created {env_path}")
    else:
        print(f"⚠️  {env_path} already exists, skipping...")

def setup_database():
    """Initialize SQLite database"""
    db_path = "backend/aibir.db"
    
    try:
        # Create database file if it doesn't exist
        conn = sqlite3.connect(db_path)
        conn.close()
        print(f"✅ Database initialized: {db_path}")
        return True
    except Exception as e:
        print(f"❌ Database setup failed: {e}")
        return False

def install_python_dependencies():
    """Install Python dependencies"""
    os.chdir("backend")
    
    # Check if virtual environment exists
    if not os.path.exists("venv"):
        if not run_command("python -m venv venv", "Creating virtual environment"):
            return False
    
    # Activate virtual environment and install dependencies
    if sys.platform == "win32":
        activate_cmd = "venv\\Scripts\\activate"
        pip_cmd = "venv\\Scripts\\pip"
    else:
        activate_cmd = "source venv/bin/activate"
        pip_cmd = "venv/bin/pip"
    
    # Install dependencies
    if not run_command(f"{pip_cmd} install --upgrade pip", "Upgrading pip"):
        return False
    
    if not run_command(f"{pip_cmd} install -r requirements.txt", "Installing Python dependencies"):
        print("⚠️  Some dependencies might have failed. This is normal for optional packages.")
    
    # Install spaCy model
    run_command(f"{pip_cmd} install https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.7.1/en_core_web_sm-3.7.1-py3-none-any.whl", "Installing spaCy English model")
    
    os.chdir("..")
    return True

def create_startup_scripts():
    """Create startup scripts for easy development"""
    
    # Windows batch file
    windows_script = """@echo off
echo Starting AIBIR Backend Server...
cd backend
call venv\\Scripts\\activate
python main.py
pause
"""
    
    with open("start_backend.bat", 'w') as f:
        f.write(windows_script)
    
    # Unix shell script
    unix_script = """#!/bin/bash
echo "Starting AIBIR Backend Server..."
cd backend
source venv/bin/activate
python main.py
"""
    
    with open("start_backend.sh", 'w') as f:
        f.write(unix_script)
    
    # Make shell script executable
    if sys.platform != "win32":
        os.chmod("start_backend.sh", 0o755)
    
    print("✅ Created startup scripts: start_backend.bat, start_backend.sh")

def main():
    """Main setup function"""
    print("🚀 AIBIR Backend Setup")
    print("=" * 50)
    
    # Check Python version
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        sys.exit(1)
    
    print(f"✅ Python {sys.version_info.major}.{sys.version_info.minor} detected")
    
    # Setup steps
    steps = [
        ("Creating directories", create_directories),
        ("Creating environment file", create_env_file),
        ("Setting up database", setup_database),
        ("Installing Python dependencies", install_python_dependencies),
        ("Creating startup scripts", create_startup_scripts)
    ]
    
    for description, func in steps:
        print(f"\n📋 {description}...")
        try:
            if callable(func):
                success = func()
                if success is False:
                    print(f"❌ {description} failed")
                    continue
            else:
                func()
        except Exception as e:
            print(f"❌ {description} failed: {e}")
            continue
    
    print("\n" + "=" * 50)
    print("🎉 AIBIR Backend Setup Complete!")
    print("\n📝 Next Steps:")
    print("1. Start the backend server:")
    if sys.platform == "win32":
        print("   - Double-click start_backend.bat")
        print("   - Or run: cd backend && venv\\Scripts\\activate && python main.py")
    else:
        print("   - Run: ./start_backend.sh")
        print("   - Or run: cd backend && source venv/bin/activate && python main.py")
    
    print("\n2. The API will be available at: http://localhost:8000")
    print("3. API documentation: http://localhost:8000/api/docs")
    print("\n4. Optional enhancements:")
    print("   - Add OpenAI API key to backend/.env for enhanced AI features")
    print("   - Configure email settings for cold email system")
    print("   - Set up OAuth for LinkedIn/GitHub integration")
    
    print("\n🔗 Frontend Setup:")
    print("   - Run: npm install && npm run dev")
    print("   - Frontend will be available at: http://localhost:5173")

if __name__ == "__main__":
    main()
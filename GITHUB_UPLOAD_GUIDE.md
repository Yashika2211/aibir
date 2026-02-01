# 📚 Complete GitHub Upload Guide for AIBIR Project

## 🚀 Step-by-Step Instructions

### Step 1: Prepare Your Project for GitHub

#### 1.1 Clean Up Sensitive Files
First, make sure no sensitive information is included:

```bash
# Remove any existing .env files with secrets
del backend\.env
# (We'll create .env.example instead)

# Remove database files (they'll be recreated)
del *.db
del aibir_production.db
```

#### 1.2 Create Environment Example File
```bash
# Create backend/.env.example
```

<function_calls>
<invoke name="fsWrite">
<parameter name="path">backend/.env.exampleR Backend Environment Configuration

# Required Settings
SECRET_KEY=your-secret-key-here-change-this-in-production
DATABASE_URL=sqlite:///./aibir_production.db
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

# Optional - Enhanced AI Features (for production)
OPENAI_API_KEY=your-openai-api-key-here

# Optional - Cold Email System
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Optional - Social Authentication
LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Development Settings
DEBUG=True
LOG_LEVEL=INFO
# AIBIR - AI-Based Internship Recommendation Engine

🚀 **Smart India Hackathon 2025 Project**

AIBIR is an AI-powered platform that helps students find the perfect internships by analyzing their resumes and matching them with relevant opportunities using advanced machine learning and natural language processing.

## ✨ Features

### 🎯 Core Features
- **AI Resume Analysis** - Upload resumes in multiple formats (PDF, DOC, DOCX, images)
- **Smart Recommendations** - ML-powered internship matching with explanation
- **Skill Gap Analysis** - Identify missing skills and get learning suggestions
- **Career Guidance** - AI-powered career advice and market insights
- **Application Tracking** - Track your internship applications

### 🔥 Advanced Features
- **Cold Email System** - Direct outreach to HR managers with personalized templates
- **LinkedIn Integration** - Import profile data and connect with professionals
- **Real-time Analytics** - Market trends, salary insights, and skill demand analysis
- **Multi-theme UI** - Apple-inspired design with Light/Dark/Neon/Ocean themes
- **Authentication** - Secure login with social OAuth support

### 🎨 UI/UX Highlights
- **Apple-like Design** - Modern, clean, and intuitive interface
- **Glass-morphism Effects** - Beautiful translucent design elements
- **Smooth Animations** - Fluid transitions and micro-interactions
- **Responsive Design** - Works perfectly on all devices
- **Dynamic Themes** - Multiple professional color schemes

## 🛠️ Technology Stack

### Frontend
- **React 18** with Vite for fast development
- **React Router** for navigation
- **Lucide React** for beautiful icons
- **Modern CSS** with CSS Variables and Glass-morphism
- **Responsive Design** with mobile-first approach

### Backend
- **FastAPI** - High-performance Python web framework
- **SQLAlchemy** - Database ORM with SQLite/PostgreSQL support
- **JWT Authentication** - Secure user authentication
- **Pydantic** - Data validation and serialization

### AI/ML Stack
- **Sentence Transformers** - Semantic similarity matching
- **spaCy** - Natural language processing
- **scikit-learn** - Machine learning algorithms
- **PyMuPDF** - PDF text extraction
- **Tesseract OCR** - Image text extraction

### Optional Integrations
- **OpenAI GPT** - Enhanced AI explanations and advice
- **LinkedIn API** - Profile import and networking
- **GitHub OAuth** - Social authentication
- **SMTP Email** - Cold email system

## 🚀 Quick Start

### Prerequisites
- **Node.js** 16+ and npm
- **Python** 3.8+
- **Git**

### 1. Clone Repository
```bash
git clone <repository-url>
cd aibir
```

### 2. Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```
Frontend will be available at: http://localhost:5173

### 3. Backend Setup (Automated)
```bash
# Run the automated setup script
python setup_backend.py
```

### 4. Manual Backend Setup (Alternative)
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Install spaCy model
python -m spacy download en_core_web_sm

# Create environment file
cp .env.example .env

# Start server
python main.py
```
Backend will be available at: http://localhost:8000

## 📁 Project Structure

```
aibir/
├── src/                          # Frontend React application
│   ├── components/               # Reusable UI components
│   │   ├── AuthModal.jsx        # Authentication modal
│   │   ├── ColdEmailSystem.jsx  # Cold email functionality
│   │   ├── EnhancedFileUpload.jsx # File upload component
│   │   ├── Header.jsx           # Navigation header
│   │   └── ...
│   ├── pages/                   # Page components
│   │   ├── Home.jsx            # Landing page
│   │   ├── Dashboard.jsx       # User dashboard
│   │   ├── ColdEmail.jsx       # Cold email page
│   │   └── ...
│   ├── context/                # React context providers
│   ├── services/               # API service layer
│   └── ...
├── backend/                     # Python FastAPI backend
│   ├── app/
│   │   ├── models/             # Database models and schemas
│   │   ├── services/           # Business logic services
│   │   │   ├── resume_parser.py      # Resume text extraction
│   │   │   ├── skill_extractor.py    # AI skill extraction
│   │   │   ├── recommendation_engine.py # ML recommendation system
│   │   │   └── genai_assistant.py    # AI-powered insights
│   │   ├── utils/              # Utility functions
│   │   └── core/               # Configuration
│   ├── main.py                 # FastAPI application entry point
│   └── requirements.txt        # Python dependencies
├── setup_backend.py            # Automated backend setup script
└── README.md                   # This file
```

## 🔧 Configuration

### Environment Variables

#### Frontend (.env)
```bash
VITE_API_URL=http://localhost:8000
```

#### Backend (backend/.env)
```bash
# Required
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///./aibir.db

# Optional - Enhanced AI Features
OPENAI_API_KEY=your-openai-api-key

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
```

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/api/docs
- **ReDoc**: http://localhost:8000/api/redoc

### Key Endpoints
- `POST /upload-resume` - Upload and analyze resume
- `POST /recommend/{student_id}` - Get AI recommendations
- `POST /auth/login` - User authentication
- `POST /cold-emails/send` - Send cold emails
- `GET /internships` - Browse internships
- `GET /analytics/market-trends` - Market insights

## 🎯 Demo Workflow

1. **Sign Up/Login** - Create account or use social login
2. **Upload Resume** - Support for PDF, DOC, DOCX, images
3. **AI Analysis** - Automatic skill extraction and profile creation
4. **Get Recommendations** - ML-powered internship matching
5. **Browse Opportunities** - Explore internships with filters
6. **Cold Email Outreach** - Contact HR managers directly
7. **Track Applications** - Monitor application status
8. **Career Guidance** - Get AI-powered career advice

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku)
```bash
# Update DATABASE_URL for PostgreSQL
# Set environment variables
# Deploy backend/ folder
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏆 Hackathon Information

**Event**: Smart India Hackathon 2025  
**Category**: Software Edition  
**Problem Statement**: AI-Based Internship Recommendation System  
**Team**: [Your Team Name]  

## 🔗 Links

- **Live Demo**: [Your deployed URL]
- **API Documentation**: http://localhost:8000/api/docs
- **GitHub Repository**: [Your GitHub URL]

## 📞 Support

For questions or support, please contact:
- **Email**: [your-email@example.com]
- **GitHub Issues**: [Repository Issues URL]

---

**Built with ❤️ for Smart India Hackathon 2025**
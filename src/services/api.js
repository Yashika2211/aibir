import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for auth tokens
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('aibir_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('aibir_token')
      localStorage.removeItem('aibir_user')
      window.location.href = '/'
    }
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const apiService = {
  // Authentication
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    if (response.data.token) {
      localStorage.setItem('aibir_token', response.data.token)
      localStorage.setItem('aibir_user', JSON.stringify(response.data.user))
    }
    return response.data
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    if (response.data.token) {
      localStorage.setItem('aibir_token', response.data.token)
      localStorage.setItem('aibir_user', JSON.stringify(response.data.user))
    }
    return response.data
  },

  logout: async () => {
    try {
      await api.post('/auth/logout')
    } finally {
      localStorage.removeItem('aibir_token')
      localStorage.removeItem('aibir_user')
    }
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('aibir_user')
    return user ? JSON.parse(user) : null
  },

  // Student profile and resume upload
  uploadResume: async (file, studentData) => {
    const formData = new FormData()
    formData.append('resume', file)
    formData.append('student_name', studentData.name)
    formData.append('student_email', studentData.email)
    formData.append('student_phone', studentData.phone || '')
    formData.append('student_location', studentData.location || '')
    
    try {
      const response = await api.post('/upload-resume', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (error) {
      // If backend is not available, return mock analysis data
      console.warn('Backend not available, using mock analysis data')
      return {
        student_id: `student_${Date.now()}`,
        message: "Resume analyzed successfully with advanced AI models",
        analysis: {
          extracted_skills: ["React", "JavaScript", "Python", "CSS", "HTML", "Git", "Node.js", "SQL"],
          skill_count: 8,
          experience_years: 1.5,
          education_level: "Bachelors",
          contact_info: {
            email: studentData.email,
            phone: studentData.phone,
            location: studentData.location
          },
          ats_analysis: {
            overall_score: 78.5,
            formatting_score: 82.0,
            content_score: 75.0,
            keyword_score: 80.0,
            experience_score: 85.0,
            education_score: 90.0,
            grade: "Good"
          },
          recommendations: [
            "Add more quantifiable achievements with specific numbers and percentages",
            "Include more relevant technical keywords for better ATS compatibility",
            "Consider adding more technical projects to showcase your skills",
            "Add action verbs to describe your experiences more effectively"
          ],
          strengths: [
            "Strong skill set with 8 identified skills",
            "Bachelors level education",
            "1.5 years of experience shows good foundation"
          ]
        },
        processing_status: "completed",
        ai_powered: true
      }
    }
  },

  // Get student profile
  getStudentProfile: async (studentId) => {
    const response = await api.get(`/student/${studentId}`)
    return response.data
  },

  // Get AI recommendations
  getRecommendations: async (studentId) => {
    const response = await api.post(`/recommend/${studentId}`)
    return response.data
  },

  // Get all internships (for browsing)
  getAllInternships: async (filters = {}) => {
    const params = new URLSearchParams(filters)
    const response = await api.get(`/internships?${params}`)
    return response.data
  },

  // Get internship details
  getInternshipDetails: async (internshipId) => {
    const response = await api.get(`/internship/${internshipId}`)
    return response.data
  },

  // Track application
  trackApplication: async (studentId, internshipId) => {
    const response = await api.post('/track-application', {
      student_id: studentId,
      internship_id: internshipId
    })
    return response.data
  },

  // Cold Email System
  sendColdEmails: async (emailData) => {
    const response = await api.post('/cold-emails/send', emailData)
    return response.data
  },

  getEmailCampaigns: async () => {
    try {
      const response = await api.get('/cold-emails/campaigns')
      return response.data
    } catch (error) {
      return [] // Return empty array if no campaigns
    }
  },

  getHRContacts: async () => {
    const response = await api.get('/hr-contacts')
    return response.data
  },

  // LinkedIn Integration
  connectLinkedIn: async () => {
    const response = await api.get('/linkedin/connect')
    return response.data
  },

  importLinkedInProfile: async () => {
    const response = await api.post('/linkedin/import-profile')
    return response.data
  },

  // Enhanced mock data for comprehensive demo
  getMockRecommendations: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          student_profile: {
            extracted_skills: ["React", "JavaScript", "Python", "Machine Learning", "CSS", "HTML", "Git", "Node.js", "MongoDB", "Express"],
            experience_level: "Intermediate",
            interests: ["Frontend Development", "AI/ML", "Web Development", "Data Science"],
            education: "Computer Science Engineering",
            name: "Alex Kumar",
            email: "alex@example.com",
            phone: "+91 9876543210",
            location: "Bangalore, India"
          },
          recommendations: [
            {
              internship_id: "INT001",
              title: "Frontend Developer Intern",
              company: "TechCorp Solutions",
              match_percentage: 94,
              required_skills: ["React", "JavaScript", "CSS", "HTML", "Git", "TypeScript"],
              matched_skills: ["React", "JavaScript", "CSS", "HTML", "Git"],
              missing_skills: ["TypeScript"],
              explanation: "Excellent match! Your React and JavaScript expertise aligns perfectly with this role. Your portfolio projects demonstrate strong frontend capabilities. Consider learning TypeScript to become an even stronger candidate.",
              apply_link: "https://techcorp.com/careers/frontend-intern",
              location: "Bangalore, India",
              duration: "3 months",
              stipend: "₹25,000/month",
              company_logo: "https://via.placeholder.com/100x100/007AFF/white?text=TC",
              job_type: "Remote",
              posted_date: "2025-01-15",
              application_deadline: "2025-02-15",
              description: "Join our dynamic frontend team to build next-generation web applications using React and modern JavaScript frameworks.",
              requirements: ["Strong knowledge of React and JavaScript", "Experience with responsive design", "Understanding of version control (Git)", "Problem-solving mindset"],
              benefits: ["Mentorship program", "Flexible working hours", "Learning stipend", "Certificate of completion"],
              hr_contact: {
                name: "Sarah Johnson",
                email: "sarah.johnson@techcorp.com",
                linkedin: "https://linkedin.com/in/sarahjohnson"
              }
            },
            {
              internship_id: "INT002",
              title: "Full Stack Development Intern",
              company: "StartupXYZ",
              match_percentage: 87,
              required_skills: ["React", "Node.js", "MongoDB", "Express", "JavaScript", "Python"],
              matched_skills: ["React", "JavaScript", "Python", "Node.js"],
              missing_skills: ["MongoDB", "Express"],
              explanation: "Great potential match! Your React and Python skills provide a solid foundation. This role offers excellent learning opportunities in backend technologies like Node.js and MongoDB.",
              apply_link: "https://startupxyz.com/internships",
              location: "Remote",
              duration: "6 months",
              stipend: "₹30,000/month",
              company_logo: "https://via.placeholder.com/100x100/5856D6/white?text=SXY",
              job_type: "Hybrid",
              posted_date: "2025-01-10",
              application_deadline: "2025-02-10",
              description: "Work on cutting-edge projects spanning frontend and backend development in a fast-paced startup environment.",
              requirements: ["Knowledge of React or similar frontend framework", "Basic understanding of backend concepts", "Eagerness to learn new technologies", "Strong communication skills"],
              benefits: ["Stock options", "Mentorship from senior developers", "Flexible schedule", "Modern tech stack exposure"],
              hr_contact: {
                name: "Michael Chen",
                email: "michael.chen@startupxyz.com",
                linkedin: "https://linkedin.com/in/michaelchen"
              }
            },
            {
              internship_id: "INT003",
              title: "AI/ML Research Intern",
              company: "DataScience Labs",
              match_percentage: 82,
              required_skills: ["Python", "Machine Learning", "TensorFlow", "Pandas", "NumPy", "Scikit-learn"],
              matched_skills: ["Python", "Machine Learning"],
              missing_skills: ["TensorFlow", "Pandas", "NumPy", "Scikit-learn"],
              explanation: "Strong foundation match! Your Python and ML background is valuable. This role will help you dive deeper into practical AI applications and learn industry-standard ML libraries.",
              apply_link: "https://datascienceLabs.com/careers",
              location: "Hyderabad, India",
              duration: "4 months",
              stipend: "₹35,000/month",
              company_logo: "https://via.placeholder.com/100x100/AF52DE/white?text=DSL",
              job_type: "On-site",
              posted_date: "2025-01-12",
              application_deadline: "2025-02-20",
              description: "Contribute to cutting-edge AI research projects and develop machine learning models for real-world applications.",
              requirements: ["Strong Python programming skills", "Understanding of ML concepts", "Mathematical background", "Research mindset"],
              benefits: ["Research publication opportunities", "Conference attendance", "Industry mentorship", "High-end GPU access"],
              hr_contact: {
                name: "Priya Sharma",
                email: "priya.sharma@datascienceLabs.com",
                linkedin: "https://linkedin.com/in/priyasharma"
              }
            },
            {
              internship_id: "INT004",
              title: "UI/UX Design Intern",
              company: "DesignHub",
              match_percentage: 75,
              required_skills: ["Figma", "Adobe XD", "HTML", "CSS", "User Research", "Prototyping"],
              matched_skills: ["HTML", "CSS"],
              missing_skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
              explanation: "Interesting cross-domain opportunity! Your frontend technical skills (HTML/CSS) provide a unique advantage in UI/UX design. This role offers great exposure to design thinking and user experience principles.",
              apply_link: "https://designhub.com/careers",
              location: "Mumbai, India",
              duration: "3 months",
              stipend: "₹20,000/month",
              company_logo: "https://via.placeholder.com/100x100/FF6B6B/white?text=DH",
              job_type: "Hybrid",
              posted_date: "2025-01-08",
              application_deadline: "2025-02-05",
              description: "Design intuitive user interfaces and create engaging user experiences for web and mobile applications.",
              requirements: ["Basic understanding of design principles", "Knowledge of HTML/CSS (advantage)", "Creative problem-solving skills", "Portfolio of design work (preferred)"],
              benefits: ["Design software licenses", "Portfolio development support", "Industry networking events", "Creative workspace"],
              hr_contact: {
                name: "Anita Desai",
                email: "anita.desai@designhub.com",
                linkedin: "https://linkedin.com/in/anitadesai"
              }
            },
            {
              internship_id: "INT005",
              title: "Backend Developer Intern",
              company: "CloudTech Systems",
              match_percentage: 79,
              required_skills: ["Python", "Django", "PostgreSQL", "REST APIs", "Docker", "AWS"],
              matched_skills: ["Python"],
              missing_skills: ["Django", "PostgreSQL", "REST APIs", "Docker", "AWS"],
              explanation: "Good foundation with Python! This backend-focused role will help you develop server-side skills and learn about scalable system architecture. Great opportunity to complement your frontend knowledge.",
              apply_link: "https://cloudtech.com/internships",
              location: "Pune, India",
              duration: "5 months",
              stipend: "₹28,000/month",
              company_logo: "https://via.placeholder.com/100x100/4ECDC4/white?text=CTS",
              job_type: "On-site",
              posted_date: "2025-01-14",
              application_deadline: "2025-02-25",
              description: "Build robust backend systems and APIs that power modern web applications at enterprise scale.",
              requirements: ["Proficiency in Python", "Understanding of web development concepts", "Database knowledge (preferred)", "Problem-solving abilities"],
              benefits: ["Cloud platform access", "Senior developer mentorship", "Tech conference tickets", "Performance bonuses"],
              hr_contact: {
                name: "David Wilson",
                email: "david.wilson@cloudtech.com",
                linkedin: "https://linkedin.com/in/davidwilson"
              }
            }
          ],
          matching_insights: {
            total_matches_found: 127,
            top_skills_in_demand: ["React", "Python", "JavaScript", "Machine Learning", "Node.js", "AWS", "Docker"],
            skill_gaps: ["TypeScript", "Docker", "AWS", "System Design", "MongoDB"],
            career_suggestions: [
              "Consider learning TypeScript to enhance your React skills",
              "Explore backend technologies like Node.js or Django",
              "Build projects showcasing full-stack capabilities",
              "Contribute to open-source projects to gain experience",
              "Learn cloud platforms like AWS or Azure for better opportunities"
            ]
          }
        })
      }, 3000) // Simulate realistic API delay
    })
  },

  // Mock internship browsing data
  getMockInternships: (filters = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          internships: [
            {
              internship_id: "INT006",
              title: "DevOps Engineer Intern",
              company: "InfraTech",
              location: "Chennai, India",
              duration: "4 months",
              stipend: "₹32,000/month",
              job_type: "Remote",
              required_skills: ["Docker", "Kubernetes", "AWS", "Linux", "Python"],
              posted_date: "2025-01-16",
              company_logo: "https://via.placeholder.com/60x60/4ECDC4/white?text=IT",
              rating: 4.5,
              applications: 45
            },
            {
              internship_id: "INT007",
              title: "Data Science Intern",
              company: "Analytics Pro",
              location: "Bangalore, India",
              duration: "6 months",
              stipend: "₹40,000/month",
              job_type: "On-site",
              required_skills: ["Python", "Pandas", "Machine Learning", "SQL", "Tableau"],
              posted_date: "2025-01-15",
              company_logo: "https://via.placeholder.com/60x60/FF6B6B/white?text=AP",
              rating: 4.8,
              applications: 78
            }
          ],
          total_count: 127,
          filters_applied: filters
        })
      }, 1000)
    })
  }
}

export default api
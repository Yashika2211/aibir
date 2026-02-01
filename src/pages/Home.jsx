import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Target, Zap, ArrowRight, Brain, Cpu, Database, TrendingUp } from 'lucide-react'
import ResumeUpload from '../components/ResumeUpload'
import ErrorMessage from '../components/ErrorMessage'
import { useStudent } from '../context/StudentContext'

const STATS = [
  { number: "10K+", label: "Students Matched", icon: Target },
  { number: "500+", label: "Partner Companies", icon: TrendingUp },
  { number: "95%", label: "Success Rate", icon: Sparkles },
  { number: "24/7", label: "AI Processing", icon: Cpu }
]

const FEATURES = [
  {
    icon: Brain,
    title: "Advanced AI Analysis",
    description: "Our neural networks analyze your resume with human-level understanding, identifying skills, experience patterns, and career potential.",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  },
  {
    icon: Target,
    title: "Precision Matching",
    description: "Machine learning algorithms match you with opportunities based on 50+ compatibility factors, ensuring perfect career alignment.",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
  },
  {
    icon: Zap,
    title: "Real-time Processing",
    description: "Experience lightning-fast analysis powered by cloud computing infrastructure that processes thousands of applications simultaneously.",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
  },
  {
    icon: Database,
    title: "Smart Recommendations",
    description: "Access curated opportunities from our extensive database of internships, updated in real-time with new positions daily.",
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
  }
]

function Home() {
  const navigate = useNavigate()
  const { error, clearError } = useStudent()
  const [currentStat, setCurrentStat] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat(prev => (prev + 1) % STATS.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleUploadSuccess = (studentId) => {
    navigate('/dashboard', { state: { fromUpload: true } })
  }

  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <section className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Floating elements */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '60px',
          height: '60px',
          background: 'var(--primary-gradient)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite',
          opacity: 0.1
        }} />
        <div style={{
          position: 'absolute',
          top: '60%',
          right: '15%',
          width: '40px',
          height: '40px',
          background: 'var(--secondary-gradient)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite 2s',
          opacity: 0.1
        }} />
        
        <h1 className="hero-title" style={{
          fontSize: 'clamp(2.5rem, 8vw, 5rem)',
          lineHeight: '1.1',
          marginBottom: '2rem'
        }}>
          The Future of
          <br />
          <span style={{
            background: 'var(--primary-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Career Discovery
          </span>
        </h1>
        
        <p className="hero-subtitle" style={{
          fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
          maxWidth: '800px'
        }}>
          Experience next-generation AI that understands your potential, analyzes your skills with precision, 
          and connects you with opportunities that align perfectly with your career aspirations.
        </p>
        
        {/* Dynamic Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          margin: '4rem auto',
          maxWidth: '800px'
        }}>
          {STATS.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <div
                key={index}
                style={{
                  textAlign: 'center',
                  padding: '2rem 1rem',
                  background: index === currentStat ? 'var(--surface-elevated)' : 'var(--surface)',
                  borderRadius: '20px',
                  border: '1px solid var(--glass-border)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  transform: index === currentStat ? 'translateY(-8px) scale(1.05)' : 'translateY(0) scale(1)',
                  boxShadow: index === currentStat ? 'var(--shadow-medium)' : 'var(--shadow-light)'
                }}
              >
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'var(--primary-gradient)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem'
                }}>
                  <IconComponent size={24} color="white" />
                </div>
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: '800',
                  color: 'var(--text-primary)',
                  marginBottom: '0.5rem'
                }}>
                  {stat.number}
                </h3>
                <p style={{
                  color: 'var(--text-secondary)',
                  fontWeight: '600'
                }}>
                  {stat.label}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Error Display */}
      <ErrorMessage error={error} onClose={clearError} />

      {/* Upload Section */}
      <section style={{ 
        maxWidth: '800px', 
        margin: '0 auto 6rem',
        animation: 'fadeInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s both'
      }}>
        <ResumeUpload onUploadSuccess={handleUploadSuccess} />
      </section>

      {/* Features Section */}
      <section style={{ marginBottom: '6rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '800',
            background: 'var(--primary-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '1rem'
          }}>
            Powered by Advanced AI
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Our cutting-edge technology stack delivers unparalleled accuracy in career matching
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {FEATURES.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={index}
                className="feature-card"
                style={{
                  padding: '3rem 2rem',
                  background: 'var(--surface-elevated)',
                  borderRadius: '24px',
                  border: '1px solid var(--glass-border)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  position: 'relative',
                  overflow: 'hidden',
                  animation: `fadeInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.1}s both`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-12px)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-heavy)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-light)'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: feature.gradient
                }} />
                
                <div style={{
                  width: '70px',
                  height: '70px',
                  background: feature.gradient,
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '2rem'
                }}>
                  <IconComponent size={32} color="white" />
                </div>
                
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  marginBottom: '1rem'
                }}>
                  {feature.title}
                </h3>
                
                <p style={{
                  color: 'var(--text-secondary)',
                  lineHeight: '1.6',
                  fontSize: '1rem'
                }}>
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Process Section */}
      <section style={{ 
        marginTop: '6rem', 
        padding: '4rem 2rem', 
        background: 'var(--surface)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '32px',
        border: '1px solid var(--glass-border)',
        textAlign: 'center',
        boxShadow: 'var(--shadow-light)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'var(--primary-gradient)'
        }} />
        
        <h3 style={{ 
          fontSize: '2.5rem', 
          fontWeight: '800', 
          marginBottom: '3rem',
          background: 'var(--primary-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          How AIBIR Works
        </h3>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '3rem',
          marginTop: '3rem'
        }}>
          {[
            { step: '01', title: 'Upload Resume', desc: 'Securely upload your resume in multiple formats (PDF, DOC, DOCX, images)', icon: '📄' },
            { step: '02', title: 'AI Analysis', desc: 'Advanced neural networks parse and understand your skills, experience, and potential', icon: '🧠' },
            { step: '03', title: 'Smart Matching', desc: 'Machine learning algorithms find opportunities that perfectly align with your profile', icon: '🎯' },
            { step: '04', title: 'Get Results', desc: 'Receive personalized recommendations with detailed explanations and application links', icon: '✨' }
          ].map((item, index) => (
            <div key={index} style={{ position: 'relative' }}>
              <div style={{ 
                background: 'var(--primary-gradient)', 
                color: 'white', 
                width: '80px', 
                height: '80px', 
                borderRadius: '20px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 2rem',
                fontWeight: '800',
                fontSize: '1.2rem',
                boxShadow: 'var(--shadow-medium)',
                position: 'relative'
              }}>
                <span style={{ fontSize: '2rem' }}>{item.icon}</span>
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'var(--secondary-gradient)',
                  color: 'white',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: '700'
                }}>
                  {item.step}
                </div>
              </div>
              <h4 style={{ 
                fontSize: '1.3rem', 
                fontWeight: '700', 
                marginBottom: '1rem',
                color: 'var(--text-primary)'
              }}>
                {item.title}
              </h4>
              <p style={{ 
                fontSize: '1rem', 
                color: 'var(--text-secondary)',
                lineHeight: '1.6'
              }}>
                {item.desc}
              </p>
              {index < 3 && (
                <ArrowRight 
                  size={24} 
                  style={{ 
                    position: 'absolute',
                    top: '40px',
                    right: '-12px',
                    color: 'var(--primary-gradient)',
                    display: window.innerWidth > 768 ? 'block' : 'none'
                  }} 
                />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
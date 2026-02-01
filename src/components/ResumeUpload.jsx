import { useState } from 'react'
import { User, Mail, MapPin, Phone, Sparkles, Zap, CheckCircle, TrendingUp, Award, Target } from 'lucide-react'
import { useStudent } from '../context/StudentContext'
import { apiService } from '../services/api'
import EnhancedFileUpload from './EnhancedFileUpload'

function ResumeUpload({ onUploadSuccess }) {
  const [studentInfo, setStudentInfo] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    location: '' 
  })
  const [selectedFile, setSelectedFile] = useState(null)
  const [fileError, setFileError] = useState(null)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [showResults, setShowResults] = useState(false)
  const { setLoading, setError, setStudent, setStudentProfile, loading, setUploadProgress } = useStudent()

  const handleFileSelect = (file, error = null) => {
    setSelectedFile(file)
    setFileError(error)
    if (error) {
      setError(error)
    } else {
      setError(null)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!studentInfo.name || !studentInfo.email) {
      setError('Please fill in name and email (required fields)')
      return
    }

    if (!selectedFile) {
      setError('Please select a resume file')
      return
    }

    try {
      setLoading(true)
      setError(null)
      
      // Simulate upload progress
      for (let i = 0; i <= 100; i += 10) {
        setUploadProgress(i)
        await new Promise(resolve => setTimeout(resolve, 100))
      }
      
      // Upload resume and create student profile
      const response = await apiService.uploadResume(selectedFile, studentInfo)
      
      // Set student data
      const studentData = {
        id: response.student_id || `student_${Date.now()}`,
        name: studentInfo.name,
        email: studentInfo.email,
        phone: studentInfo.phone,
        location: studentInfo.location
      }
      
      setStudent(studentData)
      
      // Set analysis results and student profile
      setAnalysisResult(response.analysis)
      setStudentProfile(response.analysis)
      
      // Show results first
      setShowResults(true)
      
      // Auto-redirect to dashboard after showing results
      setTimeout(() => {
        onUploadSuccess(studentData.id)
      }, 3000)
      
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to upload resume')
    } finally {
      setUploadProgress(0)
    }
  }

  const proceedToDashboard = () => {
    onUploadSuccess(analysisResult.student_id || `student_${Date.now()}`)
  }

  // Show ATS Results after successful upload
  if (showResults && analysisResult) {
    return (
      <div className="card animate-fade-in-scale" style={{
        background: 'var(--surface-elevated)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid var(--glass-border)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Success header */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'linear-gradient(90deg, #10B981, #34D399, #6EE7B7)'
        }} />
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #10B981, #34D399)',
            borderRadius: '20px',
            marginBottom: '1.5rem',
            animation: 'bounce 1s ease-in-out'
          }}>
            <CheckCircle size={40} color="white" />
          </div>
          
          <h2 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #10B981, #059669)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Resume Analysis Complete! 🎉
          </h2>
          <p style={{ 
            color: 'var(--text-secondary)',
            fontSize: '1.2rem',
            lineHeight: '1.6'
          }}>
            Our AI has analyzed your resume and calculated your ATS compatibility score
          </p>
        </div>

        {/* ATS Score Display */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {/* Overall ATS Score */}
          <div style={{
            background: 'var(--glass-bg)',
            border: '2px solid var(--glass-border)',
            borderRadius: '20px',
            padding: '2rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: analysisResult.ats_analysis.overall_score >= 85 ? 
                'linear-gradient(90deg, #10B981, #34D399)' :
                analysisResult.ats_analysis.overall_score >= 70 ?
                'linear-gradient(90deg, #F59E0B, #FBBF24)' :
                'linear-gradient(90deg, #EF4444, #F87171)'
            }} />
            
            <div style={{
              width: '60px',
              height: '60px',
              background: analysisResult.ats_analysis.overall_score >= 85 ? 
                'linear-gradient(135deg, #10B981, #34D399)' :
                analysisResult.ats_analysis.overall_score >= 70 ?
                'linear-gradient(135deg, #F59E0B, #FBBF24)' :
                'linear-gradient(135deg, #EF4444, #F87171)',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem'
            }}>
              <Award size={28} color="white" />
            </div>
            
            <h3 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              {analysisResult.ats_analysis.overall_score}%
            </h3>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              Overall ATS Score
            </p>
            <div style={{
              marginTop: '1rem',
              padding: '0.75rem 1rem',
              background: analysisResult.ats_analysis.overall_score >= 85 ? 
                'rgba(16, 185, 129, 0.1)' :
                analysisResult.ats_analysis.overall_score >= 70 ?
                'rgba(245, 158, 11, 0.1)' :
                'rgba(239, 68, 68, 0.1)',
              borderRadius: '10px',
              color: analysisResult.ats_analysis.overall_score >= 85 ? 
                '#059669' :
                analysisResult.ats_analysis.overall_score >= 70 ?
                '#D97706' :
                '#DC2626',
              fontWeight: '600',
              fontSize: '0.9rem'
            }}>
              {analysisResult.ats_analysis.grade}
            </div>
          </div>

          {/* Score Breakdown */}
          <div style={{
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            borderRadius: '20px',
            padding: '2rem'
          }}>
            <h4 style={{
              fontSize: '1.2rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <TrendingUp size={20} />
              Score Breakdown
            </h4>
            
            {[
              { label: 'Formatting', score: analysisResult.ats_analysis.formatting_score },
              { label: 'Content Quality', score: analysisResult.ats_analysis.content_score },
              { label: 'Keywords', score: analysisResult.ats_analysis.keyword_score },
              { label: 'Experience', score: analysisResult.ats_analysis.experience_score },
              { label: 'Education', score: analysisResult.ats_analysis.education_score }
            ].map((item, index) => (
              <div key={index} style={{ marginBottom: '1rem' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    {item.label}
                  </span>
                  <span style={{
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}>
                    {item.score}%
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: '6px',
                  background: 'var(--glass-border)',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${item.score}%`,
                    height: '100%',
                    background: item.score >= 80 ? 
                      'linear-gradient(90deg, #10B981, #34D399)' :
                      item.score >= 60 ?
                      'linear-gradient(90deg, #F59E0B, #FBBF24)' :
                      'linear-gradient(90deg, #EF4444, #F87171)',
                    borderRadius: '3px',
                    transition: 'width 1s ease-in-out'
                  }} />
                </div>
              </div>
            ))}
          </div>

          {/* Skills & Insights */}
          <div style={{
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            borderRadius: '20px',
            padding: '2rem'
          }}>
            <h4 style={{
              fontSize: '1.2rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Target size={20} />
              Key Insights
            </h4>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                marginBottom: '0.5rem'
              }}>
                Skills Identified: {analysisResult.skill_count}
              </p>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}>
                {analysisResult.extracted_skills.slice(0, 6).map((skill, index) => (
                  <span key={index} style={{
                    background: 'var(--primary-gradient)',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    fontWeight: '500'
                  }}>
                    {skill}
                  </span>
                ))}
                {analysisResult.extracted_skills.length > 6 && (
                  <span style={{
                    background: 'var(--glass-border)',
                    color: 'var(--text-secondary)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    fontWeight: '500'
                  }}>
                    +{analysisResult.extracted_skills.length - 6} more
                  </span>
                )}
              </div>
            </div>

            <div>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                marginBottom: '0.5rem'
              }}>
                Experience: {analysisResult.experience_years} years
              </p>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.9rem'
              }}>
                Education: {analysisResult.education_level}
              </p>
            </div>
          </div>
        </div>

        {/* Recommendations Preview */}
        {analysisResult.recommendations && analysisResult.recommendations.length > 0 && (
          <div style={{
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            borderRadius: '20px',
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <h4 style={{
              fontSize: '1.2rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              💡 Improvement Recommendations
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {analysisResult.recommendations.slice(0, 3).map((rec, index) => (
                <li key={index} style={{
                  padding: '0.75rem 0',
                  borderBottom: index < 2 ? '1px solid var(--glass-border)' : 'none',
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: '1.5'
                }}>
                  • {rec}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={proceedToDashboard}
            className="btn btn-primary"
            style={{
              padding: '1.25rem 2.5rem',
              fontSize: '1.1rem',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}
          >
            <Sparkles size={20} />
            Get AI Recommendations
            <span style={{
              background: 'rgba(255,255,255,0.2)',
              padding: '0.25rem 0.5rem',
              borderRadius: '50px',
              fontSize: '0.8rem'
            }}>
              Next
            </span>
          </button>
        </div>

        {/* Auto-redirect notice */}
        <div style={{
          textAlign: 'center',
          marginTop: '2rem',
          padding: '1rem',
          background: 'var(--glass-bg)',
          borderRadius: '12px',
          border: '1px solid var(--glass-border)'
        }}>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            margin: 0
          }}>
            🚀 Automatically redirecting to your personalized dashboard in a few seconds...
          </p>
        </div>

        <style jsx>{`
          @keyframes bounce {
            0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
            40%, 43% { transform: translateY(-10px); }
            70% { transform: translateY(-5px); }
            90% { transform: translateY(-2px); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="card animate-fade-in-scale" style={{
      background: 'var(--surface-elevated)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid var(--glass-border)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background gradient */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'var(--primary-gradient)',
        animation: 'shimmer 3s ease-in-out infinite'
      }} />
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'var(--primary-gradient)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <Zap size={28} color="white" />
            <Sparkles 
              size={16} 
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                color: 'white',
                animation: 'twinkle 2s ease-in-out infinite'
              }}
            />
          </div>
        </div>
        
        <h2 style={{ 
          fontSize: '2.5rem', 
          fontWeight: '800',
          marginBottom: '1rem',
          background: 'var(--primary-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: '1.2'
        }}>
          Upload Your Resume
        </h2>
        <p style={{ 
          color: 'var(--text-secondary)',
          fontSize: '1.2rem',
          lineHeight: '1.6',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          Let our advanced AI analyze your skills and discover perfect internship matches tailored just for you
        </p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem', 
          marginBottom: '3rem' 
        }}>
          {/* Required Fields */}
          <div className="form-group">
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: '700'
            }}>
              <div style={{
                width: '24px',
                height: '24px',
                background: 'var(--primary-gradient)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <User size={14} color="white" />
              </div>
              Full Name *
            </label>
            <input
              type="text"
              className="form-input"
              value={studentInfo.name}
              onChange={(e) => setStudentInfo(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter your full name"
              required
              style={{
                fontSize: '1.1rem',
                padding: '1.25rem 1.5rem'
              }}
            />
          </div>

          <div className="form-group">
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: '700'
            }}>
              <div style={{
                width: '24px',
                height: '24px',
                background: 'var(--secondary-gradient)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Mail size={14} color="white" />
              </div>
              Email Address *
            </label>
            <input
              type="email"
              className="form-input"
              value={studentInfo.email}
              onChange={(e) => setStudentInfo(prev => ({ ...prev, email: e.target.value }))}
              placeholder="Enter your email address"
              required
              style={{
                fontSize: '1.1rem',
                padding: '1.25rem 1.5rem'
              }}
            />
          </div>

          {/* Optional Fields */}
          <div className="form-group">
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: '700'
            }}>
              <div style={{
                width: '24px',
                height: '24px',
                background: 'var(--accent-gradient)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Phone size={14} color="white" />
              </div>
              Phone Number
              <span style={{ 
                fontSize: '0.8rem', 
                color: 'var(--text-secondary)', 
                fontWeight: '400' 
              }}>
                (optional)
              </span>
            </label>
            <input
              type="tel"
              className="form-input"
              value={studentInfo.phone}
              onChange={(e) => setStudentInfo(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="Enter your phone number"
              style={{
                fontSize: '1.1rem',
                padding: '1.25rem 1.5rem'
              }}
            />
          </div>

          <div className="form-group">
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: '700'
            }}>
              <div style={{
                width: '24px',
                height: '24px',
                background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <MapPin size={14} color="white" />
              </div>
              Location
              <span style={{ 
                fontSize: '0.8rem', 
                color: 'var(--text-secondary)', 
                fontWeight: '400' 
              }}>
                (optional)
              </span>
            </label>
            <input
              type="text"
              className="form-input"
              value={studentInfo.location}
              onChange={(e) => setStudentInfo(prev => ({ ...prev, location: e.target.value }))}
              placeholder="City, State/Country"
              style={{
                fontSize: '1.1rem',
                padding: '1.25rem 1.5rem'
              }}
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '3rem' }}>
          <label className="form-label" style={{
            fontSize: '1.1rem',
            fontWeight: '700',
            marginBottom: '1rem',
            display: 'block'
          }}>
            Resume & Documents
          </label>
          <EnhancedFileUpload 
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
            error={fileError}
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading || !selectedFile}
          style={{ 
            width: '100%',
            padding: '1.5rem 2rem',
            fontSize: '1.2rem',
            fontWeight: '700',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {loading ? (
            <>
              <div className="spinner" />
              Analyzing with AI...
            </>
          ) : (
            <>
              <Zap size={24} />
              Start AI Analysis
              <Sparkles size={18} style={{ marginLeft: '0.5rem' }} />
            </>
          )}
        </button>

        {/* Help Text */}
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          background: 'var(--glass-bg)',
          borderRadius: '16px',
          border: '1px solid var(--glass-border)',
          textAlign: 'center'
        }}>
          <h4 style={{
            fontSize: '1rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '0.75rem'
          }}>
            🔒 Your Privacy Matters
          </h4>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            lineHeight: '1.5',
            margin: 0
          }}>
            Your resume and personal information are processed securely and used only for generating 
            personalized internship recommendations. We never share your data with third parties.
          </p>
        </div>
      </form>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 1; transform: scale(1) rotate(0deg); }
          50% { opacity: 0.5; transform: scale(0.8) rotate(180deg); }
        }
      `}</style>
    </div>
  )
}

export default ResumeUpload
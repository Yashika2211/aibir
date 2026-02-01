import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { RefreshCw, User, Mail, FileText, Download, Share2, Filter, Search, Award, TrendingUp } from 'lucide-react'
import { useStudent } from '../context/StudentContext'
import { apiService } from '../services/api'
import RecommendationCard from '../components/RecommendationCard'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import StudentInsights from '../components/StudentInsights'

function Dashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  const { 
    student, 
    studentProfile,
    recommendations, 
    matchingInsights,
    appliedInternships,
    loading, 
    error, 
    setLoading, 
    setError, 
    setRecommendations,
    clearError 
  } = useStudent()

  const [hasGeneratedRecommendations, setHasGeneratedRecommendations] = useState(false)
  const [filterType, setFilterType] = useState('all') // all, high-match, applied
  const [searchTerm, setSearchTerm] = useState('')
  const [showWelcome, setShowWelcome] = useState(false)

  useEffect(() => {
    // Redirect to home if no student data
    if (!student) {
      navigate('/')
      return
    }

    // Check if user just came from resume upload
    const fromUpload = location.state?.fromUpload
    if (fromUpload && !hasGeneratedRecommendations) {
      setShowWelcome(true)
      // Auto-generate recommendations after a brief welcome
      setTimeout(() => {
        generateRecommendations()
      }, 2000)
    }
  }, [student, navigate, location.state, hasGeneratedRecommendations])

  const generateRecommendations = async () => {
    if (!student?.id) return

    try {
      setLoading(true)
      setError(null)
      
      // Use mock data for demo (replace with real API call)
      const response = await apiService.getMockRecommendations()
      // const response = await apiService.getRecommendations(student.id)
      
      setRecommendations(response)
      setHasGeneratedRecommendations(true)
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to generate recommendations')
    }
  }

  const handleApplyToInternship = (internshipId) => {
    // Track application analytics
    console.log(`Applied to internship: ${internshipId}`)
  }

  const downloadRecommendations = () => {
    const data = {
      student: student,
      recommendations: recommendations,
      generated_at: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${student.name}_internship_recommendations.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const shareRecommendations = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My AIBIR Internship Recommendations',
          text: `Check out my AI-generated internship recommendations! I got ${recommendations.length} matches with an average score of ${Math.round(recommendations.reduce((acc, rec) => acc + rec.match_percentage, 0) / recommendations.length)}%`,
          url: window.location.href
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      const text = `Check out my AI-generated internship recommendations from AIBIR! I got ${recommendations.length} matches.`
      navigator.clipboard.writeText(text)
      alert('Recommendation summary copied to clipboard!')
    }
  }

  // Filter recommendations
  const filteredRecommendations = recommendations.filter(rec => {
    const matchesSearch = searchTerm === '' || 
      rec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.required_skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = 
      filterType === 'all' ||
      (filterType === 'high-match' && rec.match_percentage >= 85) ||
      (filterType === 'applied' && appliedInternships.includes(rec.internship_id))
    
    return matchesSearch && matchesFilter
  })

  if (!student) {
    return null // Will redirect to home
  }

  return (
    <div className="animate-fade-in-up">
      {/* Enhanced Student Profile Section */}
      <div className="card" style={{ 
        marginBottom: '2rem',
        background: 'var(--surface-elevated)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Gradient header */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'var(--primary-gradient)'
        }} />
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '2rem', 
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          <div style={{
            background: 'var(--primary-gradient)',
            color: 'white',
            width: '80px',
            height: '80px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: '800',
            boxShadow: 'var(--shadow-medium)'
          }}>
            {student.name?.charAt(0)?.toUpperCase() || 'S'}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ 
              fontSize: '2rem', 
              fontWeight: '800', 
              marginBottom: '0.5rem',
              color: 'var(--text-primary)'
            }}>
              {showWelcome ? `Welcome to AIBIR, ${student.name}! 🎉` : `Welcome back, ${student.name}! 👋`}
            </h2>
            <p style={{ 
              color: 'var(--text-secondary)',
              fontSize: '1.1rem',
              marginBottom: '1rem'
            }}>
              {showWelcome 
                ? 'Your resume has been analyzed! Let\'s find your perfect internship matches.'
                : 'Your AI-powered career companion is ready to find perfect opportunities'
              }
            </p>
            
            {/* Quick Stats */}
            <div style={{ 
              display: 'flex', 
              gap: '2rem', 
              flexWrap: 'wrap',
              marginTop: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={18} style={{ color: 'var(--text-secondary)' }} />
                <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{student.name}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={18} style={{ color: 'var(--text-secondary)' }} />
                <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{student.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={18} style={{ color: 'var(--text-secondary)' }} />
                <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>Resume uploaded ✅</span>
              </div>
              {recommendations.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <RefreshCw size={18} style={{ color: '#10B981' }} />
                  <span style={{ color: '#10B981', fontWeight: '600' }}>
                    {recommendations.length} recommendations generated
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ATS Score Summary */}
      {studentProfile && studentProfile.ats_analysis && (
        <div className="card" style={{
          marginBottom: '2rem',
          background: 'var(--surface-elevated)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: studentProfile.ats_analysis.overall_score >= 85 ? 
              'linear-gradient(90deg, #10B981, #34D399)' :
              studentProfile.ats_analysis.overall_score >= 70 ?
              'linear-gradient(90deg, #F59E0B, #FBBF24)' :
              'linear-gradient(90deg, #EF4444, #F87171)'
          }} />
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'var(--text-primary)',
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Award size={24} />
                Your ATS Score
              </h3>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '1rem'
              }}>
                Resume compatibility with Applicant Tracking Systems
              </p>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{
                textAlign: 'center',
                padding: '1rem 1.5rem',
                background: 'var(--glass-bg)',
                borderRadius: '15px',
                border: '1px solid var(--glass-border)'
              }}>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: '800',
                  color: studentProfile.ats_analysis.overall_score >= 85 ? 
                    '#10B981' :
                    studentProfile.ats_analysis.overall_score >= 70 ?
                    '#F59E0B' :
                    '#EF4444'
                }}>
                  {studentProfile.ats_analysis.overall_score}%
                </div>
                <div style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  fontWeight: '600'
                }}>
                  {studentProfile.ats_analysis.grade}
                </div>
              </div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            {[
              { label: 'Formatting', score: studentProfile.ats_analysis.formatting_score, icon: '📄' },
              { label: 'Content', score: studentProfile.ats_analysis.content_score, icon: '📝' },
              { label: 'Keywords', score: studentProfile.ats_analysis.keyword_score, icon: '🔍' },
              { label: 'Experience', score: studentProfile.ats_analysis.experience_score, icon: '💼' },
              { label: 'Education', score: studentProfile.ats_analysis.education_score, icon: '🎓' }
            ].map((item, index) => (
              <div key={index} style={{
                padding: '1rem',
                background: 'var(--glass-bg)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                  {item.icon}
                </div>
                <div style={{
                  fontSize: '1.2rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  marginBottom: '0.25rem'
                }}>
                  {item.score}%
                </div>
                <div style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  fontWeight: '500'
                }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student Insights */}
      <StudentInsights 
        studentProfile={studentProfile} 
        matchingInsights={matchingInsights} 
      />

      {/* Error Display */}
      <ErrorMessage error={error} onClose={clearError} />

      {/* Recommendations Section */}
      <div className="card" style={{
        background: 'var(--surface-elevated)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'var(--secondary-gradient)'
        }} />
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h3 style={{ 
              fontSize: '1.75rem', 
              fontWeight: '800',
              color: 'var(--text-primary)',
              marginBottom: '0.5rem'
            }}>
              🎯 AI Recommendations
            </h3>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '1rem'
            }}>
              Personalized internship matches powered by advanced AI
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {recommendations.length > 0 && (
              <>
                <button
                  onClick={downloadRecommendations}
                  className="btn btn-secondary"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Download size={16} />
                  Export
                </button>
                <button
                  onClick={shareRecommendations}
                  className="btn btn-secondary"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Share2 size={16} />
                  Share
                </button>
              </>
            )}
            <button
              onClick={generateRecommendations}
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? (
                <>
                  <div className="spinner" />
                  Generating...
                </>
              ) : (
                <>
                  <RefreshCw size={18} />
                  {hasGeneratedRecommendations ? 'Refresh' : 'Get Recommendations'}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Search and Filter Controls */}
        {recommendations.length > 0 && (
          <div style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
              <Search size={18} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-secondary)'
              }} />
              <input
                type="text"
                placeholder="Search internships, companies, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{
                  paddingLeft: '3rem',
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)'
                }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[
                { id: 'all', label: 'All', count: recommendations.length },
                { id: 'high-match', label: 'High Match', count: recommendations.filter(r => r.match_percentage >= 85).length },
                { id: 'applied', label: 'Applied', count: appliedInternships.length }
              ].map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setFilterType(filter.id)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    border: '1px solid var(--glass-border)',
                    background: filterType === filter.id ? 'var(--primary-gradient)' : 'var(--glass-bg)',
                    color: filterType === filter.id ? 'white' : 'var(--text-primary)',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {filter.label}
                  <span style={{
                    background: filterType === filter.id ? 'rgba(255,255,255,0.2)' : 'var(--glass-border)',
                    padding: '0.125rem 0.5rem',
                    borderRadius: '50px',
                    fontSize: '0.75rem'
                  }}>
                    {filter.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <LoadingSpinner message="Our AI is analyzing your profile and finding the best matches..." />
        )}

        {!loading && recommendations.length === 0 && !hasGeneratedRecommendations && (
          <div style={{ 
            textAlign: 'center', 
            padding: '4rem 2rem',
            color: 'var(--text-secondary)'
          }}>
            <div style={{
              width: '100px',
              height: '100px',
              background: 'var(--glass-bg)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem',
              border: '2px solid var(--glass-border)'
            }}>
              <FileText size={48} style={{ opacity: 0.5 }} />
            </div>
            <h4 style={{ 
              fontSize: '1.5rem', 
              marginBottom: '1rem',
              color: 'var(--text-primary)'
            }}>
              Ready to discover your perfect internship?
            </h4>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6', maxWidth: '500px', margin: '0 auto' }}>
              Click "Get Recommendations" to let our advanced AI analyze your resume and find opportunities 
              that match your skills, interests, and career goals.
            </p>
          </div>
        )}

        {!loading && filteredRecommendations.length > 0 && (
          <>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem',
              padding: '1rem',
              background: 'var(--glass-bg)',
              borderRadius: '12px',
              border: '1px solid var(--glass-border)'
            }}>
              <p style={{ 
                color: 'var(--text-primary)',
                fontSize: '1rem',
                fontWeight: '600',
                margin: 0
              }}>
                Showing {filteredRecommendations.length} of {recommendations.length} recommendations
                {searchTerm && ` for "${searchTerm}"`}
              </p>
              {filteredRecommendations.length > 0 && (
                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  margin: 0
                }}>
                  Avg. Match: {Math.round(filteredRecommendations.reduce((acc, rec) => acc + rec.match_percentage, 0) / filteredRecommendations.length)}%
                </p>
              )}
            </div>
            
            <div className="recommendations-grid" style={{ gap: '2rem' }}>
              {filteredRecommendations.map((recommendation) => (
                <RecommendationCard 
                  key={recommendation.internship_id} 
                  recommendation={recommendation}
                  onApply={handleApplyToInternship}
                />
              ))}
            </div>
          </>
        )}

        {!loading && recommendations.length > 0 && filteredRecommendations.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem 2rem',
            color: 'var(--text-secondary)'
          }}>
            <Filter size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
            <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              No matches found
            </h4>
            <p>Try adjusting your search terms or filters to see more results.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
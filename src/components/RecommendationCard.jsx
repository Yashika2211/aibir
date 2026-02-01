import { ExternalLink, MapPin, Clock, DollarSign, Building, Calendar, CheckCircle, AlertCircle, TrendingUp, Users, Award } from 'lucide-react'
import { useState } from 'react'
import { useStudent } from '../context/StudentContext'

function RecommendationCard({ recommendation, onApply }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const { appliedInternships, addAppliedInternship } = useStudent()
  const isApplied = appliedInternships.includes(recommendation.internship_id)

  const getMatchClass = (percentage) => {
    if (percentage >= 85) return 'match-high'
    if (percentage >= 70) return 'match-medium'
    return 'match-low'
  }

  const getMatchColor = (percentage) => {
    if (percentage >= 85) return '#10B981'
    if (percentage >= 70) return '#F59E0B'
    return '#EF4444'
  }

  const handleApply = () => {
    if (!isApplied) {
      addAppliedInternship(recommendation.internship_id)
      if (onApply) {
        onApply(recommendation.internship_id)
      }
    }
    window.open(recommendation.apply_link, '_blank')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="recommendation-card" style={{
      background: 'var(--surface-elevated)',
      borderRadius: '24px',
      padding: '2rem',
      boxShadow: 'var(--shadow-light)',
      border: '1px solid var(--glass-border)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Top gradient bar */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: `linear-gradient(90deg, ${getMatchColor(recommendation.match_percentage)} 0%, var(--primary-gradient) 100%)`
      }} />

      {/* Header Section */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start', 
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
          {recommendation.company_logo && (
            <img 
              src={recommendation.company_logo} 
              alt={recommendation.company}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '12px',
                objectFit: 'cover',
                border: '2px solid var(--glass-border)'
              }}
            />
          )}
          <div>
            <h3 style={{ 
              fontSize: '1.4rem', 
              fontWeight: '700', 
              marginBottom: '0.5rem',
              color: 'var(--text-primary)',
              lineHeight: '1.3'
            }}>
              {recommendation.title}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Building size={16} style={{ color: 'var(--text-secondary)' }} />
              <span style={{ 
                color: 'var(--text-secondary)', 
                fontSize: '1.1rem', 
                fontWeight: '600' 
              }}>
                {recommendation.company}
              </span>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span className={`match-percentage ${getMatchClass(recommendation.match_percentage)}`} style={{
            fontSize: '1rem',
            fontWeight: '800',
            padding: '0.75rem 1.25rem',
            borderRadius: '50px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <TrendingUp size={16} />
            {recommendation.match_percentage}% Match
          </span>
          
          {isApplied && (
            <div style={{
              background: '#10B981',
              color: 'white',
              padding: '0.5rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <CheckCircle size={16} />
            </div>
          )}
        </div>
      </div>

      {/* Quick Info Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem', 
        marginBottom: '1.5rem',
        padding: '1rem',
        background: 'var(--glass-bg)',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MapPin size={16} style={{ color: getMatchColor(recommendation.match_percentage) }} />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '500' }}>
            {recommendation.location}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={16} style={{ color: getMatchColor(recommendation.match_percentage) }} />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '500' }}>
            {recommendation.duration}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <DollarSign size={16} style={{ color: getMatchColor(recommendation.match_percentage) }} />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '500' }}>
            {recommendation.stipend}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Users size={16} style={{ color: getMatchColor(recommendation.match_percentage) }} />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '500' }}>
            {recommendation.job_type}
          </span>
        </div>
      </div>

      {/* Skills Analysis */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ 
          fontSize: '1rem', 
          fontWeight: '700', 
          marginBottom: '1rem', 
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <Award size={16} />
          Skills Analysis
        </h4>
        
        {/* Matched Skills */}
        {recommendation.matched_skills && recommendation.matched_skills.length > 0 && (
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', color: '#10B981' }}>
              ✅ Matched Skills ({recommendation.matched_skills.length})
            </p>
            <div className="skills-list">
              {recommendation.matched_skills.map((skill, index) => (
                <span key={index} className="skill-tag" style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: '#10B981',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Missing Skills */}
        {recommendation.missing_skills && recommendation.missing_skills.length > 0 && (
          <div>
            <p style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', color: '#F59E0B' }}>
              📚 Skills to Learn ({recommendation.missing_skills.length})
            </p>
            <div className="skills-list">
              {recommendation.missing_skills.map((skill, index) => (
                <span key={index} className="skill-tag" style={{
                  background: 'rgba(245, 158, 11, 0.1)',
                  color: '#F59E0B',
                  border: '1px solid rgba(245, 158, 11, 0.2)'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* AI Explanation */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ 
          fontSize: '1rem', 
          fontWeight: '700', 
          marginBottom: '0.75rem', 
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          🤖 AI Analysis
        </h4>
        <p style={{ 
          color: 'var(--text-secondary)', 
          fontSize: '0.95rem', 
          lineHeight: '1.6',
          padding: '1rem',
          background: 'var(--glass-bg)',
          borderRadius: '12px',
          border: '1px solid var(--glass-border)'
        }}>
          {recommendation.explanation}
        </p>
      </div>

      {/* Expandable Details */}
      {isExpanded && (
        <div style={{ 
          marginBottom: '1.5rem',
          animation: 'fadeInUp 0.3s ease-out'
        }}>
          {/* Job Description */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
              Job Description
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              {recommendation.description}
            </p>
          </div>

          {/* Requirements */}
          {recommendation.requirements && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Requirements
              </h4>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
                {recommendation.requirements.map((req, index) => (
                  <li key={index} style={{ marginBottom: '0.25rem' }}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {recommendation.benefits && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Benefits
              </h4>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
                {recommendation.benefits.map((benefit, index) => (
                  <li key={index} style={{ marginBottom: '0.25rem' }}>{benefit}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Important Dates */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            padding: '1rem',
            background: 'var(--glass-bg)',
            borderRadius: '12px',
            border: '1px solid var(--glass-border)'
          }}>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Posted Date</p>
              <p style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                {formatDate(recommendation.posted_date)}
              </p>
            </div>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Application Deadline</p>
              <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#EF4444' }}>
                {formatDate(recommendation.application_deadline)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={handleApply}
          className="btn btn-primary"
          style={{ 
            flex: 1,
            minWidth: '200px',
            justifyContent: 'center',
            background: isApplied ? '#10B981' : 'var(--primary-gradient)',
            opacity: isApplied ? 0.8 : 1
          }}
        >
          {isApplied ? (
            <>
              <CheckCircle size={18} />
              Applied - View Application
            </>
          ) : (
            <>
              <ExternalLink size={18} />
              Apply Now
            </>
          )}
        </button>
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="btn btn-secondary"
          style={{ 
            padding: '0.75rem 1.5rem',
            whiteSpace: 'nowrap'
          }}
        >
          {isExpanded ? 'Show Less' : 'View Details'}
        </button>
      </div>
    </div>
  )
}

export default RecommendationCard
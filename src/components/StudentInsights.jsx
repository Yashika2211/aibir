import { Brain, TrendingUp, Target, BookOpen, Award, AlertTriangle } from 'lucide-react'

function StudentInsights({ studentProfile, matchingInsights }) {
  if (!studentProfile && !matchingInsights) return null

  return (
    <div style={{
      background: 'var(--surface-elevated)',
      borderRadius: '24px',
      padding: '2rem',
      border: '1px solid var(--glass-border)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      marginBottom: '2rem'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          background: 'var(--primary-gradient)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Brain size={24} color="white" />
        </div>
        <div>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '0.25rem'
          }}>
            AI Profile Analysis
          </h3>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem'
          }}>
            Insights from your resume analysis
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        {/* Extracted Skills */}
        {studentProfile?.extracted_skills && (
          <div>
            <h4 style={{
              fontSize: '1.1rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Award size={18} style={{ color: '#10B981' }} />
              Your Skills ({studentProfile.extracted_skills.length})
            </h4>
            <div className="skills-list">
              {studentProfile.extracted_skills.map((skill, index) => (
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

        {/* Experience Level & Interests */}
        <div>
          <h4 style={{
            fontSize: '1.1rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Target size={18} style={{ color: '#007AFF' }} />
            Profile Summary
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {studentProfile?.experience_level && (
              <div style={{
                padding: '0.75rem 1rem',
                background: 'var(--glass-bg)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)'
              }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Experience Level:</span>
                <br />
                <span style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                  {studentProfile.experience_level}
                </span>
              </div>
            )}
            {studentProfile?.education && (
              <div style={{
                padding: '0.75rem 1rem',
                background: 'var(--glass-bg)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)'
              }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Education:</span>
                <br />
                <span style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                  {studentProfile.education}
                </span>
              </div>
            )}
            {studentProfile?.interests && (
              <div style={{
                padding: '0.75rem 1rem',
                background: 'var(--glass-bg)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)'
              }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Interests:</span>
                <br />
                <div style={{ marginTop: '0.5rem' }}>
                  {studentProfile.interests.map((interest, index) => (
                    <span key={index} style={{
                      display: 'inline-block',
                      background: 'rgba(0, 122, 255, 0.1)',
                      color: '#007AFF',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '50px',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginRight: '0.5rem',
                      marginBottom: '0.25rem'
                    }}>
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Matching Insights */}
      {matchingInsights && (
        <div style={{ marginTop: '2rem' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {/* Market Insights */}
            <div style={{
              padding: '1.5rem',
              background: 'var(--glass-bg)',
              borderRadius: '16px',
              border: '1px solid var(--glass-border)'
            }}>
              <h5 style={{
                fontSize: '1rem',
                fontWeight: '700',
                color: 'var(--text-primary)',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <TrendingUp size={16} style={{ color: '#10B981' }} />
                Market Insights
              </h5>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  Total Opportunities Found
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: '800', color: '#10B981' }}>
                  {matchingInsights.total_matches_found}
                </p>
              </div>
              {matchingInsights.top_skills_in_demand && (
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    Top Skills in Demand
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                    {matchingInsights.top_skills_in_demand.slice(0, 3).map((skill, index) => (
                      <span key={index} style={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        color: '#10B981',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Skill Gaps */}
            {matchingInsights.skill_gaps && matchingInsights.skill_gaps.length > 0 && (
              <div style={{
                padding: '1.5rem',
                background: 'var(--glass-bg)',
                borderRadius: '16px',
                border: '1px solid var(--glass-border)'
              }}>
                <h5 style={{
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <AlertTriangle size={16} style={{ color: '#F59E0B' }} />
                  Skills to Learn
                </h5>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {matchingInsights.skill_gaps.map((skill, index) => (
                    <span key={index} style={{
                      background: 'rgba(245, 158, 11, 0.1)',
                      color: '#F59E0B',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      border: '1px solid rgba(245, 158, 11, 0.2)'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Career Suggestions */}
            {matchingInsights.career_suggestions && matchingInsights.career_suggestions.length > 0 && (
              <div style={{
                padding: '1.5rem',
                background: 'var(--glass-bg)',
                borderRadius: '16px',
                border: '1px solid var(--glass-border)',
                gridColumn: 'span 2'
              }}>
                <h5 style={{
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <BookOpen size={16} style={{ color: '#5856D6' }} />
                  AI Career Suggestions
                </h5>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {matchingInsights.career_suggestions.map((suggestion, index) => (
                    <li key={index} style={{
                      padding: '0.75rem 0',
                      borderBottom: index < matchingInsights.career_suggestions.length - 1 ? '1px solid var(--glass-border)' : 'none',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem'
                    }}>
                      <span style={{
                        background: '#5856D6',
                        color: 'white',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        flexShrink: 0,
                        marginTop: '0.125rem'
                      }}>
                        {index + 1}
                      </span>
                      <span style={{
                        color: 'var(--text-primary)',
                        fontSize: '0.9rem',
                        lineHeight: '1.5'
                      }}>
                        {suggestion}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentInsights
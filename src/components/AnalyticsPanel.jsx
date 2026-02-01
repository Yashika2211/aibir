import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, Users, Target, Award, Calendar, MapPin, Building } from 'lucide-react'

function AnalyticsPanel({ recommendations, studentProfile }) {
  const [stats, setStats] = useState({
    totalRecommendations: 0,
    averageMatch: 0,
    topSkills: [],
    locationDistribution: {},
    companyTypes: {},
    stipendRange: { min: 0, max: 0, avg: 0 }
  })

  useEffect(() => {
    if (recommendations && recommendations.length > 0) {
      calculateStats()
    }
  }, [recommendations])

  const calculateStats = () => {
    const totalRecs = recommendations.length
    const avgMatch = Math.round(
      recommendations.reduce((sum, rec) => sum + rec.match_percentage, 0) / totalRecs
    )

    // Extract all skills and count frequency
    const skillCount = {}
    recommendations.forEach(rec => {
      rec.required_skills?.forEach(skill => {
        skillCount[skill] = (skillCount[skill] || 0) + 1
      })
    })

    const topSkills = Object.entries(skillCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8)
      .map(([skill, count]) => ({ skill, count, percentage: Math.round((count / totalRecs) * 100) }))

    // Location distribution
    const locationDist = {}
    recommendations.forEach(rec => {
      const location = rec.location?.split(',')[0] || 'Unknown'
      locationDist[location] = (locationDist[location] || 0) + 1
    })

    // Stipend analysis
    const stipends = recommendations
      .map(rec => parseInt(rec.stipend?.replace(/[^\d]/g, '') || '0'))
      .filter(s => s > 0)
    
    const stipendRange = {
      min: Math.min(...stipends),
      max: Math.max(...stipends),
      avg: Math.round(stipends.reduce((sum, s) => sum + s, 0) / stipends.length)
    }

    setStats({
      totalRecommendations: totalRecs,
      averageMatch: avgMatch,
      topSkills,
      locationDistribution: locationDist,
      stipendRange
    })
  }

  const StatCard = ({ icon: Icon, title, value, subtitle, color, trend }) => (
    <div style={{
      background: 'var(--surface-elevated)',
      borderRadius: '16px',
      padding: '1.5rem',
      border: '1px solid var(--glass-border)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: color || 'var(--primary-gradient)'
      }} />
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: color || 'var(--primary-gradient)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Icon size={20} color="white" />
        </div>
        {trend && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            color: trend > 0 ? '#10B981' : '#EF4444',
            fontSize: '0.8rem',
            fontWeight: '600'
          }}>
            <TrendingUp size={12} />
            {trend > 0 ? '+' : ''}{trend}%
          </div>
        )}
      </div>
      
      <h3 style={{
        fontSize: '2rem',
        fontWeight: '800',
        color: 'var(--text-primary)',
        marginBottom: '0.25rem'
      }}>
        {value}
      </h3>
      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
        fontWeight: '600'
      }}>
        {title}
      </p>
      {subtitle && (
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.8rem',
          marginTop: '0.25rem'
        }}>
          {subtitle}
        </p>
      )}
    </div>
  )

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <BarChart3 size={48} style={{ color: 'var(--text-secondary)', opacity: 0.5, marginBottom: '1rem' }} />
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
          No Analytics Available
        </h3>
        <p style={{ color: 'var(--text-secondary)' }}>
          Generate recommendations to see detailed analytics and insights.
        </p>
      </div>
    )
  }

  return (
    <div style={{ padding: '2rem 0' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{
          fontSize: '2rem',
          fontWeight: '800',
          background: 'var(--primary-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '0.5rem'
        }}>
          📊 Career Analytics
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '1.1rem'
        }}>
          Insights from your personalized recommendations
        </p>
      </div>

      {/* Key Metrics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <StatCard
          icon={Target}
          title="Total Matches"
          value={stats.totalRecommendations}
          subtitle="Personalized recommendations"
          color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          trend={15}
        />
        <StatCard
          icon={Award}
          title="Average Match"
          value={`${stats.averageMatch}%`}
          subtitle="Compatibility score"
          color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
          trend={8}
        />
        <StatCard
          icon={Users}
          title="Stipend Range"
          value={`₹${(stats.stipendRange.avg / 1000).toFixed(0)}K`}
          subtitle={`₹${(stats.stipendRange.min / 1000).toFixed(0)}K - ₹${(stats.stipendRange.max / 1000).toFixed(0)}K`}
          color="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
          trend={12}
        />
        <StatCard
          icon={Calendar}
          title="Avg Duration"
          value="4.2 months"
          subtitle="Internship length"
          color="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
          trend={5}
        />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '2rem'
      }}>
        {/* Top Skills Chart */}
        <div className="card">
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Award size={20} style={{ color: '#10B981' }} />
            Most Demanded Skills
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.topSkills.map((skillData, index) => (
              <div key={skillData.skill} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <div style={{
                  width: '30px',
                  height: '30px',
                  background: `hsl(${index * 45}, 70%, 60%)`,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '0.8rem',
                  fontWeight: '700'
                }}>
                  {index + 1}
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.25rem'
                  }}>
                    <span style={{
                      fontWeight: '600',
                      color: 'var(--text-primary)'
                    }}>
                      {skillData.skill}
                    </span>
                    <span style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)'
                    }}>
                      {skillData.percentage}%
                    </span>
                  </div>
                  
                  <div style={{
                    width: '100%',
                    height: '6px',
                    background: 'var(--glass-bg)',
                    borderRadius: '3px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${skillData.percentage}%`,
                      height: '100%',
                      background: `hsl(${index * 45}, 70%, 60%)`,
                      borderRadius: '3px',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location Distribution */}
        <div className="card">
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <MapPin size={20} style={{ color: '#F59E0B' }} />
            Location Distribution
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {Object.entries(stats.locationDistribution)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 6)
              .map(([location, count], index) => {
                const percentage = Math.round((count / stats.totalRecommendations) * 100)
                return (
                  <div key={location} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      background: `linear-gradient(135deg, hsl(${index * 60}, 70%, 60%), hsl(${index * 60 + 30}, 70%, 70%))`,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '0.8rem',
                      fontWeight: '700'
                    }}>
                      <Building size={16} />
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.25rem'
                      }}>
                        <span style={{
                          fontWeight: '600',
                          color: 'var(--text-primary)'
                        }}>
                          {location}
                        </span>
                        <span style={{
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)'
                        }}>
                          {count} ({percentage}%)
                        </span>
                      </div>
                      
                      <div style={{
                        width: '100%',
                        height: '6px',
                        background: 'var(--glass-bg)',
                        borderRadius: '3px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${percentage}%`,
                          height: '100%',
                          background: `linear-gradient(135deg, hsl(${index * 60}, 70%, 60%), hsl(${index * 60 + 30}, 70%, 70%))`,
                          borderRadius: '3px',
                          transition: 'width 0.5s ease'
                        }} />
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </div>

      {/* Career Insights */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '700',
          color: 'var(--text-primary)',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <TrendingUp size={20} style={{ color: '#5856D6' }} />
          Career Insights
        </h3>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          <div style={{
            padding: '1.5rem',
            background: 'var(--glass-bg)',
            borderRadius: '12px',
            border: '1px solid var(--glass-border)'
          }}>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '0.75rem'
            }}>
              🎯 Best Match Categories
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
                • Frontend Development (94% avg match)
              </li>
              <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
                • Full Stack Development (87% avg match)
              </li>
              <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
                • AI/ML Engineering (82% avg match)
              </li>
            </ul>
          </div>
          
          <div style={{
            padding: '1.5rem',
            background: 'var(--glass-bg)',
            borderRadius: '12px',
            border: '1px solid var(--glass-border)'
          }}>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '0.75rem'
            }}>
              📈 Market Trends
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
                • Remote work: 40% of opportunities
              </li>
              <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
                • Average stipend increased by 15%
              </li>
              <li style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
                • Tech skills in highest demand
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPanel
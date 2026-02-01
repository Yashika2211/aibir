import { useState } from 'react'
import { BookOpen, Lightbulb, Target, TrendingUp, Award, Users, MessageCircle, ExternalLink } from 'lucide-react'

function CareerGuidance({ studentProfile, matchingInsights }) {
  const [activeTab, setActiveTab] = useState('roadmap')

  const careerRoadmap = [
    {
      phase: "Foundation Building",
      duration: "0-3 months",
      skills: ["HTML/CSS", "JavaScript Fundamentals", "Git/GitHub", "Responsive Design"],
      projects: ["Personal Portfolio", "Landing Pages", "Simple Web Apps"],
      resources: ["FreeCodeCamp", "MDN Web Docs", "JavaScript.info"],
      color: "#667eea"
    },
    {
      phase: "Framework Mastery",
      duration: "3-6 months", 
      skills: ["React.js", "State Management", "API Integration", "Testing"],
      projects: ["Todo App", "Weather App", "E-commerce Frontend"],
      resources: ["React Documentation", "Udemy Courses", "YouTube Tutorials"],
      color: "#f093fb"
    },
    {
      phase: "Advanced Development",
      duration: "6-12 months",
      skills: ["TypeScript", "Next.js", "Backend Basics", "Database Design"],
      projects: ["Full Stack App", "Real-time Chat", "Blog Platform"],
      resources: ["TypeScript Handbook", "Next.js Docs", "Node.js Guides"],
      color: "#4facfe"
    },
    {
      phase: "Professional Ready",
      duration: "12+ months",
      skills: ["System Design", "DevOps", "Performance Optimization", "Team Collaboration"],
      projects: ["Production Apps", "Open Source Contributions", "Team Projects"],
      resources: ["System Design Primer", "AWS Documentation", "Tech Blogs"],
      color: "#43e97b"
    }
  ]

  const skillRecommendations = [
    {
      category: "High Priority",
      skills: ["TypeScript", "Node.js", "Docker"],
      reason: "Most demanded in your target roles",
      timeToLearn: "2-3 months",
      difficulty: "Medium",
      color: "#EF4444"
    },
    {
      category: "Medium Priority", 
      skills: ["AWS", "MongoDB", "GraphQL"],
      reason: "Valuable for full-stack positions",
      timeToLearn: "3-4 months",
      difficulty: "Medium-Hard",
      color: "#F59E0B"
    },
    {
      category: "Nice to Have",
      skills: ["React Native", "Python", "Machine Learning"],
      reason: "Expands career opportunities",
      timeToLearn: "4-6 months",
      difficulty: "Hard",
      color: "#10B981"
    }
  ]

  const interviewTips = [
    {
      category: "Technical Preparation",
      tips: [
        "Practice coding problems on LeetCode/HackerRank",
        "Build projects that showcase your skills",
        "Understand React lifecycle and hooks deeply",
        "Learn system design basics"
      ]
    },
    {
      category: "Behavioral Questions",
      tips: [
        "Prepare STAR method responses",
        "Research the company culture",
        "Practice explaining your projects clearly",
        "Show enthusiasm for learning"
      ]
    },
    {
      category: "Portfolio Tips",
      tips: [
        "Deploy projects with live demos",
        "Write clear README files",
        "Show code quality and best practices",
        "Include responsive design examples"
      ]
    }
  ]

  const TabButton = ({ id, label, icon: Icon, active, onClick }) => (
    <button
      onClick={() => onClick(id)}
      style={{
        padding: '0.75rem 1.5rem',
        borderRadius: '50px',
        border: '1px solid var(--glass-border)',
        background: active ? 'var(--primary-gradient)' : 'var(--glass-bg)',
        color: active ? 'white' : 'var(--text-primary)',
        fontSize: '0.9rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}
    >
      <Icon size={16} />
      {label}
    </button>
  )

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
          🎯 Career Guidance
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '1.1rem'
        }}>
          Personalized roadmap to achieve your career goals
        </p>
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        <TabButton
          id="roadmap"
          label="Learning Roadmap"
          icon={Target}
          active={activeTab === 'roadmap'}
          onClick={setActiveTab}
        />
        <TabButton
          id="skills"
          label="Skill Recommendations"
          icon={Award}
          active={activeTab === 'skills'}
          onClick={setActiveTab}
        />
        <TabButton
          id="interview"
          label="Interview Prep"
          icon={MessageCircle}
          active={activeTab === 'interview'}
          onClick={setActiveTab}
        />
        <TabButton
          id="resources"
          label="Learning Resources"
          icon={BookOpen}
          active={activeTab === 'resources'}
          onClick={setActiveTab}
        />
      </div>

      {/* Tab Content */}
      {activeTab === 'roadmap' && (
        <div>
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              📚 Your Personalized Learning Roadmap
            </h3>
            <p style={{
              color: 'var(--text-secondary)',
              marginBottom: '2rem'
            }}>
              Based on your current skills and target roles, here's a structured path to advance your career.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gap: '2rem'
          }}>
            {careerRoadmap.map((phase, index) => (
              <div
                key={phase.phase}
                className="card"
                style={{
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: phase.color
                }} />
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr',
                  gap: '2rem',
                  alignItems: 'start'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: phase.color,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '1.5rem',
                    fontWeight: '800'
                  }}>
                    {index + 1}
                  </div>
                  
                  <div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}>
                      <h4 style={{
                        fontSize: '1.3rem',
                        fontWeight: '700',
                        color: 'var(--text-primary)'
                      }}>
                        {phase.phase}
                      </h4>
                      <span style={{
                        background: 'var(--glass-bg)',
                        padding: '0.5rem 1rem',
                        borderRadius: '50px',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        color: 'var(--text-primary)'
                      }}>
                        {phase.duration}
                      </span>
                    </div>
                    
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                      gap: '1.5rem'
                    }}>
                      <div>
                        <h5 style={{
                          fontSize: '1rem',
                          fontWeight: '700',
                          color: 'var(--text-primary)',
                          marginBottom: '0.75rem'
                        }}>
                          🎯 Skills to Learn
                        </h5>
                        <div style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.5rem'
                        }}>
                          {phase.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              style={{
                                background: `${phase.color}20`,
                                color: phase.color,
                                padding: '0.5rem 0.75rem',
                                borderRadius: '12px',
                                fontSize: '0.85rem',
                                fontWeight: '600',
                                border: `1px solid ${phase.color}40`
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h5 style={{
                          fontSize: '1rem',
                          fontWeight: '700',
                          color: 'var(--text-primary)',
                          marginBottom: '0.75rem'
                        }}>
                          🚀 Project Ideas
                        </h5>
                        <ul style={{
                          listStyle: 'none',
                          padding: 0,
                          margin: 0
                        }}>
                          {phase.projects.map((project, projectIndex) => (
                            <li
                              key={projectIndex}
                              style={{
                                padding: '0.25rem 0',
                                color: 'var(--text-secondary)',
                                fontSize: '0.9rem'
                              }}
                            >
                              • {project}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 style={{
                          fontSize: '1rem',
                          fontWeight: '700',
                          color: 'var(--text-primary)',
                          marginBottom: '0.75rem'
                        }}>
                          📚 Resources
                        </h5>
                        <ul style={{
                          listStyle: 'none',
                          padding: 0,
                          margin: 0
                        }}>
                          {phase.resources.map((resource, resourceIndex) => (
                            <li
                              key={resourceIndex}
                              style={{
                                padding: '0.25rem 0',
                                color: 'var(--text-secondary)',
                                fontSize: '0.9rem'
                              }}
                            >
                              • {resource}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'skills' && (
        <div style={{
          display: 'grid',
          gap: '2rem'
        }}>
          {skillRecommendations.map((category, index) => (
            <div key={category.category} className="card">
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: category.color
                }} />
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)'
                }}>
                  {category.category}
                </h3>
                <span style={{
                  background: 'var(--glass-bg)',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '50px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  color: 'var(--text-secondary)'
                }}>
                  {category.difficulty}
                </span>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
              }}>
                <div>
                  <h4 style={{
                    fontSize: '1rem',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    marginBottom: '0.75rem'
                  }}>
                    Skills to Focus On
                  </h4>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                  }}>
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        style={{
                          background: `${category.color}20`,
                          color: category.color,
                          padding: '0.5rem 1rem',
                          borderRadius: '50px',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          border: `1px solid ${category.color}40`
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 style={{
                    fontSize: '1rem',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    marginBottom: '0.75rem'
                  }}>
                    Why Learn These?
                  </h4>
                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.95rem',
                    lineHeight: '1.5',
                    marginBottom: '1rem'
                  }}>
                    {category.reason}
                  </p>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem'
                  }}>
                    <TrendingUp size={16} />
                    Estimated learning time: {category.timeToLearn}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'interview' && (
        <div style={{
          display: 'grid',
          gap: '2rem'
        }}>
          {interviewTips.map((section, index) => (
            <div key={section.category} className="card">
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: 'var(--text-primary)',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <MessageCircle size={20} style={{ color: '#5856D6' }} />
                {section.category}
              </h3>
              
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {section.tips.map((tip, tipIndex) => (
                  <div
                    key={tipIndex}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1rem',
                      padding: '1rem',
                      background: 'var(--glass-bg)',
                      borderRadius: '12px',
                      border: '1px solid var(--glass-border)'
                    }}
                  >
                    <div style={{
                      width: '24px',
                      height: '24px',
                      background: '#5856D6',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      flexShrink: 0
                    }}>
                      {tipIndex + 1}
                    </div>
                    <p style={{
                      color: 'var(--text-primary)',
                      fontSize: '0.95rem',
                      lineHeight: '1.5',
                      margin: 0
                    }}>
                      {tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="card">
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '2rem'
          }}>
            📚 Curated Learning Resources
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                category: "Free Courses",
                resources: [
                  { name: "FreeCodeCamp", url: "#", type: "Interactive" },
                  { name: "Codecademy", url: "#", type: "Interactive" },
                  { name: "MDN Web Docs", url: "#", type: "Documentation" },
                  { name: "JavaScript.info", url: "#", type: "Tutorial" }
                ]
              },
              {
                category: "Paid Courses",
                resources: [
                  { name: "Udemy React Course", url: "#", type: "Video" },
                  { name: "Pluralsight", url: "#", type: "Platform" },
                  { name: "Frontend Masters", url: "#", type: "Advanced" },
                  { name: "Egghead.io", url: "#", type: "Short Videos" }
                ]
              },
              {
                category: "Practice Platforms",
                resources: [
                  { name: "LeetCode", url: "#", type: "Coding" },
                  { name: "HackerRank", url: "#", type: "Challenges" },
                  { name: "Codewars", url: "#", type: "Kata" },
                  { name: "Frontend Mentor", url: "#", type: "Projects" }
                ]
              }
            ].map((section, index) => (
              <div key={section.category}>
                <h4 style={{
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  marginBottom: '1rem'
                }}>
                  {section.category}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {section.resources.map((resource, resourceIndex) => (
                    <a
                      key={resourceIndex}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.75rem 1rem',
                        background: 'var(--glass-bg)',
                        borderRadius: '8px',
                        border: '1px solid var(--glass-border)',
                        textDecoration: 'none',
                        color: 'var(--text-primary)',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'var(--surface-elevated)'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'var(--glass-bg)'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                          {resource.name}
                        </div>
                        <div style={{
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)'
                        }}>
                          {resource.type}
                        </div>
                      </div>
                      <ExternalLink size={16} style={{ color: 'var(--text-secondary)' }} />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CareerGuidance
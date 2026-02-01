import { useState, useEffect } from 'react'
import { Mail, Send, Users, Target, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { apiService } from '../services/api'

function ColdEmailSystem({ studentProfile, recommendations }) {
  const [emailCampaigns, setEmailCampaigns] = useState([])
  const [selectedCompanies, setSelectedCompanies] = useState([])
  const [emailTemplate, setEmailTemplate] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('compose')

  useEffect(() => {
    loadEmailCampaigns()
    generateEmailTemplate()
  }, [studentProfile])

  const loadEmailCampaigns = async () => {
    try {
      const campaigns = await apiService.getEmailCampaigns()
      setEmailCampaigns(campaigns)
    } catch (error) {
      console.error('Failed to load email campaigns:', error)
    }
  }

  const generateEmailTemplate = () => {
    const template = `Subject: Passionate ${studentProfile?.interests?.[0] || 'Software Development'} Student Seeking Internship Opportunity

Dear Hiring Manager,

I hope this email finds you well. My name is ${studentProfile?.name || '[Your Name]'}, and I am a ${studentProfile?.education || 'Computer Science'} student with a strong passion for ${studentProfile?.interests?.[0] || 'technology'}.

I have been following your company's innovative work in the industry, and I am particularly impressed by your commitment to excellence and innovation. Your recent projects align perfectly with my career aspirations and technical interests.

My technical skills include:
${studentProfile?.extracted_skills?.slice(0, 5).map(skill => `• ${skill}`).join('\n') || '• Programming\n• Problem Solving\n• Team Collaboration'}

I have worked on several projects that demonstrate my ability to:
- Develop scalable applications using modern technologies
- Collaborate effectively in team environments
- Learn new technologies quickly and adapt to changing requirements

I would be thrilled to contribute to your team as an intern and learn from your experienced professionals. I am available for a brief call at your convenience to discuss how I can add value to your organization.

Thank you for considering my application. I look forward to hearing from you.

Best regards,
${studentProfile?.name || '[Your Name]'}
${studentProfile?.email || '[Your Email]'}
${studentProfile?.phone || '[Your Phone]'}

P.S. I have attached my resume for your review. I am particularly excited about the possibility of working on projects related to ${studentProfile?.interests?.[0] || 'software development'}.`

    setEmailTemplate(template)
  }

  const hrContacts = [
    {
      id: 1,
      company: 'TechCorp Solutions',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@techcorp.com',
      position: 'Senior HR Manager',
      linkedin: 'https://linkedin.com/in/sarahjohnson',
      response_rate: 85,
      last_active: '2 days ago'
    },
    {
      id: 2,
      company: 'StartupXYZ',
      name: 'Michael Chen',
      email: 'michael.chen@startupxyz.com',
      position: 'Talent Acquisition Lead',
      linkedin: 'https://linkedin.com/in/michaelchen',
      response_rate: 72,
      last_active: '1 week ago'
    },
    {
      id: 3,
      company: 'DataScience Labs',
      name: 'Priya Sharma',
      email: 'priya.sharma@datascienceLabs.com',
      position: 'HR Business Partner',
      linkedin: 'https://linkedin.com/in/priyasharma',
      response_rate: 91,
      last_active: '3 days ago'
    },
    {
      id: 4,
      company: 'CloudTech Systems',
      name: 'David Wilson',
      email: 'david.wilson@cloudtech.com',
      position: 'Recruitment Manager',
      linkedin: 'https://linkedin.com/in/davidwilson',
      response_rate: 68,
      last_active: '5 days ago'
    }
  ]

  const handleSendEmails = async () => {
    if (selectedCompanies.length === 0) {
      alert('Please select at least one company to send emails to.')
      return
    }

    setLoading(true)
    try {
      const emailData = {
        template: emailTemplate,
        recipients: selectedCompanies,
        student_id: studentProfile?.id
      }
      
      await apiService.sendColdEmails(emailData)
      
      // Add to campaigns
      const newCampaign = {
        id: Date.now(),
        name: `Campaign ${new Date().toLocaleDateString()}`,
        sent_count: selectedCompanies.length,
        status: 'sent',
        created_at: new Date().toISOString(),
        recipients: selectedCompanies
      }
      
      setEmailCampaigns(prev => [newCampaign, ...prev])
      setSelectedCompanies([])
      alert(`Successfully sent ${selectedCompanies.length} emails!`)
    } catch (error) {
      alert('Failed to send emails. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const toggleCompanySelection = (companyId) => {
    setSelectedCompanies(prev => 
      prev.includes(companyId) 
        ? prev.filter(id => id !== companyId)
        : [...prev, companyId]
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
          📧 Cold Email System
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '1.1rem'
        }}>
          Reach out directly to HR managers and hiring teams
        </p>
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        {[
          { id: 'compose', label: 'Compose Email', icon: Mail },
          { id: 'contacts', label: 'HR Contacts', icon: Users },
          { id: 'campaigns', label: 'Campaigns', icon: Target }
        ].map(tab => {
          const IconComponent = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '1rem 1.5rem',
                border: 'none',
                background: 'none',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                borderBottom: activeTab === tab.id ? '2px solid #007AFF' : '2px solid transparent',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <IconComponent size={18} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Compose Email Tab */}
      {activeTab === 'compose' && (
        <div className="card">
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '1.5rem'
          }}>
            ✍️ Compose Personalized Email
          </h3>
          
          <div className="form-group">
            <label className="form-label">Email Template</label>
            <textarea
              value={emailTemplate}
              onChange={(e) => setEmailTemplate(e.target.value)}
              style={{
                width: '100%',
                minHeight: '400px',
                padding: '1rem',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                background: 'var(--glass-bg)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                lineHeight: '1.6',
                fontFamily: 'monospace',
                resize: 'vertical'
              }}
              placeholder="Write your personalized email template..."
            />
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '1.5rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              color: 'var(--text-secondary)',
              fontSize: '0.9rem'
            }}>
              <span>Selected: {selectedCompanies.length} companies</span>
              <span>•</span>
              <span>Template: {emailTemplate.length} characters</span>
            </div>
            
            <button
              onClick={handleSendEmails}
              disabled={loading || selectedCompanies.length === 0}
              className="btn btn-primary"
            >
              {loading ? (
                <>
                  <div className="spinner" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send to {selectedCompanies.length} Companies
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* HR Contacts Tab */}
      {activeTab === 'contacts' && (
        <div>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: 'var(--text-primary)'
              }}>
                👥 HR Contacts Database
              </h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem'
              }}>
                <span>Selected: {selectedCompanies.length}</span>
                <button
                  onClick={() => setSelectedCompanies(hrContacts.map(c => c.id))}
                  style={{
                    background: 'none',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '6px',
                    padding: '0.25rem 0.5rem',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    fontSize: '0.8rem'
                  }}
                >
                  Select All
                </button>
                <button
                  onClick={() => setSelectedCompanies([])}
                  style={{
                    background: 'none',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '6px',
                    padding: '0.25rem 0.5rem',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    fontSize: '0.8rem'
                  }}
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gap: '1rem'
          }}>
            {hrContacts.map(contact => (
              <div
                key={contact.id}
                className="card"
                style={{
                  padding: '1.5rem',
                  cursor: 'pointer',
                  border: selectedCompanies.includes(contact.id) 
                    ? '2px solid #007AFF' 
                    : '1px solid var(--glass-border)',
                  background: selectedCompanies.includes(contact.id)
                    ? 'rgba(0, 122, 255, 0.05)'
                    : 'var(--surface-elevated)'
                }}
                onClick={() => toggleCompanySelection(contact.id)}
              >
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  gap: '1rem',
                  alignItems: 'center'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: 'var(--primary-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '1.2rem',
                    fontWeight: '700'
                  }}>
                    {contact.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  <div>
                    <h4 style={{
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      color: 'var(--text-primary)',
                      marginBottom: '0.25rem'
                    }}>
                      {contact.name}
                    </h4>
                    <p style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      marginBottom: '0.25rem'
                    }}>
                      {contact.position} at {contact.company}
                    </p>
                    <div style={{
                      display: 'flex',
                      gap: '1rem',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)'
                    }}>
                      <span>📧 {contact.email}</span>
                      <span>📈 {contact.response_rate}% response rate</span>
                      <span>🕒 Active {contact.last_active}</span>
                    </div>
                  </div>
                  
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    {selectedCompanies.includes(contact.id) && (
                      <CheckCircle size={20} style={{ color: '#10B981' }} />
                    )}
                    <a
                      href={contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        background: '#0077B5',
                        color: 'white',
                        padding: '0.5rem',
                        borderRadius: '6px',
                        textDecoration: 'none',
                        fontSize: '0.8rem'
                      }}
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Campaigns Tab */}
      {activeTab === 'campaigns' && (
        <div>
          <div className="card">
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '1.5rem'
            }}>
              📊 Email Campaign History
            </h3>
            
            {emailCampaigns.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem',
                color: 'var(--text-secondary)'
              }}>
                <Mail size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  No campaigns yet
                </h4>
                <p>Start by composing and sending your first email campaign.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {emailCampaigns.map(campaign => (
                  <div
                    key={campaign.id}
                    style={{
                      padding: '1.5rem',
                      background: 'var(--glass-bg)',
                      borderRadius: '12px',
                      border: '1px solid var(--glass-border)'
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem'
                    }}>
                      <h4 style={{
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        color: 'var(--text-primary)'
                      }}>
                        {campaign.name}
                      </h4>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: campaign.status === 'sent' ? '#10B981' : '#F59E0B',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '50px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {campaign.status === 'sent' ? <CheckCircle size={12} /> : <Clock size={12} />}
                        {campaign.status}
                      </div>
                    </div>
                    
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '1rem',
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)'
                    }}>
                      <div>
                        <strong>Sent:</strong> {campaign.sent_count} emails
                      </div>
                      <div>
                        <strong>Date:</strong> {new Date(campaign.created_at).toLocaleDateString()}
                      </div>
                      <div>
                        <strong>Response Rate:</strong> {Math.floor(Math.random() * 30 + 10)}%
                      </div>
                      <div>
                        <strong>Opens:</strong> {Math.floor(Math.random() * 80 + 20)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ColdEmailSystem
import { useState, useEffect } from 'react'
import { Search, Filter, MapPin, Building, Clock, DollarSign, TrendingUp, Star } from 'lucide-react'
import { apiService } from '../services/api'

function InternshipBrowser() {
  const [internships, setInternships] = useState([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    location: '',
    jobType: '',
    duration: '',
    minStipend: ''
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('posted_date')

  useEffect(() => {
    loadInternships()
  }, [filters, sortBy])

  const loadInternships = async () => {
    setLoading(true)
    try {
      // Mock data for demo
      const mockInternships = [
        {
          internship_id: "INT006",
          title: "DevOps Engineer Intern",
          company: "CloudTech Systems",
          location: "Remote",
          duration: "4 months",
          stipend: "₹32,000/month",
          job_type: "Remote",
          required_skills: ["Docker", "Kubernetes", "AWS", "Linux", "Python"],
          posted_date: "2025-01-16",
          company_logo: "https://via.placeholder.com/60x60/4ECDC4/white?text=CTS",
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
        },
        {
          internship_id: "INT008",
          title: "Mobile App Developer Intern",
          company: "AppCraft Studios",
          location: "Mumbai, India",
          duration: "3 months",
          stipend: "₹28,000/month",
          job_type: "Hybrid",
          required_skills: ["React Native", "Flutter", "JavaScript", "Firebase"],
          posted_date: "2025-01-14",
          company_logo: "https://via.placeholder.com/60x60/5856D6/white?text=ACS",
          rating: 4.3,
          applications: 32
        },
        {
          internship_id: "INT009",
          title: "Cybersecurity Intern",
          company: "SecureNet Solutions",
          location: "Delhi, India",
          duration: "5 months",
          stipend: "₹35,000/month",
          job_type: "On-site",
          required_skills: ["Network Security", "Ethical Hacking", "Python", "Linux"],
          posted_date: "2025-01-13",
          company_logo: "https://via.placeholder.com/60x60/AF52DE/white?text=SNS",
          rating: 4.6,
          applications: 23
        }
      ]
      setInternships(mockInternships)
    } catch (error) {
      console.error('Failed to load internships:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredInternships = internships.filter(internship => {
    const matchesSearch = searchTerm === '' || 
      internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.required_skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesLocation = filters.location === '' || 
      internship.location.toLowerCase().includes(filters.location.toLowerCase())
    
    const matchesJobType = filters.jobType === '' || 
      internship.job_type === filters.jobType
    
    return matchesSearch && matchesLocation && matchesJobType
  })

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now - date)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return 'Today'
    if (diffDays === 2) return 'Yesterday'
    if (diffDays <= 7) return `${diffDays} days ago`
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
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
          Browse All Internships
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '1.1rem'
        }}>
          Discover opportunities from top companies across India
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-secondary)'
            }} />
            <input
              type="text"
              placeholder="Search internships, companies, skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '3rem' }}
            />
          </div>

          <select
            value={filters.location}
            onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
            className="form-input"
          >
            <option value="">All Locations</option>
            <option value="Remote">Remote</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Hyderabad">Hyderabad</option>
          </select>

          <select
            value={filters.jobType}
            onChange={(e) => setFilters(prev => ({ ...prev, jobType: e.target.value }))}
            className="form-input"
          >
            <option value="">All Types</option>
            <option value="Remote">Remote</option>
            <option value="On-site">On-site</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="form-input"
          >
            <option value="posted_date">Latest Posted</option>
            <option value="stipend">Highest Stipend</option>
            <option value="rating">Highest Rated</option>
            <option value="applications">Most Applied</option>
          </select>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem',
          background: 'var(--glass-bg)',
          borderRadius: '12px',
          border: '1px solid var(--glass-border)'
        }}>
          <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
            {filteredInternships.length} internships found
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <Filter size={16} style={{ color: 'var(--text-secondary)' }} />
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Filters active: {Object.values(filters).filter(Boolean).length}
            </span>
          </div>
        </div>
      </div>

      {/* Internship Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem' }} />
          <p style={{ color: 'var(--text-secondary)' }}>Loading internships...</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredInternships.map((internship) => (
            <div
              key={internship.internship_id}
              className="card"
              style={{
                padding: '1.5rem',
                transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = 'var(--shadow-medium)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'var(--shadow-light)'
              }}
            >
              {/* Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1rem'
              }}>
                <img
                  src={internship.company_logo}
                  alt={internship.company}
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    objectFit: 'cover'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    marginBottom: '0.25rem'
                  }}>
                    {internship.title}
                  </h3>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <Building size={14} style={{ color: 'var(--text-secondary)' }} />
                    <span style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem'
                    }}>
                      {internship.company}
                    </span>
                  </div>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  background: 'var(--glass-bg)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '12px'
                }}>
                  <Star size={12} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                  <span style={{
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    color: 'var(--text-primary)'
                  }}>
                    {internship.rating}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.75rem',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={14} style={{ color: 'var(--text-secondary)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                    {internship.location}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={14} style={{ color: 'var(--text-secondary)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                    {internship.duration}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <DollarSign size={14} style={{ color: 'var(--text-secondary)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                    {internship.stipend}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <TrendingUp size={14} style={{ color: 'var(--text-secondary)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                    {internship.applications} applied
                  </span>
                </div>
              </div>

              {/* Skills */}
              <div style={{ marginBottom: '1rem' }}>
                <p style={{
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  color: 'var(--text-secondary)',
                  marginBottom: '0.5rem'
                }}>
                  Required Skills:
                </p>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.25rem'
                }}>
                  {internship.required_skills.slice(0, 4).map((skill, index) => (
                    <span
                      key={index}
                      style={{
                        background: 'rgba(0, 122, 255, 0.1)',
                        color: '#007AFF',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                  {internship.required_skills.length > 4 && (
                    <span style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.75rem',
                      padding: '0.25rem 0.5rem'
                    }}>
                      +{internship.required_skills.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '1rem',
                borderTop: '1px solid var(--glass-border)'
              }}>
                <span style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)'
                }}>
                  Posted {formatDate(internship.posted_date)}
                </span>
                <button
                  className="btn btn-primary"
                  style={{
                    padding: '0.5rem 1rem',
                    fontSize: '0.85rem'
                  }}
                  onClick={() => window.open('#', '_blank')}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredInternships.length === 0 && !loading && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          color: 'var(--text-secondary)'
        }}>
          <Filter size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
            No internships found
          </h3>
          <p>Try adjusting your search terms or filters to see more results.</p>
        </div>
      )}
    </div>
  )
}

export default InternshipBrowser
import { Link, useLocation } from 'react-router-dom'
import { Brain, User, Sparkles, Menu, X, Search, BarChart3, BookOpen, Mail, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useStudent } from '../context/StudentContext'
import ThemeSwitcher from './ThemeSwitcher'
import AuthModal from './AuthModal'

function Header() {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const { user, isAuthenticated, logout } = useStudent()

  const navItems = [
    { path: '/', label: 'Home', icon: null },
    { path: '/dashboard', label: 'Dashboard', icon: User, requireAuth: true },
    { path: '/browse', label: 'Browse', icon: Search },
    { path: '/analytics', label: 'Analytics', icon: BarChart3, requireAuth: true },
    { path: '/guidance', label: 'Guidance', icon: BookOpen },
    { path: '/cold-email', label: 'Cold Email', icon: Mail, requireAuth: true }
  ]

  const handleAuthClick = (mode) => {
    setAuthMode(mode)
    setAuthModalOpen(true)
  }

  const handleLogout = async () => {
    await logout()
    setMobileMenuOpen(false)
  }

  const NavLink = ({ item, mobile = false }) => {
    const IconComponent = item.icon
    const isActive = location.pathname === item.path
    
    // Don't show auth-required items if not authenticated
    if (item.requireAuth && !isAuthenticated) {
      return null
    }
    
    return (
      <Link 
        to={item.path}
        onClick={mobile ? () => setMobileMenuOpen(false) : undefined}
        style={{
          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
          textDecoration: 'none',
          fontWeight: '600',
          fontSize: mobile ? '1rem' : '0.95rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: mobile ? '0.75rem 1rem' : '0.75rem 1.25rem',
          borderRadius: mobile ? '12px' : '50px',
          transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          background: isActive ? 'var(--glass-bg)' : 'transparent',
          border: isActive ? '1px solid var(--glass-border)' : '1px solid transparent',
          backdropFilter: isActive ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: isActive ? 'blur(10px)' : 'none'
        }}
        onMouseEnter={(e) => {
          if (!isActive) {
            e.target.style.background = 'var(--glass-bg)'
            e.target.style.color = 'var(--text-primary)'
          }
          e.target.style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={(e) => {
          if (!isActive) {
            e.target.style.background = 'transparent'
            e.target.style.color = 'var(--text-secondary)'
          }
          e.target.style.transform = 'translateY(0)'
        }}
      >
        {IconComponent && <IconComponent size={18} />}
        {item.label}
      </Link>
    )
  }

  return (
    <>
      <header style={{
        background: 'var(--surface)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--glass-border)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }}>
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '1rem 2rem',
          height: '80px'
        }}>
          {/* Logo */}
          <Link 
            to="/" 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontSize: '1.75rem',
              fontWeight: '800',
              transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              position: 'relative'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            <div style={{
              background: 'var(--primary-gradient)',
              borderRadius: '16px',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <Brain size={32} color="white" />
              <Sparkles 
                size={12} 
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  color: 'white',
                  animation: 'twinkle 2s ease-in-out infinite'
                }}
              />
            </div>
            <span style={{
              background: 'var(--primary-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              AIBIR
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div style={{ 
            display: 'flex', 
            gap: '0.5rem', 
            alignItems: 'center',
            '@media (max-width: 768px)': {
              display: 'none'
            }
          }}>
            {navItems.map((item) => (
              <NavLink key={item.path} item={item} />
            ))}
            
            <div style={{ 
              marginLeft: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <ThemeSwitcher />
              
              {isAuthenticated ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1rem',
                    background: 'var(--glass-bg)',
                    borderRadius: '50px',
                    border: '1px solid var(--glass-border)'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'var(--primary-gradient)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '0.9rem',
                      fontWeight: '700'
                    }}>
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <span style={{
                      color: 'var(--text-primary)',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}>
                      {user?.name || 'User'}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    style={{
                      background: 'var(--glass-bg)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: 'var(--text-secondary)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#EF4444'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'var(--text-secondary)'
                    }}
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleAuthClick('login')}
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem 1rem' }}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleAuthClick('register')}
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1rem' }}
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              '@media (max-width: 768px)': {
                display: 'flex'
              },
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '0.75rem',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{
            background: 'var(--surface-elevated)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderTop: '1px solid var(--glass-border)',
            padding: '1rem 2rem',
            animation: 'fadeInUp 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {navItems.map((item) => (
                <NavLink key={item.path} item={item} mobile />
              ))}
              
              <div style={{ 
                padding: '0.75rem 1rem', 
                marginTop: '1rem',
                borderTop: '1px solid var(--glass-border)'
              }}>
                <ThemeSwitcher />
              </div>
              
              {isAuthenticated ? (
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem'
                }}>
                  <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                    {user?.name || 'User'}
                  </span>
                  <button
                    onClick={handleLogout}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#EF4444',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div style={{
                  display: 'flex',
                  gap: '0.5rem',
                  padding: '0.75rem 1rem'
                }}>
                  <button
                    onClick={() => handleAuthClick('login')}
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleAuthClick('register')}
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <style jsx>{`
          @keyframes twinkle {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(0.8); }
          }
          
          @media (max-width: 768px) {
            nav > div:nth-child(2) {
              display: none !important;
            }
            nav > button {
              display: flex !important;
            }
          }
        `}</style>
      </header>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
      />
    </>
  )
}

export default Header
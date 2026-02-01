import { useState, useEffect } from 'react'
import { Sun, Moon, Zap, Waves, Palette } from 'lucide-react'

const themes = [
  { id: 'light', name: 'Light', icon: Sun, color: '#007AFF' },
  { id: 'dark', name: 'Dark', icon: Moon, color: '#0A84FF' },
  { id: 'neon', name: 'Neon', icon: Zap, color: '#00F5FF' },
  { id: 'ocean', name: 'Ocean', icon: Waves, color: '#667eea' }
]

function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState('light')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('aibir-theme') || 'light'
    setCurrentTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const switchTheme = (themeId) => {
    setCurrentTheme(themeId)
    document.documentElement.setAttribute('data-theme', themeId)
    localStorage.setItem('aibir-theme', themeId)
    setIsOpen(false)
    
    // Add a subtle animation effect
    document.body.style.transform = 'scale(0.99)'
    setTimeout(() => {
      document.body.style.transform = 'scale(1)'
    }, 150)
  }

  const currentThemeData = themes.find(t => t.id === currentTheme)

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)',
          borderRadius: '50px',
          padding: '0.75rem',
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--text-primary)',
          fontSize: '0.9rem',
          fontWeight: '600'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.05)'
          e.target.style.boxShadow = 'var(--shadow-medium)'
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)'
          e.target.style.boxShadow = 'none'
        }}
      >
        <currentThemeData.icon size={18} />
        <span style={{ display: window.innerWidth > 768 ? 'block' : 'none' }}>
          {currentThemeData.name}
        </span>
        <Palette size={16} style={{ opacity: 0.7 }} />
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          marginTop: '0.5rem',
          background: 'var(--surface-elevated)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)',
          borderRadius: '16px',
          padding: '0.5rem',
          minWidth: '200px',
          boxShadow: 'var(--shadow-heavy)',
          animation: 'fadeInScale 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          zIndex: 1000
        }}>
          {themes.map((theme) => {
            const IconComponent = theme.icon
            return (
              <button
                key={theme.id}
                onClick={() => switchTheme(theme.id)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: 'none',
                  background: currentTheme === theme.id ? 'var(--glass-bg)' : 'transparent',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  fontWeight: '500',
                  marginBottom: '0.25rem'
                }}
                onMouseEnter={(e) => {
                  if (currentTheme !== theme.id) {
                    e.target.style.background = 'var(--glass-bg)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentTheme !== theme.id) {
                    e.target.style.background = 'transparent'
                  }
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: theme.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <IconComponent size={16} />
                </div>
                <span>{theme.name}</span>
                {currentTheme === theme.id && (
                  <div style={{
                    marginLeft: 'auto',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: theme.color
                  }} />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ThemeSwitcher
import { AlertCircle, X } from 'lucide-react'

function ErrorMessage({ error, onClose }) {
  if (!error) return null

  return (
    <div style={{
      background: '#fef2f2',
      border: '1px solid #fecaca',
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    }}>
      <AlertCircle size={20} style={{ color: '#dc2626', flexShrink: 0 }} />
      <p style={{ color: '#dc2626', flex: 1, margin: 0 }}>
        {error}
      </p>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#dc2626',
            cursor: 'pointer',
            padding: '0.25rem',
            borderRadius: '4px'
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
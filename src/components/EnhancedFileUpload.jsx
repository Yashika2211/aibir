import { useState, useRef, useCallback } from 'react'
import { Upload, FileText, File, Image, X, Check, AlertCircle } from 'lucide-react'

const ACCEPTED_TYPES = {
  'application/pdf': { icon: FileText, label: 'PDF', color: '#FF6B6B' },
  'application/msword': { icon: FileText, label: 'DOC', color: '#4ECDC4' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { icon: FileText, label: 'DOCX', color: '#4ECDC4' },
  'text/plain': { icon: File, label: 'TXT', color: '#95E1D3' },
  'image/jpeg': { icon: Image, label: 'JPG', color: '#A8E6CF' },
  'image/png': { icon: Image, label: 'PNG', color: '#A8E6CF' },
  'image/webp': { icon: Image, label: 'WEBP', color: '#A8E6CF' }
}

function EnhancedFileUpload({ onFileSelect, selectedFile, error }) {
  const [dragOver, setDragOver] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef(null)

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }, [])

  const handleFileSelect = (file) => {
    if (file && ACCEPTED_TYPES[file.type]) {
      // Simulate upload progress
      setUploadProgress(0)
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 10
        })
      }, 100)
      
      onFileSelect(file)
    } else {
      onFileSelect(null, 'Please select a supported file type (PDF, DOC, DOCX, TXT, JPG, PNG, WEBP)')
    }
  }

  const removeFile = () => {
    onFileSelect(null)
    setUploadProgress(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getFileIcon = (fileType) => {
    const fileInfo = ACCEPTED_TYPES[fileType]
    if (fileInfo) {
      const IconComponent = fileInfo.icon
      return <IconComponent size={24} style={{ color: fileInfo.color }} />
    }
    return <File size={24} style={{ color: '#86868b' }} />
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div style={{ width: '100%' }}>
      {!selectedFile ? (
        <div
          className={`upload-area ${dragOver ? 'dragover' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: `2px dashed ${dragOver ? 'var(--primary-gradient)' : 'var(--glass-border)'}`,
            borderRadius: '24px',
            padding: '3rem 2rem',
            textAlign: 'center',
            transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            cursor: 'pointer',
            background: dragOver ? 'var(--glass-bg)' : 'var(--surface)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 2rem',
              background: 'var(--primary-gradient)',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: dragOver ? 'bounce 0.6s ease-in-out' : 'none'
            }}>
              <Upload size={40} color="white" />
            </div>
            
            <h3 style={{ 
              fontSize: '1.5rem', 
              fontWeight: '700', 
              marginBottom: '1rem',
              color: 'var(--text-primary)'
            }}>
              Drop your resume here
            </h3>
            <p style={{ 
              color: 'var(--text-secondary)', 
              fontSize: '1.1rem',
              marginBottom: '2rem',
              lineHeight: '1.5'
            }}>
              or click to browse files from your device
            </p>
            
            {/* Supported file types */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2rem'
            }}>
              {Object.entries(ACCEPTED_TYPES).map(([type, info]) => (
                <div
                  key={type}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1rem',
                    background: 'var(--glass-bg)',
                    borderRadius: '50px',
                    border: '1px solid var(--glass-border)',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: 'var(--text-primary)'
                  }}
                >
                  <info.icon size={16} style={{ color: info.color }} />
                  {info.label}
                </div>
              ))}
            </div>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept={Object.keys(ACCEPTED_TYPES).join(',')}
            onChange={(e) => handleFileSelect(e.target.files[0])}
            style={{ display: 'none' }}
          />
        </div>
      ) : (
        <div style={{
          background: 'var(--surface-elevated)',
          borderRadius: '20px',
          padding: '2rem',
          border: '1px solid var(--glass-border)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {getFileIcon(selectedFile.type)}
              <div>
                <h4 style={{ 
                  fontSize: '1.1rem', 
                  fontWeight: '600',
                  color: 'var(--text-primary)',
                  marginBottom: '0.25rem'
                }}>
                  {selectedFile.name}
                </h4>
                <p style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '0.9rem' 
                }}>
                  {formatFileSize(selectedFile.size)} • {ACCEPTED_TYPES[selectedFile.type]?.label || 'Unknown'}
                </p>
              </div>
            </div>
            
            <button
              onClick={removeFile}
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
                transition: 'all 0.2s ease',
                color: 'var(--text-secondary)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#ff4757'
                e.target.style.color = 'white'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'var(--glass-bg)'
                e.target.style.color = 'var(--text-secondary)'
              }}
            >
              <X size={18} />
            </button>
          </div>
          
          {/* Upload Progress */}
          {uploadProgress > 0 && uploadProgress < 100 && (
            <div style={{ marginBottom: '1rem' }}>
              <div style={{
                width: '100%',
                height: '8px',
                background: 'var(--glass-bg)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${uploadProgress}%`,
                  height: '100%',
                  background: 'var(--primary-gradient)',
                  borderRadius: '4px',
                  transition: 'width 0.3s ease'
                }} />
              </div>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.875rem',
                marginTop: '0.5rem',
                textAlign: 'center'
              }}>
                Uploading... {uploadProgress}%
              </p>
            </div>
          )}
          
          {/* Success State */}
          {uploadProgress === 100 && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#10B981',
              fontSize: '0.9rem',
              fontWeight: '600'
            }}>
              <Check size={16} />
              File uploaded successfully
            </div>
          )}
        </div>
      )}
      
      {/* Error Message */}
      {error && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#EF4444'
        }}>
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            transform: translate3d(0, -8px, 0);
          }
          70% {
            transform: translate3d(0, -4px, 0);
          }
          90% {
            transform: translate3d(0, -2px, 0);
          }
        }
      `}</style>
    </div>
  )
}

export default EnhancedFileUpload
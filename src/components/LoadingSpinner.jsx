import { Brain, Sparkles, Zap, Target, Cpu } from 'lucide-react'
import { useState, useEffect } from 'react'

const AI_STEPS = [
  { icon: Brain, text: "Parsing resume content...", color: "#007AFF" },
  { icon: Cpu, text: "Analyzing skills & experience...", color: "#5856D6" },
  { icon: Target, text: "Matching with opportunities...", color: "#AF52DE" },
  { icon: Zap, text: "Generating recommendations...", color: "#FF6B6B" }
]

function LoadingSpinner({ message = "AI is analyzing your profile..." }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % AI_STEPS.length)
    }, 2000)

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 0
        return prev + 2
      })
    }, 100)

    return () => {
      clearInterval(stepInterval)
      clearInterval(progressInterval)
    }
  }, [])

  const currentStepData = AI_STEPS[currentStep]
  const StepIcon = currentStepData.icon

  return (
    <div className="card" style={{ 
      textAlign: 'center', 
      padding: '4rem 2rem',
      background: 'var(--surface-elevated)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid var(--glass-border)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background waves */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 20%, ${currentStepData.color}15 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, ${currentStepData.color}10 0%, transparent 50%)
        `,
        animation: 'waveAnimation 4s ease-in-out infinite',
        zIndex: 1
      }} />
      
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        gap: '3rem',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Main AI Brain Animation */}
        <div style={{ position: 'relative' }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${currentStepData.color} 0%, var(--primary-gradient) 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'aiPulse 2s ease-in-out infinite',
            boxShadow: `0 0 60px ${currentStepData.color}40`,
            position: 'relative'
          }}>
            <Brain size={60} color="white" />
            
            {/* Orbiting particles */}
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: '12px',
                  height: '12px',
                  background: 'white',
                  borderRadius: '50%',
                  top: '50%',
                  left: '50%',
                  transformOrigin: '0 0',
                  animation: `orbit 3s linear infinite ${i * 0.75}s`,
                  boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)'
                }}
              />
            ))}
          </div>
          
          {/* Floating step icons */}
          {AI_STEPS.map((step, index) => {
            const StepIconComponent = step.icon
            const angle = (index * 90) - 45
            const radius = 80
            const x = Math.cos(angle * Math.PI / 180) * radius
            const y = Math.sin(angle * Math.PI / 180) * radius
            
            return (
              <div
                key={index}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                  width: '40px',
                  height: '40px',
                  background: index === currentStep ? step.color : 'var(--glass-bg)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  border: `2px solid ${index === currentStep ? step.color : 'var(--glass-border)'}`,
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  animation: index === currentStep ? 'stepActive 0.5s ease-out' : 'none'
                }}
              >
                <StepIconComponent 
                  size={20} 
                  color={index === currentStep ? 'white' : 'var(--text-secondary)'} 
                />
              </div>
            )
          })}
        </div>
        
        {/* Progress and Status */}
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <h3 style={{ 
            fontSize: '1.75rem', 
            fontWeight: '800', 
            marginBottom: '1rem',
            background: `linear-gradient(135deg, ${currentStepData.color} 0%, var(--primary-gradient) 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            AI Processing
          </h3>
          
          <p style={{ 
            color: 'var(--text-primary)',
            fontSize: '1.2rem',
            fontWeight: '600',
            marginBottom: '2rem',
            minHeight: '1.5rem'
          }}>
            {currentStepData.text}
          </p>
          
          {/* Progress Bar */}
          <div style={{
            width: '100%',
            height: '8px',
            background: 'var(--glass-bg)',
            borderRadius: '4px',
            overflow: 'hidden',
            marginBottom: '1rem'
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              background: `linear-gradient(90deg, ${currentStepData.color} 0%, var(--primary-gradient) 100%)`,
              borderRadius: '4px',
              transition: 'width 0.1s ease',
              boxShadow: `0 0 10px ${currentStepData.color}60`
            }} />
          </div>
          
          {/* Processing dots */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.75rem',
            marginTop: '2rem'
          }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${currentStepData.color} 0%, var(--primary-gradient) 100%)`,
                  animation: `processingDots 1.5s ease-in-out infinite ${i * 0.2}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes aiPulse {
          0%, 100% { 
            transform: scale(1);
            filter: brightness(1);
          }
          50% { 
            transform: scale(1.05);
            filter: brightness(1.1);
          }
        }
        
        @keyframes orbit {
          0% { 
            transform: rotate(0deg) translateX(70px) rotate(0deg);
            opacity: 1;
          }
          100% { 
            transform: rotate(360deg) translateX(70px) rotate(-360deg);
            opacity: 1;
          }
        }
        
        @keyframes stepActive {
          0% { transform: scale(0.8); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes processingDots {
          0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1.2);
            opacity: 1;
          }
        }
        
        @keyframes waveAnimation {
          0%, 100% { 
            transform: translateY(0px) scale(1);
            opacity: 0.3;
          }
          50% { 
            transform: translateY(-10px) scale(1.02);
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  )
}

export default LoadingSpinner
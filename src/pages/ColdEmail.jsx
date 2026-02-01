import { useState, useEffect } from 'react'
import { useStudent } from '../context/StudentContext'
import ColdEmailSystem from '../components/ColdEmailSystem'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

function ColdEmail() {
  const { studentProfile, recommendations, loading, error } = useStudent()
  const [pageLoading, setPageLoading] = useState(true)

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => {
      setPageLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (pageLoading || loading) {
    return <LoadingSpinner message="Loading Cold Email System..." />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  return (
    <div className="page-container">
      <div className="container">
        <ColdEmailSystem 
          studentProfile={studentProfile} 
          recommendations={recommendations}
        />
      </div>
    </div>
  )
}

export default ColdEmail
import { useStudent } from '../context/StudentContext'
import AnalyticsPanel from '../components/AnalyticsPanel'

function Analytics() {
  const { recommendations, studentProfile } = useStudent()

  return (
    <div className="animate-fade-in-up">
      <AnalyticsPanel 
        recommendations={recommendations} 
        studentProfile={studentProfile}
      />
    </div>
  )
}

export default Analytics
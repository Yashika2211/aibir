import { useStudent } from '../context/StudentContext'
import CareerGuidance from '../components/CareerGuidance'

function Guidance() {
  const { studentProfile, matchingInsights } = useStudent()

  return (
    <div className="animate-fade-in-up">
      <CareerGuidance 
        studentProfile={studentProfile}
        matchingInsights={matchingInsights}
      />
    </div>
  )
}

export default Guidance
import { createContext, useContext, useReducer, useEffect } from 'react'
import { apiService } from '../services/api'

const StudentContext = createContext()

const initialState = {
  user: null,
  isAuthenticated: false,
  student: null,
  studentProfile: null,
  resume: null,
  recommendations: [],
  matchingInsights: null,
  appliedInternships: [],
  loading: false,
  error: null,
  uploadProgress: 0
}

function studentReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: null }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_USER':
      return { 
        ...state, 
        user: action.payload, 
        isAuthenticated: !!action.payload 
      }
    case 'SET_STUDENT':
      return { ...state, student: action.payload }
    case 'SET_STUDENT_PROFILE':
      return { ...state, studentProfile: action.payload }
    case 'SET_RESUME':
      return { ...state, resume: action.payload }
    case 'SET_RECOMMENDATIONS':
      return { 
        ...state, 
        recommendations: action.payload.recommendations || action.payload,
        matchingInsights: action.payload.matching_insights || null,
        studentProfile: action.payload.student_profile || state.studentProfile,
        loading: false 
      }
    case 'SET_UPLOAD_PROGRESS':
      return { ...state, uploadProgress: action.payload }
    case 'ADD_APPLIED_INTERNSHIP':
      return { 
        ...state, 
        appliedInternships: [...state.appliedInternships, action.payload] 
      }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    case 'LOGOUT':
      return { 
        ...initialState,
        // Keep theme and other UI preferences
      }
    default:
      return state
  }
}

export function StudentProvider({ children }) {
  const [state, dispatch] = useReducer(studentReducer, initialState)

  // Check for existing auth on app load
  useEffect(() => {
    const user = apiService.getCurrentUser()
    if (user) {
      dispatch({ type: 'SET_USER', payload: user })
    }
  }, [])

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error })
  }

  const setUser = (user) => {
    dispatch({ type: 'SET_USER', payload: user })
  }

  const setStudent = (student) => {
    dispatch({ type: 'SET_STUDENT', payload: student })
  }

  const setStudentProfile = (profile) => {
    dispatch({ type: 'SET_STUDENT_PROFILE', payload: profile })
  }

  const setResume = (resume) => {
    dispatch({ type: 'SET_RESUME', payload: resume })
  }

  const setRecommendations = (recommendations) => {
    dispatch({ type: 'SET_RECOMMENDATIONS', payload: recommendations })
  }

  const setUploadProgress = (progress) => {
    dispatch({ type: 'SET_UPLOAD_PROGRESS', payload: progress })
  }

  const addAppliedInternship = (internshipId) => {
    dispatch({ type: 'ADD_APPLIED_INTERNSHIP', payload: internshipId })
  }

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const logout = async () => {
    try {
      await apiService.logout()
    } finally {
      dispatch({ type: 'LOGOUT' })
    }
  }

  const value = {
    ...state,
    setLoading,
    setError,
    setUser,
    setStudent,
    setStudentProfile,
    setResume,
    setRecommendations,
    setUploadProgress,
    addAppliedInternship,
    clearError,
    logout
  }

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  )
}

export function useStudent() {
  const context = useContext(StudentContext)
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider')
  }
  return context
}
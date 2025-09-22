import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Settings, Zap, Target, Hash } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { useAuth } from '../../contexts/AuthContext'

const InterviewSetup = () => {
  const navigate = useNavigate()
  const { user } = useAuth()

  const [formData, setFormData] = useState({
    field: '',
    difficulty: 'medium',
    numQuestions: 5,
  })
  const [isLoading, setIsLoading] = useState(false)

  const difficulties = [
    { value: 'easy', label: 'Easy', color: 'text-green-400', bg: 'bg-green-500/20' },
    { value: 'medium', label: 'Medium', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
    { value: 'hard', label: 'Hard', color: 'text-red-400', bg: 'bg-red-500/20' },
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleStartInterview = async () => {
    if (!formData.field) {
      toast.error('Please enter a field')
      return
    }

    if (!user?.access) {
      toast.error('You must be logged in to start an interview.')
      return
    }

    setIsLoading(true)
    const toastId = toast.loading('Creating interview session...')

    try {
      // Step 1: Create the interview and get its ID
      const startResponse = await axios.post(
        'http://127.0.0.1:8000/api/interview/start/',
        {
          field: formData.field,
          difficulty: formData.difficulty,
          num_questions: formData.numQuestions,
        },
        {
          headers: {
            Authorization: `Bearer ${user.access}`,
            'Content-Type': 'application/json',
          },
        }
      )

      const interview = startResponse.data
      const interviewId = interview.id

      if (!interviewId) {
        throw new Error('Could not retrieve interview ID.')
      }
      
      // Update user feedback before the next API call
      toast.loading('Generating questions, please wait...', { id: toastId })

      // Step 2: Use the ID to trigger question generation
      await axios.post(
        `http://127.0.0.1:8000/api/questions/generate/${interviewId}/`,
        {}, // Sending an empty object as body if no data is required
        {
          headers: {
            Authorization: `Bearer ${user.access}`,
          },
        }
      )
      
      // Both API calls were successful, now save info and navigate
      localStorage.setItem(
        'current_interview',
        JSON.stringify({
          id: interview.id,
          field: interview.field,
          difficulty: interview.difficulty,
          numQuestions: interview.num_questions,
        })
      )

      toast.success('Interview is ready! Redirecting...', { id: toastId })
      navigate('/interview')

    } catch (error) {
      console.error("Interview setup failed:", error)
      toast.error(
        error.response?.data?.detail || 'Failed to set up interview. Please try again.',
        { id: toastId }
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="glass rounded-2xl p-8 shadow-2xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl mb-4">
          <Settings className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Start New Interview</h2>
        <p className="text-dark-300">
          Configure your interview session and begin practicing
        </p>
      </div>

      <div className="space-y-6">
        {/* Field Text Input */}
        <div>
          <label className="flex items-center text-sm font-medium text-dark-200 mb-3">
            <Target className="w-4 h-4 mr-2" />
            Interview Field
          </label>
          <input
            type="text"
            name="field"
            placeholder="Enter interview field (e.g., Web Development)"
            value={formData.field}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-dark-400 transition-all duration-200"
          />
        </div>

        {/* Difficulty Selection */}
        <div>
          <label className="flex items-center text-sm font-medium text-dark-200 mb-3">
            <Zap className="w-4 h-4 mr-2" />
            Difficulty Level
          </label>
          <div className="grid grid-cols-3 gap-3">
            {difficulties.map((diff) => (
              <button
                key={diff.value}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, difficulty: diff.value })
                }
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  formData.difficulty === diff.value
                    ? `border-current ${diff.color} ${diff.bg}`
                    : 'border-dark-600 hover:border-dark-500 bg-dark-800/30'
                }`}
              >
                <div
                  className={`text-center ${
                    formData.difficulty === diff.value
                      ? diff.color
                      : 'text-dark-300'
                  }`}
                >
                  <div className="font-semibold">{diff.label}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Number of Questions */}
        <div>
          <label className="flex items-center text-sm font-medium text-dark-200 mb-3">
            <Hash className="w-4 h-4 mr-2" />
            Number of Questions
          </label>
          <input
            type="number"
            name="numQuestions"
            value={formData.numQuestions}
            min={1}
            max={50}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white transition-all duration-200"
          />
        </div>

        {/* Start Button */}
        <button
          onClick={handleStartInterview}
          disabled={isLoading || !formData.field}
          className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Preparing Interview...</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              <span>Start Interview</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default InterviewSetup
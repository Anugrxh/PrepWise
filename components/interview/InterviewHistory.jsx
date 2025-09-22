import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, Target, Zap, TrendingUp, Eye, Calendar } from 'lucide-react'

const InterviewHistory = () => {
  const navigate = useNavigate()
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Replace with actual API call
    const fetchInterviews = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock data
        const mockInterviews = [
          {
            id: '1',
            field: 'Software Engineering',
            difficulty: 'medium',
            questionsCount: 5,
            score: 85,
            date: '2024-01-15',
            duration: '25 min',
            status: 'completed'
          },
          {
            id: '2',
            field: 'Data Science',
            difficulty: 'hard',
            questionsCount: 8,
            score: 72,
            date: '2024-01-12',
            duration: '35 min',
            status: 'completed'
          },
          {
            id: '3',
            field: 'Product Management',
            difficulty: 'easy',
            questionsCount: 3,
            score: 92,
            date: '2024-01-10',
            duration: '15 min',
            status: 'completed'
          }
        ]
        
        setInterviews(mockInterviews)
      } catch (error) {
        console.error('Failed to fetch interviews:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchInterviews()
  }, [])

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 bg-green-500/20'
      case 'medium': return 'text-yellow-400 bg-yellow-500/20'
      case 'hard': return 'text-red-400 bg-red-500/20'
      default: return 'text-gray-400 bg-gray-500/20'
    }
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const handleViewDetails = (interviewId) => {
    // Store the interview ID and navigate to analytics
    localStorage.setItem('current_interview_id', interviewId)
    navigate('/analytics')
  }

  if (loading) {
    return (
      <div className="glass rounded-2xl p-8 shadow-2xl">
        <div className="animate-pulse">
          <div className="h-6 bg-dark-700 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-dark-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="glass rounded-2xl p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Interview History</h2>
          <p className="text-dark-300">Review your past interview sessions</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-dark-400">Total Sessions</p>
          <p className="text-2xl font-bold text-primary-400">{interviews.length}</p>
        </div>
      </div>

      {interviews.length === 0 ? (
        <div className="text-center py-12">
          <Clock className="w-16 h-16 text-dark-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-dark-300 mb-2">No interviews yet</h3>
          <p className="text-dark-400">Start your first interview to see your history here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {interviews.map((interview) => (
            <div
              key={interview.id}
              className="bg-dark-800/30 border border-dark-600/50 rounded-xl p-6 hover:bg-dark-700/30 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <h3 className="text-lg font-semibold text-white">{interview.field}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(interview.difficulty)}`}>
                      {interview.difficulty}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm text-dark-300">
                    <div className="flex items-center space-x-1">
                      <Target className="w-4 h-4" />
                      <span>{interview.questionsCount} questions</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{interview.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(interview.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-dark-400">Score</p>
                    <p className={`text-2xl font-bold ${getScoreColor(interview.score)}`}>
                      {interview.score}%
                    </p>
                  </div>
                  
                  <button
                    onClick={() => handleViewDetails(interview.id)}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default InterviewHistory
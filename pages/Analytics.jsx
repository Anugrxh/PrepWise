import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Home, TrendingUp, Clock, Target, Mic, Camera, 
  CheckCircle, AlertCircle, Award, BarChart3 
} from 'lucide-react'
import toast from 'react-hot-toast'

const Analytics = () => {
  const navigate = useNavigate()
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Replace with actual API call
    const fetchAnalytics = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Mock analytics data
        const mockAnalytics = {
          overallScore: 85,
          field: 'Software Engineering',
          difficulty: 'medium',
          questionsAnswered: 5,
          totalTime: '12:34',
          date: new Date().toLocaleDateString(),
          
          breakdown: {
            content: 88,
            delivery: 82,
            confidence: 87,
            clarity: 83
          },
          
          strengths: [
            'Clear and structured responses',
            'Good technical knowledge',
            'Confident body language',
            'Appropriate pace of speaking'
          ],
          
          improvements: [
            'Use more specific examples',
            'Reduce filler words (um, uh)',
            'Maintain better eye contact',
            'Elaborate on problem-solving process'
          ],
          
          questionScores: [
            { question: 'Tell me about yourself', score: 90, feedback: 'Excellent introduction with clear structure' },
            { question: 'Technical challenge experience', score: 85, feedback: 'Good example, could use more technical details' },
            { question: 'Working under pressure', score: 80, feedback: 'Solid response, add specific metrics' },
            { question: 'Future goals', score: 88, feedback: 'Well-aligned with role requirements' },
            { question: 'Questions for us', score: 82, feedback: 'Good questions, show more research depth' }
          ]
        }
        
        setAnalytics(mockAnalytics)
      } catch (error) {
        toast.error('Failed to load analytics')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [navigate])

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-green-500/20'
    if (score >= 60) return 'bg-yellow-500/20'
    return 'bg-red-500/20'
  }

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Analyzing your performance...</p>
          <p className="text-dark-300 text-sm mt-2">This may take a few moments</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Interview Analytics</h1>
            <p className="text-dark-300">
              {analytics.field} • {analytics.difficulty} • {analytics.date}
            </p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Overall Score */}
        <div className="glass rounded-2xl p-8 mb-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-primary-500 to-purple-600 rounded-full mb-4">
            <Award className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">{analytics.overallScore}%</h2>
          <p className="text-xl text-dark-300 mb-4">Overall Performance Score</p>
          
          <div className="flex items-center justify-center space-x-8 text-sm text-dark-300">
            <div className="flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>{analytics.questionsAnswered} questions</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{analytics.totalTime}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Performance Breakdown */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Performance Breakdown
            </h3>
            
            <div className="space-y-4">
              {Object.entries(analytics.breakdown).map(([category, score]) => (
                <div key={category}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-dark-200 capitalize">{category}</span>
                    <span className={`font-semibold ${getScoreColor(score)}`}>{score}%</span>
                  </div>
                  <div className="w-full bg-dark-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getScoreBg(score).replace('/20', '')}`}
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Improvements */}
          <div className="space-y-6">
            {/* Strengths */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                Strengths
              </h3>
              <ul className="space-y-2">
                {analytics.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-dark-200 text-sm">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Improvement */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-yellow-400" />
                Areas for Improvement
              </h3>
              <ul className="space-y-2">
                {analytics.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span className="text-dark-200 text-sm">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Question-by-Question Analysis */}
        <div className="glass rounded-2xl p-6 mt-8">
          <h3 className="text-xl font-semibold text-white mb-6">Question Analysis</h3>
          
          <div className="space-y-4">
            {analytics.questionScores.map((item, index) => (
              <div key={index} className="bg-dark-800/30 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-medium">Q{index + 1}: {item.question}</h4>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(item.score)} ${getScoreBg(item.score)}`}>
                    {item.score}%
                  </span>
                </div>
                <p className="text-dark-300 text-sm">{item.feedback}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Practice Again
          </button>
          <button
            onClick={() => toast.info('Share feature coming soon!')}
            className="flex-1 bg-dark-700 hover:bg-dark-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Share Results
          </button>
          <button
            onClick={() => toast.info('Export feature coming soon!')}
            className="flex-1 bg-dark-700 hover:bg-dark-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Export Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default Analytics
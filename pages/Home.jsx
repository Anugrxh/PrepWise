import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import InterviewSetup from '../components/interview/InterviewSetup'
import InterviewHistory from '../components/interview/InterviewHistory'
import { TrendingUp, Users, Award, Zap } from 'lucide-react'

const Home = () => {
  const stats = [
    { icon: TrendingUp, label: 'Success Rate', value: '94%', color: 'text-green-400' },
    { icon: Users, label: 'Active Users', value: '10K+', color: 'text-blue-400' },
    { icon: Award, label: 'Interviews Completed', value: '50K+', color: 'text-purple-400' },
    { icon: Zap, label: 'Average Score Improvement', value: '+35%', color: 'text-yellow-400' }
  ]

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-purple-500/10"></div>
          
          <div className="relative max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Master Your Next
              <span className="bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent"> Interview</span>
            </h1>
            <p className="text-xl text-dark-300 mb-8 max-w-3xl mx-auto">
              Practice with AI-powered interview coaching, get real-time feedback, and track your progress 
              to land your dream job with confidence.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="glass rounded-xl p-6">
                  <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
                  <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                  <div className="text-sm text-dark-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Interview Setup */}
              <div className="space-y-8">
                <InterviewSetup />
              </div>

              {/* Interview History */}
              <div className="space-y-8">
                <InterviewHistory />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Why Choose PrepWise?
              </h2>
              <p className="text-xl text-dark-300 max-w-2xl mx-auto">
                Our AI-powered platform provides comprehensive interview preparation 
                tailored to your specific needs and career goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Real-time Feedback</h3>
                <p className="text-dark-300">
                  Get instant feedback on your responses, body language, and speaking pace 
                  to improve your interview performance.
                </p>
              </div>

              <div className="glass rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Progress Tracking</h3>
                <p className="text-dark-300">
                  Monitor your improvement over time with detailed analytics and 
                  personalized recommendations for continued growth.
                </p>
              </div>

              <div className="glass rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Industry-Specific</h3>
                <p className="text-dark-300">
                  Practice with questions tailored to your industry and role, 
                  from technical interviews to behavioral assessments.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home
import { Brain, Github, Twitter, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="glass border-t border-dark-700/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">PrepWise</h3>
                <p className="text-xs text-dark-300">Interview Coach</p>
              </div>
            </div>
            <p className="text-dark-300 text-sm max-w-md">
              Master your interviews with AI-powered coaching. Practice with real-time feedback, 
              track your progress, and land your dream job with confidence.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-dark-300 hover:text-white text-sm transition-colors">Dashboard</a></li>
              <li><a href="#" className="text-dark-300 hover:text-white text-sm transition-colors">Practice</a></li>
              <li><a href="#" className="text-dark-300 hover:text-white text-sm transition-colors">Analytics</a></li>
              <li><a href="#" className="text-dark-300 hover:text-white text-sm transition-colors">History</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-dark-300 hover:text-white text-sm transition-colors">Help Center</a></li>
              <li><a href="#" className="text-dark-300 hover:text-white text-sm transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-dark-300 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-dark-300 hover:text-white text-sm transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-700/50 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-dark-400 text-sm">
            © 2024 PrepWise. All rights reserved.
          </p>
          <p className="text-dark-400 text-sm mt-2 sm:mt-0">
            Made with ❤️ for interview success
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
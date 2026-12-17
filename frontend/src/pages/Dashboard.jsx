import { Link } from 'react-router-dom'
import { Camera, History, BookOpen, MessageSquare, TrendingUp, Clock, ArrowRight, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

const Dashboard = () => {
  const { user, logout } = useAuth()

  const stats = [
    { label: 'Total Translations', value: '0', icon: MessageSquare, color: 'text-primary' },
    { label: 'Saved Phrases', value: '0', icon: BookOpen, color: 'text-secondary' },
    { label: 'Sessions Today', value: '0', icon: Camera, color: 'text-success' },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#172B4D]">Welcome back, {user?.name || 'User'}!</h1>
            <p className="text-gray-600 mt-2">Start translating sign language gestures</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-[#172B4D] mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link to="/translation" className="card hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Start Translation</h3>
                <p className="text-gray-600">Begin real-time sign language recognition</p>
              </div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Camera className="h-8 w-8 text-primary" />
              </div>
            </div>
            <div className="flex items-center text-primary mt-4 group-hover:translate-x-2 transition-transform">
              <span className="font-medium">Start Now</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </div>
          </Link>

          <Link to="/learning" className="card hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Learn Signs</h3>
                <p className="text-gray-600">Explore sign language tutorials</p>
              </div>
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                <BookOpen className="h-8 w-8 text-secondary" />
              </div>
            </div>
            <div className="flex items-center text-secondary mt-4 group-hover:translate-x-2 transition-transform">
              <span className="font-medium">Start Learning</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <div className="text-center py-8 text-gray-500">
            <Clock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p>No recent translations yet</p>
            <Link to="/translation" className="text-primary hover:text-blue-600 font-medium mt-2 inline-block">
              Start your first translation
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/history" className="card hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <History className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold">Translation History</h3>
                <p className="text-gray-600 text-sm">View your past translations</p>
              </div>
            </div>
          </Link>

          <Link to="/learning" className="card hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <h3 className="font-semibold">Learning Progress</h3>
                <p className="text-gray-600 text-sm">Track your learning journey</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

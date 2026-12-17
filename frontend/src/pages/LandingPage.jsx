import { Link } from 'react-router-dom'
import { Hand, Camera, Brain, MessageSquare, Play, ArrowRight, CheckCircle, Zap, Shield } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#172B4D] mb-6">
                Breaking Communication Barriers with AI
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Translate sign language gestures into text and speech in real time using intelligent computer vision and deep learning.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register" className="btn-primary text-center">
                  Start Translating
                  <ArrowRight className="inline ml-2 h-5 w-5" />
                </Link>
                <Link to="/about" className="btn-secondary text-center">
                  Explore Features
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="flex items-center justify-center space-x-4 mb-6">
                  <Camera className="h-12 w-12 text-primary" />
                  <Brain className="h-12 w-12 text-secondary" />
                  <MessageSquare className="h-12 w-12 text-success" />
                </div>
                <div className="text-center">
                  <p className="text-gray-600 mb-4">Real-time Sign Language Recognition</p>
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span>AI-Powered</span>
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span>Accurate</span>
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span>Fast</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172B4D] mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need for seamless sign language communication
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Camera className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Recognition</h3>
              <p className="text-gray-600">
                Instantly recognize sign language gestures through your webcam with advanced computer vision.
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered Detection</h3>
              <p className="text-gray-600">
                Deep learning models trained on extensive datasets for accurate gesture classification.
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Text-to-Speech</h3>
              <p className="text-gray-600">
                Convert recognized signs into natural speech output for audible communication.
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-gray-600">
                Minimal latency ensures smooth and natural conversation flow.
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
              <p className="text-gray-600">
                Your data is encrypted and stored securely with enterprise-grade security.
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Play className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Learning Module</h3>
              <p className="text-gray-600">
                Learn sign language with our interactive educational resources and tutorials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172B4D] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to start translating sign language
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Select Language</h3>
              <p className="text-gray-600 text-sm">Choose your preferred sign language (ISL, ASL)</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Enable Camera</h3>
              <p className="text-gray-600 text-sm">Allow webcam access for gesture capture</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Show Signs</h3>
              <p className="text-gray-600 text-sm">Perform sign language gestures</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">Get Translation</h3>
              <p className="text-gray-600 text-sm">View text and hear speech output</p>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Languages Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172B4D] mb-4">
              Supported Sign Languages
            </h2>
            <p className="text-xl text-gray-600">
              Multiple sign languages with dedicated models
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card border-l-4 border-primary">
              <h3 className="text-2xl font-bold mb-2">Indian Sign Language (ISL)</h3>
              <p className="text-gray-600 mb-4">
                The primary sign language used in India, with unique gestures and expressions.
              </p>
              <span className="inline-block bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium">
                Default Selection
              </span>
            </div>
            <div className="card border-l-4 border-secondary">
              <h3 className="text-2xl font-bold mb-2">American Sign Language (ASL)</h3>
              <p className="text-gray-600 mb-4">
                The most widely used sign language in the United States and Canada.
              </p>
              <span className="inline-block bg-teal-100 text-secondary px-3 py-1 rounded-full text-sm font-medium">
                Coming Soon
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Break Communication Barriers?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of users already using SignBridge AI
          </p>
          <Link to="/register" className="inline-block bg-white text-primary font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors shadow-lg">
            Get Started Free
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default LandingPage

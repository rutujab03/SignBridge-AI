import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Hand, Camera, Brain, MessageSquare, Play, ArrowRight, CheckCircle, Zap, Shield } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-teal-50 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants}>
              <motion.h1 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#172B4D] mb-6"
              >
                Breaking Communication Barriers with AI
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-xl text-gray-600 mb-8"
              >
                Translate sign language gestures into text and speech in real time using intelligent computer vision and deep learning.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/register" className="btn-primary text-center group">
                  Start Translating
                  <ArrowRight className="inline ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/about" className="btn-secondary text-center">
                  Explore Features
                </Link>
              </motion.div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
              className="relative"
            >
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-white rounded-2xl shadow-2xl p-8"
              >
                <div className="flex items-center justify-center space-x-4 mb-6">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    <Camera className="h-12 w-12 text-primary" />
                  </motion.div>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Brain className="h-12 w-12 text-secondary" />
                  </motion.div>
                  <motion.div
                    animate={{ rotate: [0, -360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    <MessageSquare className="h-12 w-12 text-success" />
                  </motion.div>
                </div>
                <div className="text-center">
                  <p className="text-gray-600 mb-4">Real-time Sign Language Recognition</p>
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ delay: 0, duration: 1.5, repeat: Infinity }}
                    >
                      <CheckCircle className="h-4 w-4 text-success" />
                    </motion.div>
                    <span>AI-Powered</span>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ delay: 0.5, duration: 1.5, repeat: Infinity }}
                    >
                      <CheckCircle className="h-4 w-4 text-success" />
                    </motion.div>
                    <span>Accurate</span>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ delay: 1, duration: 1.5, repeat: Infinity }}
                    >
                      <CheckCircle className="h-4 w-4 text-success" />
                    </motion.div>
                    <span>Fast</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#172B4D] mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need for seamless sign language communication
            </p>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: Camera, color: 'blue', title: 'Real-Time Recognition', desc: 'Instantly recognize sign language gestures through your webcam with advanced computer vision.' },
              { icon: Brain, color: 'teal', title: 'AI-Powered Detection', desc: 'Deep learning models trained on extensive datasets for accurate gesture classification.' },
              { icon: MessageSquare, color: 'green', title: 'Text-to-Speech', desc: 'Convert recognized signs into natural speech output for audible communication.' },
              { icon: Zap, color: 'purple', title: 'Lightning Fast', desc: 'Minimal latency ensures smooth and natural conversation flow.' },
              { icon: Shield, color: 'orange', title: 'Secure & Private', desc: 'Your data is encrypted and stored securely with enterprise-grade security.' },
              { icon: Play, color: 'pink', title: 'Learning Module', desc: 'Learn sign language with our interactive educational resources and tutorials.' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="card hover:shadow-xl transition-all cursor-pointer"
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-12 h-12 bg-${feature.color}-100 rounded-lg flex items-center justify-center mb-4`}
                >
                  <feature.icon className={`h-6 w-6 text-${feature.color}-600`} />
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#172B4D] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to start translating sign language
            </p>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {[
              { num: 1, title: 'Select Language', desc: 'Choose your preferred sign language (ISL, ASL)' },
              { num: 2, title: 'Enable Camera', desc: 'Allow webcam access for gesture capture' },
              { num: 3, title: 'Show Signs', desc: 'Perform sign language gestures' },
              { num: 4, title: 'Get Translation', desc: 'View text and hear speech output' }
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.1 }}
                className="text-center"
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-lg"
                >
                  {step.num}
                </motion.div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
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
      <section className="py-20 bg-gradient-to-r from-primary to-secondary relative overflow-hidden">
        <motion.div 
          animate={{ 
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-50"
          style={{ backgroundSize: '200% 200%' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Ready to Break Communication Barriers?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-white/90 mb-8"
          >
            Join thousands of users already using SignBridge AI
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6, type: 'spring' }}
            whileHover={{ scale: 1.05 }}
          >
            <Link to="/register" className="inline-block bg-white text-primary font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors shadow-lg">
              Get Started Free
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default LandingPage

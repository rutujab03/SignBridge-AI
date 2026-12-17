import { Hand, Brain, Camera, MessageSquare, Users, Target, Zap, Shield } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-[#172B4D] mb-6">
              About SignBridge AI
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empowering deaf and hard-of-hearing individuals with AI-powered sign language recognition technology
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#172B4D] mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-4">
                SignBridge AI is dedicated to breaking communication barriers between deaf and hard-of-hearing individuals 
                and the hearing community. We leverage cutting-edge artificial intelligence, computer vision, and deep 
                learning to create real-time sign language translation solutions.
              </p>
              <p className="text-gray-600 mb-4">
                Our goal is to make communication more accessible, inclusive, and seamless for everyone, regardless of 
                their hearing abilities. By translating sign language gestures into text and speech in real-time, we 
                enable meaningful conversations and foster greater understanding.
              </p>
              <p className="text-gray-600">
                This project is developed as a final-year Computer Engineering project, demonstrating the practical 
                application of AI and machine learning in solving real-world accessibility challenges.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card text-center">
                <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Accessibility</h3>
                <p className="text-sm text-gray-600">Making communication accessible to all</p>
              </div>
              <div className="card text-center">
                <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Inclusion</h3>
                <p className="text-sm text-gray-600">Fostering inclusive communities</p>
              </div>
              <div className="card text-center">
                <Zap className="h-12 w-12 text-success mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-gray-600">Leveraging AI for social good</p>
              </div>
              <div className="card text-center">
                <Shield className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Privacy</h3>
                <p className="text-sm text-gray-600">Protecting user data securely</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#172B4D] mb-4">Technology Stack</h2>
            <p className="text-xl text-gray-600">Powered by state-of-the-art technologies</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Camera className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Computer Vision</h3>
              <p className="text-sm text-gray-600">
                OpenCV and MediaPipe for real-time hand detection and landmark extraction
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Deep Learning</h3>
              <p className="text-sm text-gray-600">
                LSTM/BiLSTM neural networks for temporal gesture recognition
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Text-to-Speech</h3>
              <p className="text-sm text-gray-600">
                Browser Speech Synthesis API for natural speech output
              </p>
            </div>
            <div className="card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Hand className="h-6 w-6 text-success" />
              </div>
              <h3 className="font-semibold mb-2">Sign Recognition</h3>
              <p className="text-sm text-gray-600">
                Support for Indian Sign Language (ISL) and American Sign Language (ASL)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#172B4D] mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">The technology behind SignBridge AI</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="card border-l-4 border-primary">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Camera Capture</h3>
                    <p className="text-gray-600">
                      The user's webcam captures video frames in real-time. OpenCV processes the incoming video stream 
                      to prepare frames for hand detection.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card border-l-4 border-primary">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Hand Detection</h3>
                    <p className="text-gray-600">
                      MediaPipe Hands solution detects hands in each frame and extracts 21 landmark points per hand, 
                      including x, y, z coordinates for each joint.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card border-l-4 border-primary">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Landmark Processing</h3>
                    <p className="text-gray-600">
                      Extracted landmarks are normalized to reduce variations in hand position and distance from camera. 
                      A sequence of frames is maintained for dynamic gesture recognition.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card border-l-4 border-primary">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Gesture Classification</h3>
                    <p className="text-gray-600">
                      The processed landmark sequence is fed into a trained LSTM/BiLSTM deep learning model. The model 
                      predicts the corresponding sign or gesture with a confidence score.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card border-l-4 border-primary">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    5
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Text & Speech Output</h3>
                    <p className="text-gray-600">
                      The predicted gesture is converted into readable text displayed on screen. The text is then 
                      converted to speech using the browser's Text-to-Speech API for audible output.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#172B4D] mb-4">Social Impact</h2>
            <p className="text-xl text-gray-600">Making a difference in people's lives</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl font-bold text-primary mb-2">70M+</div>
              <p className="text-gray-600">Deaf people worldwide who could benefit</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-secondary mb-2">300+</div>
              <p className="text-gray-600">Sign languages used around the world</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-success mb-2">Real-Time</div>
              <p className="text-gray-600">Translation for seamless communication</p>
            </div>
          </div>
        </div>
      </section>

      {/* Limitations Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="card bg-yellow-50 border-yellow-200">
              <h2 className="text-2xl font-bold text-[#172B4D] mb-4">Current Limitations</h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  <span>Currently supports isolated sign recognition rather than continuous natural language translation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  <span>Model accuracy depends on the quality and size of the training dataset</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  <span>Sign language varies by region and individual style, which may affect recognition</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  <span>Facial expressions and body language are not currently captured (important in sign language)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  <span>Requires good lighting and clear hand visibility for optimal performance</span>
                </li>
              </ul>
              <p className="mt-4 text-sm text-gray-500">
                This is an educational project demonstrating AI applications in accessibility. For professional use, 
                further development and training with larger datasets would be required.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AboutPage

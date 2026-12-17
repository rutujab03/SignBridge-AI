import { useState, useRef, useEffect } from 'react'
import { Camera, CameraOff, Volume2, VolumeX, Copy, Trash2, Save, Undo, Space, Mic } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const TranslationPage = () => {
  const { user } = useAuth()
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [isCameraOn, setIsCameraOn] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [recognizedText, setRecognizedText] = useState('')
  const [currentGesture, setCurrentGesture] = useState('')
  const [confidence, setConfidence] = useState(0)
  const [status, setStatus] = useState('Waiting for camera...')
  const [selectedLanguage, setSelectedLanguage] = useState('ISL')
  const [isProcessing, setIsProcessing] = useState(false)
  const [speechRate, setSpeechRate] = useState(1)
  const [selectedVoice, setSelectedVoice] = useState(null)
  const [voices, setVoices] = useState([])

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices()
      setVoices(availableVoices)
      if (availableVoices.length > 0) {
        setSelectedVoice(availableVoices[0])
      }
    }

    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices

    return () => {
      stopCamera()
      window.speechSynthesis.cancel()
    }
  }, [])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
      }
      setIsCameraOn(true)
      setStatus('Camera connected')
      startProcessing()
    } catch (error) {
      console.error('Error accessing camera:', error)
      setStatus('Camera access denied. Please allow camera permissions.')
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks()
      tracks.forEach(track => track.stop())
      videoRef.current.srcObject = null
    }
    setIsCameraOn(false)
    setStatus('Camera stopped')
    setIsProcessing(false)
  }

  const startProcessing = async () => {
    setIsProcessing(true)
    setStatus('Detecting hands...')
    
    // Simulate processing for now - will be replaced with actual backend API
    const processFrame = async () => {
      if (!isProcessing || !isCameraOn) return

      try {
        // Capture frame from video
        if (videoRef.current && canvasRef.current) {
          const canvas = canvasRef.current
          const ctx = canvas.getContext('2d')
          canvas.width = videoRef.current.videoWidth
          canvas.height = videoRef.current.videoHeight
          ctx.drawImage(videoRef.current, 0, 0)

          // Send frame to backend for processing
          // This will be implemented when backend is ready
          // For now, we'll show a placeholder status
          setStatus('Processing gesture...')
        }
      } catch (error) {
        console.error('Error processing frame:', error)
      }

      // Process at ~10 FPS
      setTimeout(processFrame, 100)
    }

    processFrame()
  }

  const speakText = () => {
    if (!recognizedText.trim()) return

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(recognizedText)
    utterance.rate = speechRate
    if (selectedVoice) {
      utterance.voice = selectedVoice
    }
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }

  const stopSpeaking = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  const copyText = () => {
    navigator.clipboard.writeText(recognizedText)
  }

  const clearText = () => {
    setRecognizedText('')
    setCurrentGesture('')
    setConfidence(0)
  }

  const undoLastWord = () => {
    const words = recognizedText.trim().split(' ')
    if (words.length > 0) {
      words.pop()
      setRecognizedText(words.join(' '))
    }
  }

  const addSpace = () => {
    setRecognizedText(prev => prev + ' ')
  }

  const saveTranslation = async () => {
    if (!recognizedText.trim()) return

    try {
      await api.post('/history', {
        text: recognizedText,
        language: selectedLanguage,
        status: 'completed'
      })
      alert('Translation saved successfully!')
    } catch (error) {
      console.error('Error saving translation:', error)
      alert('Failed to save translation')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#172B4D]">Real-Time Translation</h1>
          <p className="text-gray-600 mt-2">Translate sign language gestures into text and speech</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Section - Camera */}
          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Live Camera</h2>
                <div className="flex items-center space-x-2">
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="ISL">Indian Sign Language</option>
                    <option value="ASL">American Sign Language</option>
                  </select>
                </div>
              </div>

              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  playsInline
                  muted
                />
                <canvas ref={canvasRef} className="hidden" />
                {!isCameraOn && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                    <Camera className="h-16 w-16 text-gray-600" />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-gray-600">{status}</p>
                <div className="flex space-x-2">
                  {!isCameraOn ? (
                    <button
                      onClick={startCamera}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <Camera className="h-5 w-5" />
                      <span>Start Camera</span>
                    </button>
                  ) : (
                    <button
                      onClick={stopCamera}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-all flex items-center space-x-2"
                    >
                      <CameraOff className="h-5 w-5" />
                      <span>Stop Camera</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Current Gesture Display */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Current Gesture</h2>
              <div className="text-center py-6">
                {currentGesture ? (
                  <div>
                    <p className="text-4xl font-bold text-primary mb-2">{currentGesture}</p>
                    <p className="text-gray-600">Confidence: {confidence.toFixed(1)}%</p>
                  </div>
                ) : (
                  <p className="text-gray-500">No gesture detected</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Section - Text Output */}
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Recognized Text</h2>
              <div className="bg-gray-50 rounded-lg p-4 min-h-[200px] mb-4">
                <p className="text-lg text-[#172B4D] whitespace-pre-wrap">
                  {recognizedText || 'Start translating to see text here...'}
                </p>
              </div>

              {/* Text Controls */}
              <div className="flex flex-wrap gap-2 mb-4">
                <button
                  onClick={undoLastWord}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  disabled={!recognizedText}
                >
                  <Undo className="h-4 w-4" />
                  <span>Undo</span>
                </button>
                <button
                  onClick={addSpace}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Space className="h-4 w-4" />
                  <span>Space</span>
                </button>
                <button
                  onClick={clearText}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                  disabled={!recognizedText}
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Clear</span>
                </button>
                <button
                  onClick={copyText}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
                  disabled={!recognizedText}
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy</span>
                </button>
                <button
                  onClick={saveTranslation}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
                  disabled={!recognizedText}
                >
                  <Save className="h-4 w-4" />
                  <span>Save</span>
                </button>
              </div>

              {/* Speech Controls */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Text-to-Speech</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <label className="text-sm text-gray-600">Voice:</label>
                    <select
                      value={selectedVoice?.name || ''}
                      onChange={(e) => {
                        const voice = voices.find(v => v.name === e.target.value)
                        setSelectedVoice(voice)
                      }}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {voices.map((voice, index) => (
                        <option key={index} value={voice.name}>
                          {voice.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center space-x-4">
                    <label className="text-sm text-gray-600">Speed:</label>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      value={speechRate}
                      onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                      className="flex-1"
                    />
                    <span className="text-sm text-gray-600">{speechRate}x</span>
                  </div>
                  <div className="flex space-x-2">
                    {!isSpeaking ? (
                      <button
                        onClick={speakText}
                        className="btn-primary flex items-center space-x-2 flex-1"
                        disabled={!recognizedText}
                      >
                        <Volume2 className="h-5 w-5" />
                        <span>Speak</span>
                      </button>
                    ) : (
                      <button
                        onClick={stopSpeaking}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-all flex items-center space-x-2 flex-1"
                      >
                        <VolumeX className="h-5 w-5" />
                        <span>Stop</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Model Status */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Model Status</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Language:</span>
                  <span className="font-medium">{selectedLanguage}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Model:</span>
                  <span className="text-yellow-600">Not loaded (Backend required)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="text-yellow-600">Waiting for backend</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> The backend ML model needs to be trained and loaded for real-time predictions. 
                  Please set up the backend and train the model following the instructions in the README.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TranslationPage

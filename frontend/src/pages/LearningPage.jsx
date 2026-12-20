import { useState } from 'react'
import { BookOpen, Hand, Search, ChevronDown, ChevronUp } from 'lucide-react'
import Navbar from '../components/Navbar'

const LearningPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('alphabet')
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedSign, setExpandedSign] = useState(null)

  const categories = [
    { id: 'alphabet', name: 'Alphabet', icon: '🔤' },
    { id: 'numbers', name: 'Numbers', icon: '🔢' },
    { id: 'greetings', name: 'Greetings', icon: '👋' },
    { id: 'common', name: 'Common Words', icon: '💬' },
    { id: 'phrases', name: 'Everyday Phrases', icon: '📝' },
  ]

  const signsData = {
    alphabet: [
      { sign: 'A', meaning: 'Letter A', description: 'ISL: Closed fist with thumb resting on the side of the index finger' },
      { sign: 'B', meaning: 'Letter B', description: 'ISL: Flat hand with fingers together and thumb tucked across the palm' },
      { sign: 'C', meaning: 'Letter C', description: 'ISL: Curved hand forming a C shape, fingers and thumb curved' },
      { sign: 'D', meaning: 'Letter D', description: 'ISL: Index finger pointing up, other fingers curved down, thumb extended' },
      { sign: 'E', meaning: 'Letter E', description: 'ISL: Fingers curved down touching thumb, palm facing forward' },
      { sign: 'F', meaning: 'Letter F', description: 'ISL: Index finger and thumb touching to form circle, other fingers extended up' },
      { sign: 'G', meaning: 'Letter G', description: 'ISL: Index finger and thumb extended sideways, palm facing left' },
      { sign: 'H', meaning: 'Letter H', description: 'ISL: Index and middle fingers extended sideways, palm facing down' },
      { sign: 'I', meaning: 'Letter I', description: 'ISL: Pinky finger extended upward, other fingers closed in fist' },
      { sign: 'J', meaning: 'Letter J', description: 'ISL: Like I but with a hook motion moving from left to right' },
      { sign: 'K', meaning: 'Letter K', description: 'ISL: Index and middle fingers up, thumb between them pointing forward' },
      { sign: 'L', meaning: 'Letter L', description: 'ISL: Thumb and index finger extended at right angle forming L shape' },
      { sign: 'M', meaning: 'Letter M', description: 'ISL: Three fingers (index, middle, ring) over thumb, palm facing inward' },
      { sign: 'N', meaning: 'Letter N', description: 'ISL: Two fingers (index, middle) over thumb, palm facing inward' },
      { sign: 'O', meaning: 'Letter O', description: 'ISL: Fingers and thumb curved to form a circle/O shape' },
      { sign: 'P', meaning: 'Letter P', description: 'ISL: Like K but pointing downward, palm facing down' },
      { sign: 'Q', meaning: 'Letter Q', description: 'ISL: Like G but pointing downward, palm facing down' },
      { sign: 'R', meaning: 'Letter R', description: 'ISL: Index and middle fingers crossed over each other' },
      { sign: 'S', meaning: 'Letter S', description: 'ISL: Fist with thumb across the front of the fingers' },
      { sign: 'T', meaning: 'Letter T', description: 'ISL: Thumb tucked between index and middle fingers' },
      { sign: 'U', meaning: 'Letter U', description: 'ISL: Index and middle fingers together pointing upward' },
      { sign: 'V', meaning: 'Letter V', description: 'ISL: Index and middle fingers spread apart in V shape' },
      { sign: 'W', meaning: 'Letter W', description: 'ISL: Three fingers (index, middle, ring) spread apart' },
      { sign: 'X', meaning: 'Letter X', description: 'ISL: Index finger hooked like a claw, other fingers closed' },
      { sign: 'Y', meaning: 'Letter Y', description: 'ISL: Thumb and pinky extended outward, other fingers closed' },
      { sign: 'Z', meaning: 'Letter Z', description: 'ISL: Index finger draws Z shape in the air' },
    ],
    numbers: [
      { sign: '0', meaning: 'Zero', description: 'ISL: Closed fist with thumb tucked inside fingers' },
      { sign: '1', meaning: 'One', description: 'ISL: Index finger extended upward, other fingers closed' },
      { sign: '2', meaning: 'Two', description: 'ISL: Index and middle fingers extended upward, others closed' },
      { sign: '3', meaning: 'Three', description: 'ISL: Index, middle, and ring fingers extended upward, thumb and pinky closed' },
      { sign: '4', meaning: 'Four', description: 'ISL: All fingers except thumb extended upward' },
      { sign: '5', meaning: 'Five', description: 'ISL: All five fingers extended and spread apart' },
      { sign: '6', meaning: 'Six', description: 'ISL: Thumb touches pinky finger, other three fingers extended' },
      { sign: '7', meaning: 'Seven', description: 'ISL: Thumb touches ring finger, other three fingers extended' },
      { sign: '8', meaning: 'Eight', description: 'ISL: Thumb touches middle finger, other three fingers extended' },
      { sign: '9', meaning: 'Nine', description: 'ISL: Thumb touches index finger, other three fingers extended' },
      { sign: '10', meaning: 'Ten', description: 'ISL: Thumb extended sideways, fist with other fingers closed' },
    ],
    greetings: [
      { sign: 'Hello', meaning: 'Hello', description: 'Wave hand near forehead' },
      { sign: 'Good Morning', meaning: 'Good Morning', description: 'Sign "good" then "morning"' },
      { sign: 'Good Night', meaning: 'Good Night', description: 'Sign "good" then "night"' },
      { sign: 'Thank You', meaning: 'Thank You', description: 'Hand from chin outward' },
      { sign: 'Please', meaning: 'Please', description: 'Rub chest in circular motion' },
      { sign: 'Sorry', meaning: 'Sorry', description: 'Make fist over heart' },
      { sign: 'Welcome', meaning: 'Welcome', description: 'Sweep hand toward body' },
    ],
    common: [
      { sign: 'Yes', meaning: 'Yes', description: 'Make fist and nod' },
      { sign: 'No', meaning: 'No', description: 'Thumb between fingers, snap' },
      { sign: 'Help', meaning: 'Help', description: 'Thumb up on flat palm' },
      { sign: 'Stop', meaning: 'Stop', description: 'Palm facing forward' },
      { sign: 'Wait', meaning: 'Wait', description: 'Hands wiggle fingers' },
      { sign: 'Good', meaning: 'Good', description: 'Flat hand from chin outward' },
      { sign: 'Bad', meaning: 'Bad', description: 'Flat hand from chin downward' },
    ],
    phrases: [
      { sign: 'How are you?', meaning: 'How are you?', description: 'Point to person, then chest' },
      { sign: 'Nice to meet you', meaning: 'Nice to meet you', description: 'Combine signs for nice, meet, you' },
      { sign: 'I understand', meaning: 'I understand', description: 'Point to self, then tap forehead' },
      { sign: 'I dont understand', meaning: 'I dont understand', description: 'Point to self, shake head' },
      { sign: 'What is your name?', meaning: 'What is your name?', description: 'Index finger curves, then name sign' },
      { sign: 'My name is...', meaning: 'My name is...', description: 'Point to self, then name sign' },
    ],
  }

  const currentSigns = signsData[selectedCategory] || []
  const filteredSigns = currentSigns.filter(sign =>
    sign.sign.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sign.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#172B4D]">Learn Sign Language</h1>
          <p className="text-gray-600 mt-2">Master Indian Sign Language with our interactive tutorials</p>
        </div>

        {/* Info Banner */}
        <div className="card bg-blue-50 border-blue-200 mb-8">
          <div className="flex items-start space-x-4">
            <BookOpen className="h-6 w-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold text-[#172B4D] mb-2">About This Learning Module</h3>
              <p className="text-gray-600 text-sm">
                This module provides basic sign language references for learning purposes. 
                For accurate sign language instruction, we recommend learning from certified sign language instructors 
                and using official educational resources. These descriptions are simplified guides and may not capture 
                all nuances of proper sign language.
              </p>
            </div>
          </div>
        </div>

        {/* Search and Categories */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search signs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Signs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSigns.map((sign, index) => (
            <div
              key={index}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setExpandedSign(expandedSign === index ? null : index)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Hand className="h-6 w-6 text-primary" />
                </div>
                {expandedSign === index ? (
                  <ChevronUp className="h-5 w-5 text-gray-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-[#172B4D] mb-1">{sign.sign}</h3>
              <p className="text-gray-600 text-sm mb-2">{sign.meaning}</p>
              {expandedSign === index && (
                <div className="pt-3 border-t">
                  <p className="text-sm text-gray-600">
                    <strong>Description:</strong> {sign.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredSigns.length === 0 && (
          <div className="card text-center py-12">
            <Search className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600">No signs found matching your search</p>
          </div>
        )}

        {/* Additional Resources */}
        <div className="mt-8 card">
          <h3 className="text-xl font-semibold mb-4">Additional Learning Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="https://www.indiansignlanguage.org"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <h4 className="font-medium mb-1">Indian Sign Language Research</h4>
              <p className="text-sm text-gray-600">Official ISL research and resources</p>
            </a>
            <a
              href="https://www.signlanguage101.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <h4 className="font-medium mb-1">Sign Language 101</h4>
              <p className="text-sm text-gray-600">Online sign language courses</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LearningPage

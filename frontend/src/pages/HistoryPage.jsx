import { useState, useEffect } from 'react'
import { Clock, Trash2, Copy, Search, Filter } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const HistoryPage = () => {
  const { user } = useAuth()
  const [translations, setTranslations] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await api.get('/history')
      setTranslations(response.data || [])
    } catch (error) {
      console.error('Error fetching history:', error)
      setTranslations([])
    } finally {
      setLoading(false)
    }
  }

  const deleteTranslation = async (id) => {
    if (!confirm('Are you sure you want to delete this translation?')) return

    try {
      await api.delete(`/history/${id}`)
      setTranslations(translations.filter(t => t._id !== id))
    } catch (error) {
      console.error('Error deleting translation:', error)
      alert('Failed to delete translation')
    }
  }

  const deleteAllHistory = async () => {
    if (!confirm('Are you sure you want to delete all translation history?')) return

    try {
      await api.delete('/history')
      setTranslations([])
    } catch (error) {
      console.error('Error deleting history:', error)
      alert('Failed to delete history')
    }
  }

  const copyText = (text) => {
    navigator.clipboard.writeText(text)
    alert('Text copied to clipboard!')
  }

  const filteredTranslations = translations.filter(translation => {
    const matchesSearch = translation.text?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || translation.status === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#172B4D]">Translation History</h1>
            <p className="text-gray-600 mt-2">View and manage your past translations</p>
          </div>
          {translations.length > 0 && (
            <button
              onClick={deleteAllHistory}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700"
            >
              <Trash2 className="h-5 w-5" />
              <span>Delete All</span>
            </button>
          )}
        </div>

        {/* Search and Filter */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search translations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Translations List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading history...</p>
          </div>
        ) : filteredTranslations.length === 0 ? (
          <div className="card text-center py-12">
            <Clock className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 mb-4">
              {searchTerm || filter !== 'all' ? 'No translations match your search' : 'No translation history yet'}
            </p>
            <p className="text-sm text-gray-500">
              Start translating to build your history
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTranslations.map((translation) => (
              <div key={translation._id} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="inline-block px-2 py-1 bg-blue-100 text-primary text-xs rounded-full">
                        {translation.language || 'ISL'}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(translation.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-lg text-[#172B4D] mb-2">{translation.text}</p>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        translation.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {translation.status || 'completed'}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => copyText(translation.text)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Copy text"
                    >
                      <Copy className="h-5 w-5 text-gray-600" />
                    </button>
                    <button
                      onClick={() => deleteTranslation(translation._id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-5 w-5 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default HistoryPage

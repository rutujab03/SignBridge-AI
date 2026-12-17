import { Link } from 'react-router-dom'
import { Hand, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useAuth()

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Hand className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-[#172B4D]">SignBridge AI</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-primary transition-colors">About</Link>
            <Link to="/learning" className="text-gray-600 hover:text-primary transition-colors">Learn Signs</Link>
            <Link to="/contact" className="text-gray-600 hover:text-primary transition-colors">Contact</Link>
            {user ? (
              <Link to="/dashboard" className="btn-primary">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-primary transition-colors">Login</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
              </>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <Link to="/" className="block text-gray-600 hover:text-primary">Home</Link>
            <Link to="/about" className="block text-gray-600 hover:text-primary">About</Link>
            <Link to="/learning" className="block text-gray-600 hover:text-primary">Learn Signs</Link>
            <Link to="/contact" className="block text-gray-600 hover:text-primary">Contact</Link>
            {user ? (
              <Link to="/dashboard" className="block btn-primary text-center">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="block text-gray-600 hover:text-primary">Login</Link>
                <Link to="/register" className="block btn-primary text-center">Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

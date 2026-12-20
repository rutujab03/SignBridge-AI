import { createContext, useContext, useState } from 'react'
import Toast from '../components/Toast'

const ToastContext = createContext()

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null)

  const showToast = (title, message = '', type = 'info', duration = 3000) => {
    setToast({ title, message, type })
    
    if (duration > 0) {
      setTimeout(() => {
        setToast(null)
      }, duration)
    }
  }

  const hideToast = () => {
    setToast(null)
  }

  const success = (title, message = '', duration = 3000) => {
    showToast(title, message, 'success', duration)
  }

  const error = (title, message = '', duration = 3000) => {
    showToast(title, message, 'error', duration)
  }

  const warning = (title, message = '', duration = 3000) => {
    showToast(title, message, 'warning', duration)
  }

  const info = (title, message = '', duration = 3000) => {
    showToast(title, message, 'info', duration)
  }

  return (
    <ToastContext.Provider value={{ showToast, hideToast, success, error, warning, info }}>
      {children}
      <Toast toast={toast} onClose={hideToast} />
    </ToastContext.Provider>
  )
}

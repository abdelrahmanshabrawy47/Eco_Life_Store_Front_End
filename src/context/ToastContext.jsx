import { useCallback, useEffect, useMemo, useState } from 'react'
import { ToastContext } from '../hooks/useToast'

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('')

  const showToast = useCallback((nextMessage) => {
    setMessage(nextMessage)
  }, [])

  useEffect(() => {
    if (!message) return undefined
    const timeoutId = window.setTimeout(() => setMessage(''), 3000)
    return () => window.clearTimeout(timeoutId)
  }, [message])

  const value = useMemo(() => ({ message, showToast }), [message, showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {message && <div className="toast" role="status" aria-live="polite">{message}</div>}
    </ToastContext.Provider>
  )
}

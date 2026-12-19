import { useCallback, useState } from 'react'
import { useLocation } from 'react-router'
import AssistantPanel from './AssistantPanel'
import './Assistant.css'

function AssistantButton() {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [openPath, setOpenPath] = useState('')
  const hidden = ['/login', '/register', '/checkout'].includes(pathname)
  const panelIsOpen = isOpen && openPath === pathname
  const closePanel = useCallback(() => setIsOpen(false), [])

  if (hidden) return null

  function togglePanel() {
    if (panelIsOpen) {
      setIsOpen(false)
      return
    }

    setOpenPath(pathname)
    setIsOpen(true)
  }

  return (
    <>
      <button
        className={panelIsOpen ? 'assistant-button assistant-button--open' : 'assistant-button'}
        type="button"
        aria-label={panelIsOpen ? 'Close Eco Life assistant' : 'Open Eco Life assistant'}
        aria-expanded={panelIsOpen}
        aria-controls="eco-life-assistant"
        onClick={togglePanel}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2 1-4.5a7.5 7.5 0 1 1 16-5Z" />
          <path d="M8 11h.01M12 11h.01M16 11h.01" />
        </svg>
      </button>
      {panelIsOpen && <AssistantPanel onClose={closePanel} />}
    </>
  )
}

export default AssistantButton

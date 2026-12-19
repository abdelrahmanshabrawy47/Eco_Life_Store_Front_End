import { useEffect, useRef } from 'react'
import AssistantMessage from './AssistantMessage'
import './AssistantMessageList.css'

function AssistantMessageList({ messages, typing, onAddProduct }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView?.({ block: 'end' })
  }, [messages, typing])

  return (
    <div className="assistant-panel__messages" aria-live="polite">
      {messages.map((message) => (
        <AssistantMessage
          key={message.id}
          message={message}
          onAddProduct={onAddProduct}
        />
      ))}
      {typing && (
        <p className="assistant-panel__typing" role="status">Eco Life assistant is typing…</p>
      )}
      <div ref={bottomRef} />
    </div>
  )
}

export default AssistantMessageList

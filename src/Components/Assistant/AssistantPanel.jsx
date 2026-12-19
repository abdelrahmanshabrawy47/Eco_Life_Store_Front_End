import { useEffect, useRef, useState } from 'react'
import AssistantMessage from './AssistantMessage'
import { useAuth } from '../../hooks/useAuth'
import { useCartItems } from '../../hooks/useCartItems'
import { useToast } from '../../hooks/useToast'
import { api } from '../../lib/api'
import { replyTo } from '../../lib/assistant'

const QUICK_REPLIES = ['Delivery', 'Returns', 'Find a product', 'My orders']

function AssistantPanel({ onClose }) {
  const { user } = useAuth()
  const { addItem } = useCartItems()
  const { showToast } = useToast()
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: 'assistant',
      text: 'Hello. What can I help you with?',
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [awaitingProductQuery, setAwaitingProductQuery] = useState(false)
  const inputRef = useRef(null)
  const bottomRef = useRef(null)
  const nextMessageId = useRef(1)
  const busyRef = useRef(false)
  const mountedRef = useRef(false)
  const requestControllerRef = useRef(null)

  useEffect(() => {
    mountedRef.current = true
    inputRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      mountedRef.current = false
      requestControllerRef.current?.abort()
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  useEffect(() => {
    bottomRef.current?.scrollIntoView?.({ block: 'end' })
  }, [messages, typing])

  async function sendMessage(rawText) {
    const text = rawText.trim()
    if (!text || busyRef.current) return

    busyRef.current = true
    setTyping(true)
    setInput('')
    setMessages((currentMessages) => [
      ...currentMessages,
      { id: nextMessageId.current++, role: 'user', text },
    ])

    let reply = replyTo(text, { user, awaitingProductQuery })
    if (reply.action?.type === 'lookup-products' || reply.action?.type === 'lookup-orders') {
      const controller = new AbortController()
      requestControllerRef.current = controller

      try {
        if (reply.action.type === 'lookup-products') {
          const response = await api.get('/products', { signal: controller.signal })
          if (controller.signal.aborted) return
          reply = replyTo(text, {
            user,
            awaitingProductQuery,
            products: Array.isArray(response.data) ? response.data : [],
            productsLoaded: true,
          })
        } else {
          const response = await api.get('/orders', { signal: controller.signal })
          if (controller.signal.aborted) return
          reply = replyTo(text, {
            user,
            orders: Array.isArray(response.data) ? response.data : [],
            ordersLoaded: true,
          })
        }
      } catch (error) {
        if (error.name === 'AbortError' || controller.signal.aborted) return
        reply = {
          text: reply.action.type === 'lookup-products'
            ? 'I could not load the product catalogue right now. Please try again later.'
            : 'I could not load your orders right now. Please try again later.',
        }
      }
    }

    await new Promise((resolve) => window.setTimeout(resolve, 400))
    if (!mountedRef.current) return

    setAwaitingProductQuery(reply.action?.type === 'await-product-query')
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: nextMessageId.current++,
        role: 'assistant',
        text: reply.text,
        products: reply.products,
        action: reply.action?.type === 'link' ? reply.action : undefined,
      },
    ])
    setTyping(false)
    busyRef.current = false
    requestControllerRef.current = null
  }

  async function handleAddProduct(product) {
    if (!user) {
      showToast('Sign in to add items to your cart')
      return
    }

    try {
      await addItem(product)
      showToast('Added to cart')
    } catch (error) {
      showToast(error.message)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    sendMessage(input)
  }

  return (
    <section className="assistant-panel" id="eco-life-assistant" aria-label="Eco Life assistant">
      <header className="assistant-panel__header">
        <h2>Eco Life assistant</h2>
        <button type="button" aria-label="Close assistant" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      <div className="assistant-panel__messages" aria-live="polite">
        {messages.map((message) => (
          <AssistantMessage
            key={message.id}
            message={message}
            onAddProduct={handleAddProduct}
          />
        ))}
        {typing && (
          <p className="assistant-panel__typing" role="status">Eco Life assistant is typing…</p>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length === 1 && (
        <div className="assistant-panel__quick-replies" aria-label="Quick questions">
          {QUICK_REPLIES.map((quickReply) => (
            <button
              type="button"
              key={quickReply}
              disabled={typing}
              onClick={() => sendMessage(quickReply)}
            >
              {quickReply}
            </button>
          ))}
        </div>
      )}

      <form className="assistant-panel__form" onSubmit={handleSubmit}>
        <label className="assistant-panel__visually-hidden" htmlFor="assistant-message">
          Message the Eco Life assistant
        </label>
        <input
          id="assistant-message"
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask a question"
          autoComplete="off"
        />
        <button type="submit" disabled={typing || !input.trim()}>Send</button>
      </form>
    </section>
  )
}

export default AssistantPanel

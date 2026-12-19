import { useEffect, useRef, useState } from 'react'
import AssistantComposer from './AssistantComposer'
import AssistantMessageList from './AssistantMessageList'
import { useAuth } from '../../hooks/useAuth'
import { useCartItems } from '../../hooks/useCartItems'
import { useToast } from '../../hooks/useToast'
import { api } from '../../lib/api'
import { replyTo } from '../../lib/assistant'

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

      <AssistantMessageList
        messages={messages}
        typing={typing}
        onAddProduct={handleAddProduct}
      />

      <AssistantComposer
        showQuickReplies={messages.length === 1}
        typing={typing}
        input={input}
        inputRef={inputRef}
        onInputChange={setInput}
        onSendMessage={sendMessage}
      />
    </section>
  )
}

export default AssistantPanel

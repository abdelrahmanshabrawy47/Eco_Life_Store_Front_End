import { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import { useAuth } from '../hooks/useAuth'
import { CartContext } from '../hooks/useCartItems'

export function CartProvider({ children }) {
  const { user, loading: authLoading } = useAuth()
  const [rawItems, setRawItems] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    if (!user) {
      setRawItems([])
      setProducts([])
      setLoading(false)
      setError('')
      return
    }

    setLoading(true)
    setError('')
    try {
      const [cartResponse, productResponse] = await Promise.all([
        api.get('/cart-items'),
        api.get('/products'),
      ])
      setRawItems(Array.isArray(cartResponse.data) ? cartResponse.data : [])
      setProducts(Array.isArray(productResponse.data) ? productResponse.data : [])
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    if (!authLoading) {
      queueMicrotask(refresh)
    }
  }, [authLoading, refresh])

  const items = useMemo(() => rawItems.map((cartItem) => {
    const product = products.find((candidate) => String(candidate.id) === String(cartItem.product_id))
    return product ? { ...cartItem, product } : null
  }).filter(Boolean), [rawItems, products])

  const count = useMemo(
    () => items.reduce((total, item) => total + Number(item.quantity), 0),
    [items],
  )

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + Number(item.product.price) * Number(item.quantity), 0),
    [items],
  )

  const addItem = useCallback(async (product, quantity = 1) => {
    const existingItem = rawItems.find((item) => String(item.product_id) === String(product.id))
    if (existingItem) {
      await api.patch(`/cart-items/${existingItem.id}`, {
        quantity: Number(existingItem.quantity) + quantity,
      })
    } else {
      await api.post('/cart-items', {
        product_id: product.id,
        quantity,
      })
    }
    await refresh()
  }, [rawItems, refresh])

  const updateQuantity = useCallback(async (cartItemId, quantity) => {
    if (quantity < 1) return
    await api.patch(`/cart-items/${cartItemId}`, { quantity })
    await refresh()
  }, [refresh])

  const removeItem = useCallback(async (cartItemId) => {
    await api.delete(`/cart-items/${cartItemId}`)
    await refresh()
  }, [refresh])

  const clearCart = useCallback(async () => {
    const response = await api.get('/cart-items')
    const serverItems = Array.isArray(response.data) ? response.data : []
    await Promise.all(serverItems.map((item) => api.delete(`/cart-items/${item.id}`)))
    await refresh()
  }, [refresh])

  const value = useMemo(
    () => ({ items, count, subtotal, loading, error, addItem, updateQuantity, removeItem, clearCart, refresh }),
    [items, count, subtotal, loading, error, refresh, addItem, updateQuantity, removeItem, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

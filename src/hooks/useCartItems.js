import { createContext, useContext } from 'react'

export const CartContext = createContext(null)

export function useCartItems() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCartItems must be used within CartProvider')
  }
  return context
}

import CartItemRow from '../Components/CartItemRow'
import OrderSummary from '../Components/OrderSummary'
import EmptyState from '../Components/EmptyState'
import { useAuth } from '../hooks/useAuth'
import { useCartItems } from '../hooks/useCartItems'
import '../Styles/CartPage.css'

function CartPage() {
  const { user } = useAuth()
  const { items, subtotal, count, loading, error, updateQuantity, removeItem } = useCartItems()

  if (!user) {
    return <EmptyState title="Sign in to use your cart" actionLabel="Sign in" actionTo="/login" />
  }

  if (loading) {
    return (
      <section className="cart-page app-container" aria-label="Loading cart">
        <div className="cart-page__skeleton" />
        <div className="cart-page__skeleton" />
      </section>
    )
  }

  if (error) {
    return <section className="page-placeholder app-container" role="alert"><p>{error}</p></section>
  }

  if (items.length === 0) {
    return <EmptyState title="Your cart is empty" actionLabel="Browse products" actionTo="/products" />
  }

  return (
    <section className="cart-page app-container">
      <h1 className="t-display-l">Shopping cart</h1>
      <div className="cart-page__layout">
        <div className="cart-page__panel">
          {items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              onQuantityChange={updateQuantity}
              onRemove={removeItem}
            />
          ))}
        </div>
        <OrderSummary subtotal={subtotal} itemCount={count} />
      </div>
    </section>
  )
}

export default CartPage

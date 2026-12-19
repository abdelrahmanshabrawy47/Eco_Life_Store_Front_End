import { useState } from 'react'
import { useParams } from 'react-router'
import EmptyState from '../Components/EmptyState'
import { useProduct } from '../hooks/useProduct'
import { formatEGP } from '../lib/format'
import '../Styles/ProductPage.css'
import { useAuth } from '../hooks/useAuth'
import { useCartItems } from '../hooks/useCartItems'
import { useToast } from '../hooks/useToast'

function ProductPage() {
  const { id } = useParams()
  const [quantitySelection, setQuantitySelection] = useState({ id, quantity: 1 })
  const quantity = quantitySelection.id === id ? quantitySelection.quantity : 1
  const { product, loading, error, retry } = useProduct(id)
  const { user } = useAuth()
  const { addItem } = useCartItems()
  const { showToast } = useToast()

  if (loading) {
    return (
      <section className="product-detail app-container" aria-label="Loading product">
        <div className="product-detail__skeleton product-detail__image" />
        <div className="product-detail__skeleton product-detail__text" />
      </section>
    )
  }

  if (error) {
    return (
      <section className="page-placeholder app-container" role="alert">
        <div>
          <p>{error}</p>
          <button className="product-detail__action" type="button" onClick={retry}>Retry</button>
        </div>
      </section>
    )
  }

  if (!product) {
    return <EmptyState title="Product not found" actionLabel="Back to products" actionTo="/products" />
  }

  const stock = Number(product.stock)
  const soldOut = stock === 0
  const stockMessage = soldOut ? 'Sold out' : stock < 5 ? `Only ${stock} left` : 'In stock'

  async function handleAddToCart() {
    if (!user) {
      showToast('Sign in to add items to your cart')
      return
    }
    await addItem(product, quantity)
    showToast('Added to cart')
  }

  return (
    <section className="product-detail app-container">
      <div className="product-detail__media">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="product-detail__fallback">{product.name?.charAt(0).toUpperCase()}</div>
        )}
      </div>
      <div className="product-detail__content">
        <p className="t-label">Product</p>
        <h1 className="t-display-l">{product.name}</h1>
        <p className="t-price">{formatEGP(product.price)}</p>
        <p className={soldOut ? 'product-detail__stock product-detail__stock--sold-out' : 'product-detail__stock'}>{stockMessage}</p>
        {product.material && <p><strong>Material:</strong> {product.material}</p>}
        {product.eco_score != null && <p><strong>Eco score:</strong> {product.eco_score}</p>}
        <div className="product-detail__purchase">
          <div className="product-detail__stepper" aria-label="Quantity">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={soldOut || quantity <= 1}
              onClick={() => setQuantitySelection({ id, quantity: Math.max(1, quantity - 1) })}
            >
              -
            </button>
            <span aria-live="polite">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={soldOut || quantity >= stock}
              onClick={() => setQuantitySelection({ id, quantity: Math.min(stock, quantity + 1) })}
            >
              +
            </button>
          </div>
          <button className="product-detail__action" type="button" disabled={soldOut} onClick={handleAddToCart}>
            Add to cart
          </button>
        </div>
        <aside className="product-detail__delivery">
          <h2>Delivery and returns</h2>
          <p>Free delivery over EGP 1,000; otherwise EGP 60.</p>
          <p>Delivery in 2-4 working days. 14-day returns on unopened items.</p>
        </aside>
      </div>
    </section>
  )
}

export default ProductPage

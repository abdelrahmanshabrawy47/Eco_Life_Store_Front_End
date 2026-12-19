import { Link } from 'react-router'
import { formatEGP } from '../lib/format'
import { useAuth } from '../hooks/useAuth'
import { useCartItems } from '../hooks/useCartItems'
import { useToast } from '../hooks/useToast'
import '../Styles/ProductCard.css'

function ProductCard({ product, categoryName, onAddToCart }) {
  const { user } = useAuth()
  const { addItem } = useCartItems()
  const { showToast } = useToast()
  const soldOut = Number(product.stock) === 0

  async function handleAddToCart() {
    if (!user) {
      showToast('Sign in to add items to your cart')
      return
    }
    await addItem(product)
    showToast('Added to cart')
  }

  return (
    <article className={soldOut ? 'product-card product-card--sold-out' : 'product-card'}>
      <div className="product-card__image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="product-card__fallback">{product.name?.charAt(0).toUpperCase()}</div>
        )}
        {soldOut && <span className="product-card__sold-out">Sold out</span>}
      </div>

      <div className="product-card__body">
        <p className="product-card__category">{categoryName || 'Uncategorized'}</p>
        <h2 className="product-card__title">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h2>
        <p className="t-price">{formatEGP(product.price)}</p>
        <div className="product-card__chips">
          {product.material && <span className="product-card__chip">{product.material}</span>}
          {product.eco_score != null && <span className="product-card__chip">ECO {product.eco_score}</span>}
        </div>
        <button
          className="product-card__action"
          type="button"
          disabled={soldOut}
          onClick={onAddToCart || handleAddToCart}
        >
          Add to cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard
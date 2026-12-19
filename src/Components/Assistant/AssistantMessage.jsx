import { Link } from 'react-router'
import { formatEGP } from '../../lib/format'

function AssistantMessage({ message, onAddProduct }) {
  return (
    <article className={`assistant-message assistant-message--${message.role}`}>
      <div className="assistant-message__bubble">
        <p>{message.text}</p>
        {message.products?.length > 0 && (
          <div className="assistant-message__products">
            {message.products.map((product) => (
              <article className="assistant-product" key={product.id}>
                <Link className="assistant-product__link" to={`/products/${product.id}`}>
                  <div className="assistant-product__image">
                    {product.image
                      ? <img src={product.image} alt="" />
                      : <span>{product.name?.charAt(0).toUpperCase()}</span>}
                  </div>
                  <span className="assistant-product__details">
                    <strong>{product.name}</strong>
                    <span>{formatEGP(product.price)}</span>
                  </span>
                </Link>
                <button
                  type="button"
                  disabled={Number(product.stock) === 0}
                  onClick={() => onAddProduct(product)}
                >
                  Add to cart
                </button>
              </article>
            ))}
          </div>
        )}
        {message.action?.type === 'link' && (
          <Link className="assistant-message__action" to={message.action.to}>
            {message.action.label}
          </Link>
        )}
      </div>
    </article>
  )
}

export default AssistantMessage

import { formatEGP } from '../lib/format'
import '../Styles/CartItemRow.css'

function CartItemRow({ item, onQuantityChange, onRemove }) {
  const quantity = Number(item.quantity)
  const lineTotal = Number(item.product.price) * quantity

  return (
    <article className="cart-item">
      <div className="cart-item__image">
        {item.product.image ? (
          <img src={item.product.image} alt={item.product.name} />
        ) : (
          <span>{item.product.name?.charAt(0).toUpperCase()}</span>
        )}
      </div>
      <div className="cart-item__body">
        <h2 className="t-heading">{item.product.name}</h2>
        <p className="cart-item__unit">Unit price: {formatEGP(item.product.price)}</p>
        <div className="cart-item__stepper" aria-label={`Quantity for ${item.product.name}`}>
          <button type="button" disabled={quantity <= 1} onClick={() => onQuantityChange(item.id, quantity - 1)}>−</button>
          <span aria-live="polite">{quantity}</span>
          <button type="button" disabled={quantity >= Number(item.product.stock)} onClick={() => onQuantityChange(item.id, quantity + 1)}>+</button>
        </div>
      </div>
      <div className="cart-item__actions">
        <p className="t-price">{formatEGP(lineTotal)}</p>
        <button type="button" className="cart-item__remove" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </article>
  )
}

export default CartItemRow
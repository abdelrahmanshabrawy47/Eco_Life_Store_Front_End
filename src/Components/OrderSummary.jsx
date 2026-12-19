import { Link } from 'react-router'
import { formatEGP } from '../lib/format'
import '../Styles/OrderSummary.css'

function OrderSummary({ subtotal, itemCount, showCta = true }) {
  return (
    <aside className="order-summary">
      <h2 className="t-heading">Order summary</h2>
      <div className="order-summary__row">
        <span>Items</span>
        <strong>{itemCount}</strong>
      </div>
      <div className="order-summary__row">
        <span>Subtotal</span>
        <strong className="t-price">{formatEGP(subtotal)}</strong>
      </div>
      <div className="order-summary__total">
        <span>Total</span>
        <strong className="t-heading">{formatEGP(subtotal)}</strong>
      </div>
      {showCta && (
        <Link
          className={itemCount === 0 ? 'order-summary__cta order-summary__cta--disabled' : 'order-summary__cta'}
          to={itemCount === 0 ? '#' : '/checkout'}
          aria-disabled={itemCount === 0}
          onClick={(event) => itemCount === 0 && event.preventDefault()}
        >
          Proceed to checkout
        </Link>
      )}
    </aside>
  )
}

export default OrderSummary
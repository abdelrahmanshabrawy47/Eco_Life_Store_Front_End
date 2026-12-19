import OrderSummary from './OrderSummary'
import './ReviewPanel.css'

function ReviewPanel({ subtotal, itemCount, pending, disabled, onPlaceOrder }) {
  return (
    <div className="checkout-page__review">
      <OrderSummary subtotal={subtotal} itemCount={itemCount} showCta={false} />
      <div className="checkout-review-controls">
        <h2 className="t-heading">Payment method</h2>
        <p className="checkout-payment">Cash on delivery</p>
        <button
          className="checkout-page__submit"
          type="button"
          disabled={pending || disabled}
          onClick={onPlaceOrder}
        >
          {pending ? 'Placing order...' : 'Place order'}
        </button>
      </div>
    </div>
  )
}

export default ReviewPanel

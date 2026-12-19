import { Link } from 'react-router'
import { formatEGP } from '../lib/format'
import './CheckoutSuccess.css'

function CheckoutSuccess({ order }) {
  return (
    <section className="checkout-success app-container">
      <h1 className="t-display-l">Order confirmed</h1>
      <p>Order number: <strong>{order.order_number}</strong></p>
      <p>Total: <strong>{formatEGP(order.total)}</strong></p>
      <Link className="checkout-success__cta" to={`/orders/${order.id}`}>View order</Link>
    </section>
  )
}

export default CheckoutSuccess

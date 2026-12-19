import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import EmptyState from '../Components/EmptyState'
import { api } from '../lib/api'
import { formatEGP, formatDate } from '../lib/format'
import '../Styles/OrderPage.css'

function OrderPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadOrder() {
      try {
        const response = await api.get(`/orders/${id}`, { signal: controller.signal })
        if (!controller.signal.aborted) {
          setOrder(response.data)
          setLoading(false)
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          if (requestError.status === 404) {
            setOrder(null)
          } else {
            setError(requestError.message)
          }
          setLoading(false)
        }
      }
    }
    loadOrder()
    return () => controller.abort()
  }, [id])

  if (loading) {
    return <section className="order-page app-container" aria-label="Loading order"><div className="order-page__skeleton" /></section>
  }

  if (error) {
    if (error === 'Forbidden') {
      return <EmptyState title="This order is not yours" actionLabel="View orders" actionTo="/orders" />
    }
    return <section className="page-placeholder app-container" role="alert"><p>{error}</p></section>
  }

  if (!order) {
    return <EmptyState title="Order not found" actionLabel="View orders" actionTo="/orders" />
  }

  const items = Array.isArray(order.items) ? order.items : []

  return (
    <section className="order-page app-container">
      <div className="order-page__header">
        <div>
          <p className="t-label">Order</p>
          <h1 className="t-display-l">{order.order_number}</h1>
        </div>
        <Link className="order-page__back" to="/orders">Back to orders</Link>
      </div>
      <div className="order-page__grid">
        <div className="order-page__panel">
          {items.map((item) => (
            <article className="order-item" key={item.id}>
              <div>
                <h2 className="t-heading">{item.product_name || item.name || `Product ${item.product_id}`}</h2>
                <p>Quantity: {item.quantity}</p>
              </div>
              <div>
                <p>Unit price: {formatEGP(item.unit_price)}</p>
                <p className="t-price">{formatEGP(Number(item.quantity) * Number(item.unit_price))}</p>
              </div>
            </article>
          ))}
        </div>
        <aside className="order-page__summary">
          <h2 className="t-heading">Order details</h2>
          <p><span>Status</span><strong>{order.status}</strong></p>
          <p><span>Payment</span><strong>{order.payment_method}</strong></p>
          <p><span>Payment status</span><strong>{order.payment_status}</strong></p>
          <p><span>Placed</span><strong>{formatDate(order.placed_at)}</strong></p>
          <p><span>Address</span><strong>{order.address?.recipient_name || `Address ${order.address_id}`}</strong></p>
          <div className="order-page__total">
            <span>Total</span>
            <strong className="t-heading">{formatEGP(order.total)}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default OrderPage

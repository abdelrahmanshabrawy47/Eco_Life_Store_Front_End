import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import EmptyState from '../Components/EmptyState'
import { api } from '../lib/api'
import { formatEGP, formatDate } from '../lib/format'
import '../Styles/OrdersPage.css'

function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadOrders() {
      try {
        const response = await api.get('/orders', { signal: controller.signal })
        if (!controller.signal.aborted) {
          setOrders(Array.isArray(response.data) ? [...response.data].sort((first, second) =>
            new Date(second.placed_at) - new Date(first.placed_at),
          ) : [])
          setLoading(false)
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError(requestError.message)
          setLoading(false)
        }
      }
    }
    loadOrders()
    return () => controller.abort()
  }, [])

  if (loading) {
    return <section className="orders-page app-container" aria-label="Loading orders"><div className="orders-page__skeleton" /></section>
  }

  if (error) {
    return <section className="page-placeholder app-container" role="alert"><p>{error}</p></section>
  }

  if (orders.length === 0) {
    return <EmptyState title="No orders" actionLabel="Browse products" actionTo="/products" />
  }

  return (
    <section className="orders-page app-container">
      <h1 className="t-display-l">Orders</h1>
      <div className="orders-page__list">
        {orders.map((order) => {
          const status = String(order.status).toLowerCase()
          const paymentStatus = String(order.payment_status).toLowerCase()
          const statusClass = status === 'cancelled' || status === 'failed' || paymentStatus === 'failed'
            ? 'orders-page__badge--danger'
            : 'orders-page__badge--forest'

          return (
            <Link className="order-card" to={`/orders/${order.id}`} key={order.id}>
              <div>
                <p className="t-label">Order</p>
                <h2 className="t-heading">{order.order_number}</h2>
              </div>
              <div className="order-card__date">
                <p>{formatDate(order.placed_at)}</p>
              </div>
              <div className="order-card__status">
                <p className="t-label">Status</p>
                <span className={`orders-page__badge ${statusClass}`}>{order.status}</span>
                <span className={`orders-page__payment ${statusClass}`}>{order.payment_status}</span>
              </div>
              <p className="t-price">{formatEGP(order.total)}</p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default OrdersPage

import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import OrderSummary from '../Components/OrderSummary'
import EmptyState from '../Components/EmptyState'
import { api } from '../lib/api'
import { formatEGP } from '../lib/format'
import { useCartItems } from '../hooks/useCartItems'
import { useToast } from '../hooks/useToast'
import '../Styles/CheckoutPage.css'

function CheckoutPage() {
  const { subtotal, count, refresh } = useCartItems()
  const { showToast } = useToast()
  const [addresses, setAddresses] = useState([])
  const [selectedAddressId, setSelectedAddressId] = useState('')
  const [loading, setLoading] = useState(true)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [successOrder, setSuccessOrder] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    async function loadAddresses() {
      try {
        const response = await api.get('/addresses', { signal: controller.signal })
        if (!controller.signal.aborted) {
          const availableAddresses = Array.isArray(response.data) ? response.data : []
          setAddresses(availableAddresses)
          const defaultAddress = availableAddresses.find((address) => address.is_default)
          setSelectedAddressId(defaultAddress?.id ? String(defaultAddress.id) : '')
          setLoading(false)
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError(requestError.message)
          setLoading(false)
        }
      }
    }
    loadAddresses()
    return () => controller.abort()
  }, [])

  async function submitOrder(event) {
    event.preventDefault()
    setPending(true)
    setError('')

    try {
      const response = await api.post('/orders', {
        address_id: Number(selectedAddressId),
        payment_method: 'cash_on_delivery',
      })
      setSuccessOrder(response.data)
      await refresh()
      showToast('Order placed')
    } catch (requestError) {
      if (requestError.status === 422 && requestError.message === 'The cart is empty.') {
        setError('The cart is empty.')
        await refresh()
      } else if (requestError.status === 422 && requestError.message?.startsWith('Insufficient stock for product:')) {
        setError(requestError.message)
        await refresh()
      } else if (requestError.status === 403 && requestError.message === 'Address does not belong to the authenticated user.') {
        setError(requestError.message)
        const response = await api.get('/addresses')
        setAddresses(Array.isArray(response.data) ? response.data : [])
      } else {
        setError(requestError.message)
      }
    } finally {
      setPending(false)
    }
  }

  if (successOrder) {
    return (
      <section className="checkout-success app-container">
        <h1 className="t-display-l">Order confirmed</h1>
        <p>Order number: <strong>{successOrder.order_number}</strong></p>
        <p>Total: <strong>{formatEGP(successOrder.total)}</strong></p>
        <Link className="checkout-success__cta" to={`/orders/${successOrder.id}`}>View order</Link>
      </section>
    )
  }

  if (loading) {
    return <section className="checkout-page app-container" aria-label="Loading checkout"><div className="checkout-page__skeleton" /></section>
  }

  if (count === 0) {
    return (
      <section className="checkout-page app-container">
        <EmptyState title="The cart is empty." actionLabel="Return to cart" actionTo="/cart" />
      </section>
    )
  }

  return (
    <section className="checkout-page app-container">
      <h1 className="t-display-l">Checkout</h1>
      {error && (
        <div className="checkout-page__error" role="alert">
          <p>{error}</p>
          {error === 'The cart is empty.' && <Link to="/cart">Return to cart</Link>}
        </div>
      )}
      <form className="checkout-page__layout" onSubmit={submitOrder}>
        <div className="checkout-page__panel">
          <h2 className="t-heading">Delivery address</h2>
          {addresses.length === 0 ? (
            <p>No addresses available. <Link to="/addresses">Add an address</Link></p>
          ) : (
            <div className="checkout-addresses">
              {addresses.map((address) => (
                <label className="checkout-address" key={address.id}>
                  <input
                    type="radio"
                    name="address"
                    value={address.id}
                    checked={selectedAddressId === String(address.id)}
                    onChange={() => setSelectedAddressId(String(address.id))}
                  />
                  <span>
                    <strong>{address.recipient_name}</strong>
                    <span>{address.street}, {address.city} {address.postal_code}</span>
                    <span>{address.phone}</span>
                  </span>
                </label>
              ))}
            </div>
          )}
          <h2 className="t-heading">Payment method</h2>
          <p className="checkout-payment">Cash on delivery</p>
          <button
            className="checkout-page__submit"
            type="submit"
            disabled={pending || !selectedAddressId || addresses.length === 0}
          >
            {pending ? 'Placing order...' : 'Place order'}
          </button>
        </div>
        <OrderSummary subtotal={subtotal} itemCount={count} />
      </form>
    </section>
  )
}

export default CheckoutPage

import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import AddressPicker from '../Components/AddressPicker'
import EmptyState from '../Components/EmptyState'
import ReviewPanel from '../Components/ReviewPanel'
import CheckoutSuccess from '../Components/CheckoutSuccess'
import { api } from '../lib/api'
import { useCartItems } from '../hooks/useCartItems'
import { useToast } from '../hooks/useToast'
import '../Styles/CheckoutPage.css'

function CheckoutPage() {
  const { subtotal, count, refresh, clearCart } = useCartItems()
  const { showToast } = useToast()
  const [addresses, setAddresses] = useState([])
  const [selectedAddressId, setSelectedAddressId] = useState('')
  const [deliveryMode, setDeliveryMode] = useState('saved')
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
          if (availableAddresses.length === 0) {
            setDeliveryMode('new')
          }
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

  async function createDeliveryAddress(addressDetails) {
    const response = await api.post('/addresses', addressDetails)
    const address = response.data

    if (!address?.id) {
      throw new Error('The address was saved, but the server did not return its ID. Please refresh checkout.')
    }

    setAddresses((currentAddresses) => [...currentAddresses, address])
    setSelectedAddressId(String(address.id))
    setDeliveryMode('saved')
    showToast('Delivery address saved')
  }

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
      try {
        await clearCart()
        showToast('Order placed')
      } catch (clearError) {
        await refresh()
        showToast(`Order placed, but the cart could not be cleared: ${clearError.message}`)
      }
    } catch (requestError) {
      if (requestError.status === 422 && requestError.message === 'The cart is empty.') {
        setError('The cart is empty.')
        await refresh()
      } else if (requestError.status === 422 && requestError.message?.startsWith('Insufficient stock for product:')) {
        setError(requestError.message)
        await refresh()
      } else if (requestError.status === 403 && requestError.message === 'Address does not belong to the authenticated user.') {
        setError(requestError.message)
        try {
          const response = await api.get('/addresses')
          const availableAddresses = Array.isArray(response.data) ? response.data : []
          setAddresses(availableAddresses)
          const defaultAddress = availableAddresses.find((address) => address.is_default)
          setSelectedAddressId(defaultAddress?.id ? String(defaultAddress.id) : '')
        } catch (refreshError) {
          setError(`${requestError.message} Address refresh failed: ${refreshError.message}`)
        }
        showToast(requestError.message)
      } else {
        setError(requestError.message)
        showToast(requestError.message)
      }
    } finally {
      setPending(false)
    }
  }

  if (successOrder) {
    return <CheckoutSuccess order={successOrder} />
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
        <AddressPicker
          addresses={addresses}
          deliveryMode={deliveryMode}
          selectedAddressId={selectedAddressId}
          onSelectAddress={(addressId) => {
            setDeliveryMode('saved')
            setSelectedAddressId(String(addressId))
          }}
          onSelectNewAddress={() => setDeliveryMode('new')}
          onCancelNewAddress={() => setDeliveryMode('saved')}
          onCreateAddress={createDeliveryAddress}
        />
        <ReviewPanel
          subtotal={subtotal}
          itemCount={count}
          pending={pending}
          disabled={deliveryMode === 'new' || !selectedAddressId}
        />
      </form>
    </section>
  )
}

export default CheckoutPage

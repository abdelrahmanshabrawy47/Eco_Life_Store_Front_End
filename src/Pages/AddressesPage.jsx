import { useEffect, useState } from 'react'
import AddressForm from '../Components/AddressForm'
import AddressCard from '../Components/AddressCard'
import EmptyState from '../Components/EmptyState'
import { api } from '../lib/api'
import { useToast } from '../hooks/useToast'
import '../Styles/AddressesPage.css'

function AddressesPage() {
  const { showToast } = useToast()
  const [addresses, setAddresses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingAddress, setEditingAddress] = useState(null)
  const [showForm, setShowForm] = useState(false)

  async function loadAddresses(signal) {
    try {
      const response = await api.get('/addresses', { signal })
      setAddresses(Array.isArray(response.data) ? response.data : [])
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError(requestError.message)
      }
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()
    async function fetchAddresses() {
      try {
        const response = await api.get('/addresses', { signal: controller.signal })
        if (!controller.signal.aborted) {
          setAddresses(Array.isArray(response.data) ? response.data : [])
          setLoading(false)
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError(requestError.message)
          setLoading(false)
        }
      }
    }
    fetchAddresses()
    return () => controller.abort()
  }, [])

  async function createAddress(form) {
    await api.post('/addresses', form)
    setShowForm(false)
    showToast('Address added')
    await loadAddresses()
  }

  async function updateAddress(form) {
    await api.patch(`/addresses/${editingAddress.id}`, form)
    setEditingAddress(null)
    setShowForm(false)
    showToast('Address updated')
    await loadAddresses()
  }

  async function deleteAddress(addressId) {
    await api.delete(`/addresses/${addressId}`)
    showToast('Address deleted')
    await loadAddresses()
  }

  function startEditing(address) {
    setEditingAddress(address)
    setShowForm(true)
  }

  if (loading) {
    return <section className="addresses-page app-container" aria-label="Loading addresses"><div className="addresses-page__skeleton" /></section>
  }

  if (error) {
    return <section className="page-placeholder app-container" role="alert"><p>{error}</p></section>
  }

  return (
    <section className="addresses-page app-container">
      <div className="addresses-page__header">
        <h1 className="t-display-l">Addresses</h1>
        <button type="button" onClick={() => {
          setEditingAddress(null)
          setShowForm((currentState) => !currentState)
        }}>
          {showForm ? 'Close' : 'Add address'}
        </button>
      </div>
      {showForm && (
        <AddressForm
          key={editingAddress?.id || 'new-address'}
          address={editingAddress}
          onSubmit={editingAddress ? updateAddress : createAddress}
          onCancel={() => {
            setEditingAddress(null)
            setShowForm(false)
          }}
        />
      )}
      {addresses.length === 0 ? (
        <EmptyState title="No addresses" description="Add an address for checkout." />
      ) : (
        <div className="addresses-page__list">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onEdit={startEditing}
              onDelete={deleteAddress}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default AddressesPage

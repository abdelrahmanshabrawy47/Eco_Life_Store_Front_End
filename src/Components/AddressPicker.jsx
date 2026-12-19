import AddressForm from './AddressForm'
import './AddressPicker.css'

function AddressPicker({
  addresses,
  deliveryMode,
  selectedAddressId,
  onSelectAddress,
  onSelectNewAddress,
  onCancelNewAddress,
  onCreateAddress,
}) {
  return (
    <div className="checkout-page__panel">
      <h2 className="t-heading">Delivery details</h2>
      {addresses.map((address) => (
        <label className="checkout-address" key={address.id}>
          <input
            type="radio"
            name="address"
            value={address.id}
            checked={deliveryMode === 'saved' && selectedAddressId === String(address.id)}
            onChange={() => onSelectAddress(address.id)}
          />
          <span>
            <strong>{address.recipient_name}</strong>
            <span>{address.street}, {address.city} {address.postal_code}</span>
            <span>{address.phone}</span>
          </span>
        </label>
      ))}
      {addresses.length > 0 && (
        <label className="checkout-address checkout-address--new">
          <input
            type="radio"
            name="address"
            checked={deliveryMode === 'new'}
            onChange={onSelectNewAddress}
          />
          <span>Deliver to a new address</span>
        </label>
      )}
      {deliveryMode === 'new' && (
        <div className="checkout-page__new-address">
          <AddressForm
            key="checkout-new-address"
            onSubmit={onCreateAddress}
            onCancel={addresses.length > 0 ? onCancelNewAddress : undefined}
            submitLabel="Save delivery address"
          />
        </div>
      )}
    </div>
  )
}

export default AddressPicker

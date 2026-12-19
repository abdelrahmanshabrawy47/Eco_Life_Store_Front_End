function AddressCard({ address, onEdit, onDelete }) {
  return (
    <article className="address-card">
      <div>
        <h2 className="t-heading">{address.recipient_name}</h2>
        {address.is_default && <span className="address-card__default">Default</span>}
        <p>{address.street}</p>
        <p>{address.city} {address.postal_code}</p>
        <p>{address.phone}</p>
      </div>
      <div className="address-card__actions">
        <button type="button" onClick={() => onEdit(address)}>Edit</button>
        <button type="button" onClick={() => onDelete(address.id)}>Delete</button>
      </div>
    </article>
  )
}

export default AddressCard

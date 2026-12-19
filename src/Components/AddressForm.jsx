import { useState } from 'react'
import './AddressForm.css'

const EMPTY_ADDRESS = {
  recipient_name: '',
  phone: '',
  city: '',
  street: '',
  postal_code: '',
  is_default: false,
}

function AddressForm({ address, onSubmit, onCancel, submitLabel = 'Save address' }) {
  const [form, setForm] = useState(address || EMPTY_ADDRESS)
  const [pending, setPending] = useState(false)
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value, type, checked } = event.target
    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setPending(true)
    setErrors({})
    try {
      await onSubmit({
        ...form,
        phone: form.phone.replace(/\s/g, ''),
      })
    } catch (error) {
      setErrors(error.errors || { form: [error.message] })
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="address-form" onSubmit={handleSubmit}>
      {errors.form && <p className="address-form__error" role="alert">{errors.form[0]}</p>}
      {[
        ['recipient_name', 'Recipient name', 'text'],
        ['phone', 'Phone', 'tel'],
        ['city', 'City', 'text'],
        ['street', 'Street', 'text'],
        ['postal_code', 'Postal code', 'text'],
      ].map(([name, label, type]) => (
        <div className="address-form__field" key={name}>
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            name={name}
            type={type}
            inputMode={name === 'phone' || name === 'postal_code' ? 'numeric' : undefined}
            value={form[name]}
            onChange={updateField}
            aria-invalid={Boolean(errors[name])}
          />
          {errors[name] && <p className="address-form__error">{errors[name][0]}</p>}
        </div>
      ))}
      <label className="address-form__default">
        <input type="checkbox" name="is_default" checked={Boolean(form.is_default)} onChange={updateField} />
        Default address
      </label>
      <div className="address-form__actions">
        <button type="submit" disabled={pending}>{pending ? 'Saving...' : submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}

export default AddressForm

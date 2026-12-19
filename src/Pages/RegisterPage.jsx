import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import '../Styles/AuthPage.css'

function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone: '',
  })
  const [errors, setErrors] = useState({})
  const [pending, setPending] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setPending(true)
    setErrors({})

    try {
      await register(form)
      navigate('/products', { replace: true })
    } catch (error) {
      setErrors(error.errors || { form: [error.message] })
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-page__panel">
        <h1 className="t-display-m">Create account</h1>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {errors.form && <p className="auth-form__error" role="alert">{errors.form[0]}</p>}
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} />
          {errors.name && <p className="auth-form__error">{errors.name[0]}</p>}

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={updateField} aria-invalid={Boolean(errors.email)} />
          {errors.email && <p className="auth-form__error">{errors.email[0]}</p>}

          <label htmlFor="phone">Phone (optional)</label>
          <input id="phone" name="phone" inputMode="numeric" value={form.phone} onChange={updateField} />

          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={updateField} aria-invalid={Boolean(errors.password)} />
          {errors.password && <p className="auth-form__error">{errors.password[0]}</p>}

          <label htmlFor="password_confirmation">Confirm password</label>
          <input id="password_confirmation" name="password_confirmation" type="password" value={form.password_confirmation} onChange={updateField} />

          <button className="auth-form__submit" type="submit" disabled={pending}>
            {pending ? 'Creating account...' : 'Create account'}
          </button>
        </form>
        <p>Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </section>
  )
}

export default RegisterPage

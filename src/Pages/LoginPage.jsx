import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import '../Styles/AuthPage.css'

function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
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
      await login(form)
      navigate(location.state?.from || '/products', { replace: true })
    } catch (error) {
      setErrors(error.errors || { form: [error.message] })
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-page__panel">
        <h1 className="t-display-m">Sign in</h1>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {errors.form && <p className="auth-form__error" role="alert">{errors.form[0]}</p>}
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={updateField} aria-invalid={Boolean(errors.email)} />
          {errors.email && <p className="auth-form__error">{errors.email[0]}</p>}

          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={updateField} aria-invalid={Boolean(errors.password)} />
          {errors.password && <p className="auth-form__error">{errors.password[0]}</p>}

          <button className="auth-form__submit" type="submit" disabled={pending}>
            {pending ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p>New to Eco Life? <Link to="/register">Create an account</Link></p>
      </div>
    </section>
  )
}

export default LoginPage

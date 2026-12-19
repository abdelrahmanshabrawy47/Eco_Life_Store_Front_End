import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import '../Styles/Navbar.css'

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function closeMenu() {
    setMenuOpen(false)
  }

  async function handleLogout() {
    closeMenu()
    await logout()
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="header__inner app-container">
        <Link className="wordmark" to="/" onClick={closeMenu} aria-label="Eco Life Store home">
          Eco <span>Life</span>
        </Link>

        <nav className="header__desktop-nav" aria-label="Main navigation">
          <NavLink className="header__nav-link" to="/">Home</NavLink>
          <NavLink className="header__nav-link" to="/products">Products</NavLink>
          <NavLink className="header__nav-link" to="/cart">Cart</NavLink>
          <NavLink className="header__nav-link" to="/orders">Orders</NavLink>
        </nav>

        <div className="header__actions">
          <Link className="header__cart" to="/cart" aria-label={`Cart with ${cartCount} items`} onClick={closeMenu}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            <span className="header__cart-count">{cartCount}</span>
          </Link>
          {user ? (
            <button className="header__account header__account-button" type="button" onClick={handleLogout}>
              {user.name?.split(' ')[0]} · Log out
            </button>
          ) : (
            <Link className="header__account" to="/login">Sign in</Link>
          )}
          <button
            className="header__menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((currentState) => !currentState)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <nav className={menuOpen ? 'header__mobile-nav header__mobile-nav--open' : 'header__mobile-nav'} aria-label="Mobile navigation">
        <NavLink className="header__nav-link" to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink className="header__nav-link" to="/products" onClick={closeMenu}>Products</NavLink>
        <NavLink className="header__nav-link" to="/cart" onClick={closeMenu}>Cart</NavLink>
        <NavLink className="header__nav-link" to="/orders" onClick={closeMenu}>Orders</NavLink>
        {user ? (
          <button className="header__nav-link header__mobile-account" type="button" onClick={handleLogout}>
            Log out
          </button>
        ) : (
          <NavLink className="header__nav-link" to="/login" onClick={closeMenu}>Sign in</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Navbar

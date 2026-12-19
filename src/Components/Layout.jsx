import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import '../Styles/Layout.css'
import { useCartItems } from '../hooks/useCartItems'
import AssistantButton from './Assistant/AssistantButton'

function Layout() {
  const { count } = useCartItems()
  const { pathname } = useLocation()
  return (
    <div className="app">
      <div className="announcement-bar" role="banner">
        <span className="announcement-bar__dot" aria-hidden="true" />
        <span>Free delivery over EGP 1,000 · Plastic-free packaging</span>
      </div>
      <Navbar cartCount={count} />
      <main className="site-main">
        <Outlet />
      </main>
      <AssistantButton key={pathname} />
      <Footer />
    </div>
  )
}

export default Layout

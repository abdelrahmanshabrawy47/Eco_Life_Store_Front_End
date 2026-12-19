import { Link } from 'react-router'
import '../Styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner app-container">
        <div className="footer__column">
          <Link className="footer__wordmark" to="/">Eco <span>Life</span></Link>
          <p>Thoughtful essentials for a lighter everyday footprint.</p>
        </div>

        <nav className="footer__column" aria-label="Footer navigation">
          <h2 className="footer__heading">Explore</h2>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">Orders</Link>
        </nav>

        <div className="footer__column">
          <h2 className="footer__heading">Contact</h2>
          <a href="mailto:hello@ecolife.store">hello@ecolife.store</a>
          <span>Cairo, Egypt</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
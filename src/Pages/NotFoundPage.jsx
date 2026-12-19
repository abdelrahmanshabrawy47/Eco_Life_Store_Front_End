import { Link } from 'react-router'
import '../Styles/NotFoundPage.css'

function NotFoundPage() {
  return (
    <section className="not-found">
      <h1 className="t-display-m">This page took a wrong turn</h1>
      <p>Return to the store and continue browsing sustainable essentials.</p>
      <Link className="not-found__cta" to="/products">Back to products</Link>
    </section>
  )
}

export default NotFoundPage

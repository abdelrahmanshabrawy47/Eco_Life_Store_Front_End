import { Link } from 'react-router'
import '../Styles/HomePage.css'

function HomePage() {
  return (
    <section className="home-hero">
      <div className="home-hero__inner app-container">
        <div className="home-hero__rule" aria-hidden="true" />
        <h1 className="t-display-xl">Live lightly.<br />Choose beautifully.</h1>
        <p className="home-hero__copy">
          Sustainable essentials for a thoughtful home and a lighter everyday footprint.
        </p>
        <Link className="home-hero__cta" to="/products">Browse products</Link>
      </div>
    </section>
  )
}

export default HomePage

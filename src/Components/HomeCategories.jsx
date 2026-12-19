import { Link } from 'react-router'
import EmptyState from './EmptyState'
import './HomeCategories.css'

function HomeCategories({ categories, loading, error, onRetry }) {
  const displayedCategories = categories.slice(0, 6)

  return (
    <section className="home-section home-section--categories">
      <div className="home-section__inner app-container">
        <div className="home-section__header">
          <h2 className="t-display-m">Shop by category</h2>
        </div>
        {loading ? (
          <div className="home-category-skeletons" aria-label="Loading categories">
            {Array.from({ length: 6 }, (_, index) => (
              <div className="home-category-skeleton" key={index} />
            ))}
          </div>
        ) : error ? (
          <div className="home-section__error" role="alert">
            <p>{error}</p>
            <button type="button" onClick={onRetry}>Retry</button>
          </div>
        ) : displayedCategories.length === 0 ? (
          <EmptyState title="No categories available" />
        ) : (
          <div className="home-categories">
            {displayedCategories.map((category) => (
              <Link className="home-category" key={category.id} to={`/products?category=${category.id}`}>
                <span>{category.name}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default HomeCategories

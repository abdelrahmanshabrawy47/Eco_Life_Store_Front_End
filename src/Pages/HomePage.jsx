import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import EmptyState from '../Components/EmptyState'
import ProductGrid from '../Components/ProductGrid'
import { useProducts } from '../hooks/useProducts'
import { api } from '../lib/api'
import { formatEGP } from '../lib/format'
import '../Styles/HomePage.css'

function HomePage() {
  const { products, loading: productsLoading, error: productsError, retry: retryProducts } = useProducts()
  const [categories, setCategories] = useState([])
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [categoriesError, setCategoriesError] = useState('')
  const [categoriesRetryCount, setCategoriesRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCategories() {
      setCategoriesError('')
      try {
        const response = await api.get('/categories', { signal: controller.signal })
        if (!controller.signal.aborted) {
          setCategories(Array.isArray(response.data) ? response.data : [])
          setCategoriesLoading(false)
        }
      } catch (requestError) {
        if (requestError.name !== 'AbortError' && !controller.signal.aborted) {
          setCategoriesError(requestError.message)
          setCategoriesLoading(false)
        }
      }
    }

    loadCategories()
    return () => controller.abort()
  }, [categoriesRetryCount])

  const displayedCategories = useMemo(
    () => categories.slice(0, 6),
    [categories],
  )
  const newArrivals = useMemo(
    () => products.slice(0, 8),
    [products],
  )
  const heroProduct = useMemo(
    () => products.find((product) => product.image),
    [products],
  )

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__inner app-container">
          <div className="home-hero__content">
            <div className="home-hero__rule" aria-hidden="true" />
            <h1 className="t-display-xl">Live lightly. Choose beautifully.</h1>
            <p className="home-hero__copy">
              Sustainable essentials for a thoughtful home and a lighter everyday footprint.
            </p>
            <Link className="home-hero__cta" to="/products">Browse products</Link>
          </div>
          <div className="home-hero__panel">
            {heroProduct ? (
              <>
                <img src={heroProduct.image} alt={heroProduct.name} />
                <div className="home-hero__product-label">
                  <span>{heroProduct.name}</span>
                  <span>{formatEGP(heroProduct.price)}</span>
                </div>
              </>
            ) : (
              <div className="home-hero__wordmark">
                <div className="home-hero__rule" aria-hidden="true" />
                <span>Eco Life</span>
                <ul className="home-hero__values">
                  <li>Plastic-free packaging</li>
                  <li>Free delivery over EGP 1,000</li>
                  <li>Locally sourced</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="home-values" aria-label="Store values">
        <div className="home-values__inner app-container">
          <p><span>Delivery</span>Free delivery over EGP 1,000</p>
          <p><span>Packaging</span>Plastic-free packaging</p>
          <p><span>Source</span>Locally sourced</p>
        </div>
      </section>

      <section className="home-section home-section--categories">
        <div className="home-section__inner app-container">
          <div className="home-section__header">
            <h2 className="t-display-m">Shop by category</h2>
          </div>
          {categoriesLoading ? (
            <div className="home-category-skeletons" aria-label="Loading categories">
              {Array.from({ length: 6 }, (_, index) => (
                <div className="home-category-skeleton" key={index} />
              ))}
            </div>
          ) : categoriesError ? (
            <div className="home-section__error" role="alert">
              <p>{categoriesError}</p>
              <button type="button" onClick={() => {
                setCategoriesLoading(true)
                setCategoriesRetryCount((count) => count + 1)
              }}>
                Retry
              </button>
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

      <section className="home-brand-band">
        <div className="home-brand-band__inner app-container">
          <div className="home-hero__rule" aria-hidden="true" />
          <h2 className="t-display-l">Everything here is chosen to leave less behind.</h2>
          <p>No plastic in the packaging, no filler in the catalogue.</p>
        </div>
      </section>

      <section className="home-section home-section--arrivals">
        <div className="home-section__inner app-container">
          <div className="home-section__header">
            <h2 className="t-display-m">New arrivals</h2>
            <Link className="home-section__view-all" to="/products">View all</Link>
          </div>
          {productsLoading ? (
            <div className="home-product-skeletons" aria-label="Loading new arrivals">
              {Array.from({ length: 8 }, (_, index) => (
                <div className="home-product-skeleton" key={index}>
                  <div className="home-product-skeleton__image" />
                  <div className="home-product-skeleton__line" />
                  <div className="home-product-skeleton__line home-product-skeleton__line--short" />
                </div>
              ))}
            </div>
          ) : productsError ? (
            <div className="home-section__error" role="alert">
              <p>{productsError}</p>
              <button type="button" onClick={retryProducts}>Retry</button>
            </div>
          ) : newArrivals.length === 0 ? (
            <EmptyState title="No new arrivals" />
          ) : (
            <ProductGrid
              products={newArrivals}
              categories={categories}
              gridClassName="home-product-grid"
            />
          )}
        </div>
      </section>
    </>
  )
}

export default HomePage

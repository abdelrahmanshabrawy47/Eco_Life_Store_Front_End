import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import HomeCategories from '../Components/HomeCategories'
import HomeValues from '../Components/HomeValues'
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

  const newArrivals = products.slice(0, 8)
  const heroProduct = products.find((product) => product.image)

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

      <HomeValues />
      <HomeCategories
        categories={categories}
        loading={categoriesLoading}
        error={categoriesError}
        onRetry={() => {
          setCategoriesLoading(true)
          setCategoriesRetryCount((count) => count + 1)
        }}
      />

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

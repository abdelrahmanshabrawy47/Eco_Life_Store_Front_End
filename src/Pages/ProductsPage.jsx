import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import ProductFilter from '../Components/ProductFilter'
import ProductGrid from '../Components/ProductGrid'
import EmptyState from '../Components/EmptyState'
import { useProducts } from '../hooks/useProducts'
import { api } from '../lib/api'
import '../Styles/ProductsPage.css'

function ProductsPage() {
  const { products, loading, error, retry } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [categoriesError, setCategoriesError] = useState('')
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const query = searchParams.get('q') || ''
  const category = searchParams.get('category') || 'all'

  useEffect(() => {
    const controller = new AbortController()

    async function loadCategories() {
      setCategoriesLoading(true)
      setCategoriesError('')
      try {
        const response = await api.get('/categories', { signal: controller.signal })
        if (!controller.signal.aborted) {
          setCategories(Array.isArray(response.data) ? response.data : [])
        }
      } catch (requestError) {
        if (requestError.name !== 'AbortError' && !controller.signal.aborted) {
          setCategoriesError(requestError.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setCategoriesLoading(false)
        }
      }
    }

    loadCategories()
    return () => controller.abort()
  }, [])

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'all' || String(product.category_id) === String(category)
      const matchesQuery = !normalizedQuery || product.name?.toLowerCase().includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [products, query, category])

  function updateQuery(nextQuery) {
    const nextParams = new URLSearchParams(searchParams)
    if (nextQuery) nextParams.set('q', nextQuery)
    else nextParams.delete('q')
    setSearchParams(nextParams)
  }

  function updateCategory(nextCategory) {
    const nextParams = new URLSearchParams(searchParams)
    if (nextCategory === 'all') nextParams.delete('category')
    else nextParams.set('category', nextCategory)
    setSearchParams(nextParams)
  }

  return (
    <section className="products-page app-container">
      <h1 className="t-display-l">Products</h1>
      {!categoriesLoading && !categoriesError && (
        <ProductFilter
          query={query}
          category={category}
          onQueryChange={updateQuery}
          onCategoryChange={updateCategory}
          categories={[{ id: 'all', name: 'All products' }, ...categories]}
        />
      )}
      {categoriesError && <p className="products-page__error" role="alert">{categoriesError}</p>}
      {error && (
        <div className="products-page__error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={retry}>Retry</button>
        </div>
      )}
      {loading ? (
        <div className="product-skeleton-grid" aria-label="Loading products">
          {Array.from({ length: 8 }, (_, index) => (
            <div className="product-skeleton" key={index}>
              <div className="product-skeleton__image" />
              <div className="product-skeleton__line" />
              <div className="product-skeleton__line product-skeleton__line--short" />
              <div className="product-skeleton__pill" />
            </div>
          ))}
        </div>
      ) : !error && filteredProducts.length === 0 ? (
        <EmptyState
          title="No products found"
          description="Try a different search or category."
          actionLabel="View all products"
          actionTo="/products"
        />
      ) : (
        <ProductGrid products={filteredProducts} categories={categories} onAddToCart={() => undefined} />
      )}
    </section>
  )
}

export default ProductsPage

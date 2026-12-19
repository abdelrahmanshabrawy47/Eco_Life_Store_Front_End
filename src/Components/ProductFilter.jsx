import { useRef } from 'react'
import '../Styles/ProductFilter.css'

function ProductFilter({ query, category, onQueryChange, onCategoryChange, categories }) {
  const searchRef = useRef(null)

  return (
    <section className="filter-bar" onClick={() => searchRef.current?.focus()}>
      <div className="search-wrap">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          ref={searchRef}
          type="search"
          value={query}
          placeholder="Search products"
          aria-label="Search products"
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>

      <div className="filter-pills" aria-label="Product categories">
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === category ? 'filter-pill filter-pill--active' : 'filter-pill'}
            aria-pressed={item.id === category}
            onClick={() => onCategoryChange(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </section>
  )
}

export default ProductFilter

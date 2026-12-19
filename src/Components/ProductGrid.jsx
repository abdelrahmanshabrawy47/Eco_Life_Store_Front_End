import ProductCard from './ProductCard'
import '../Styles/ProductGrid.css'

function ProductGrid({ products, categories, onAddToCart, gridClassName = '' }) {
  const categoryNames = new Map(categories.map((category) => [category.id, category.name]))

  return (
    <div className={`product-grid ${gridClassName}`.trim()}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          categoryName={categoryNames.get(product.category_id)}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}

export default ProductGrid
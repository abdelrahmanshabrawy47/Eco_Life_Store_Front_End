import { useParams } from 'react-router'

function ProductPage() {
  const { id } = useParams()

  return (
    <section className="page-placeholder app-container">
      <h1 className="page-placeholder__title">Product: {id}</h1>
    </section>
  )
}

export default ProductPage

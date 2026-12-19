import { useParams } from 'react-router'

function OrderPage() {
  const { id } = useParams()

  return (
    <section className="page-placeholder app-container">
      <h1 className="page-placeholder__title">Order: {id}</h1>
    </section>
  )
}

export default OrderPage

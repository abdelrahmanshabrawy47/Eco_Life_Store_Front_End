import { useCallback, useEffect, useState } from 'react'
import { api } from '../lib/api'

export function useProduct(productId) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProduct() {
      setLoading(true)
      setError('')
      try {
        const response = await api.get(`/products/${productId}`, { signal: controller.signal })
        if (!controller.signal.aborted) {
          setProduct(response.data)
        }
      } catch (requestError) {
        if (requestError.name !== 'AbortError' && !controller.signal.aborted) {
          setError(requestError.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    if (productId) {
      loadProduct()
    }
    return () => controller.abort()
  }, [productId, retryCount])

  const retry = useCallback(() => {
    setRetryCount((count) => count + 1)
  }, [])

  return { product, loading, error, retry }
}

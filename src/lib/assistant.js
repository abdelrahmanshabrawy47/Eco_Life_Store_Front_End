import { formatEGP } from './format.js'

const PRODUCT_STOP_WORDS = new Set([
  'find', 'product', 'products', 'item', 'items', 'please', 'show', 'me',
  'looking', 'look', 'for', 'search', 'want', 'need', 'buy', 'shop', 'a', 'an',
  'the', 'some', 'any', 'can', 'you', 'recommend', 'recommendation',
])

function getProductTerms(text) {
  return text.toLowerCase().match(/[a-z0-9]+/g)?.filter(
    (word) => word.length > 2 && !PRODUCT_STOP_WORDS.has(word),
  ) || []
}

function matchProducts(text, products) {
  const terms = getProductTerms(text)
  if (terms.length === 0) return []

  return products
    .map((product, index) => {
      const searchableText = `${product.name || ''} ${product.material || ''}`.toLowerCase()
      const score = terms.reduce(
        (total, term) => total + (searchableText.includes(term) ? 1 : 0),
        0,
      )
      return { product, index, score }
    })
    .filter(({ score }) => score > 0)
    .sort((first, second) => second.score - first.score || first.index - second.index)
    .slice(0, 3)
    .map(({ product }) => product)
}

export function replyTo(text, context = {}) {
  const normalizedText = text.trim().toLowerCase()

  if (/\b(delivery|shipping|ship)\b/.test(normalizedText)) {
    return {
      text: 'Delivery is free over EGP 1,000; otherwise it is EGP 60. Orders arrive in 2–4 working days inside Egypt.',
    }
  }

  if (/\b(return|returns|refund)\b/.test(normalizedText)) {
    return {
      text: 'Returns are accepted within 14 days for unopened items, with the plastic-free packaging intact.',
    }
  }

  if (/\b(payment|pay|cash|card)\b/.test(normalizedText)) {
    return {
      text: 'We accept cash on delivery and card on delivery.',
    }
  }

  if (/\b(my orders|my order|order status|track my order)\b/.test(normalizedText)) {
    if (!context.user) {
      return {
        text: 'Sign in and I can look that up for you.',
        action: { type: 'link', label: 'Sign in', to: '/login' },
      }
    }

    if (!context.ordersLoaded) {
      return {
        text: 'I’ll look up your latest order.',
        action: { type: 'lookup-orders' },
      }
    }

    if (context.ordersError) {
      return { text: 'I could not load your orders right now. Please try again later.' }
    }

    const newestOrder = [...(context.orders || [])].sort(
      (first, second) => new Date(second.placed_at) - new Date(first.placed_at),
    )[0]

    if (!newestOrder) {
      return { text: 'I could not find any orders on your account yet.' }
    }

    return {
      text: `Your latest order is ${newestOrder.order_number}, status: ${newestOrder.status}, total: ${formatEGP(newestOrder.total)}.`,
    }
  }

  const productSearchRequested = /\b(find|search|looking for|look for|product|products|item|items|recommend|buy)\b/.test(normalizedText)
  const isPromptForSearch = /^(find|search|find a product|find me a product|products?)$/.test(normalizedText)

  if (isPromptForSearch) {
    return {
      text: 'Tell me the product name or material you are looking for.',
      action: { type: 'await-product-query' },
    }
  }

  const terms = getProductTerms(normalizedText)
  const shouldSearchProducts = productSearchRequested || context.awaitingProductQuery
    || (context.productsLoaded && matchProducts(normalizedText, context.products || []).length > 0)

  if (shouldSearchProducts) {
    if (terms.length === 0) {
      return { text: 'Tell me the product name or material you are looking for.' }
    }

    if (!context.productsLoaded) {
      return {
        text: 'I’ll check the product catalogue.',
        action: { type: 'lookup-products' },
      }
    }

    const matches = matchProducts(normalizedText, context.products || [])
    if (matches.length > 0) {
      return { text: 'Here are a few matches:', products: matches }
    }

    return {
      text: 'I could not find a matching product.',
      action: { type: 'link', label: 'Browse all products', to: '/products' },
    }
  }

  return {
    text: 'I can help with delivery, returns, payment, your orders, or finding a product.',
  }
}

// ProductList.jsx — Shopify Storefront API fetch + 4-col grid + stagger + skeletons
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard, { ProductCardSkeleton } from './ProductCard'

const STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN
const TOKEN        = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN
const API_URL      = `https://${STORE_DOMAIN}/api/2024-01/graphql.json`

function buildQuery(tag) {
  return JSON.stringify({
    query: `{
      products(first: 20, query: "tag:${tag}") {
        edges {
          node {
            id title handle tags
            images(first: 1) { edges { node { url altText } } }
            variants(first: 1) {
              edges {
                node {
                  id
                  price { amount currencyCode }
                  compareAtPrice { amount currencyCode }
                }
              }
            }
          }
        }
      }
    }`,
  })
}

async function fetchProducts(tag) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'X-Shopify-Storefront-Access-Token': TOKEN,
      'Content-Type': 'application/json',
    },
    body: buildQuery(tag),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = await res.json()
  if (json.errors) throw new Error(json.errors[0]?.message || 'GraphQL error')
  return json.data?.products?.edges?.map((e) => e.node) || []
}

const SKELETONS = 8

export default function ProductList({ mode, activeTab }) {
  const [products, setProducts] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setProducts([])
    fetchProducts(activeTab)
      .then((data) => { if (!cancelled) { setProducts(data); setLoading(false) } })
      .catch((err)  => { if (!cancelled) { setError(err.message); setLoading(false) } })
    return () => { cancelled = true }
  }, [activeTab])

  // Skeleton state
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: SKELETONS }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <span className="text-5xl">😕</span>
        <p className="text-white/50 text-sm">Failed to load products</p>
        <p className="text-white/25 text-xs font-mono max-w-xs">{error}</p>
      </div>
    )
  }

  // Empty state
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <span className="text-5xl">🎁</span>
        <p className="text-white/50 text-sm">No products in this category yet.</p>
      </div>
    )
  }

  // Product grid with stagger
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={{
          hidden:  {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {products.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            mode={mode}
            index={i}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  )
}

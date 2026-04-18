// ProductCard.jsx — matches reference: dark card, image top, title+price below,
// dark pill "Add to Cart" button with cart icon, discount badge, skeleton
import { motion } from 'framer-motion'
import { useState } from 'react'

/* ─── Skeleton ─────────────────────────────────────────────────── */
export function ProductCardSkeleton() {
  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* image placeholder */}
      <div
        className="skeleton w-full"
        style={{ aspectRatio: '4/3' }}
      />
      {/* text placeholders */}
      <div className="p-4 flex flex-col gap-3">
        <div className="skeleton h-4 w-4/5 rounded-md" />
        <div className="skeleton h-5 w-2/5 rounded-md" />
        <div className="skeleton h-10 w-full rounded-xl mt-1" />
      </div>
    </div>
  )
}

/* ─── Main Card ────────────────────────────────────────────────── */
export default function ProductCard({ product, mode, index }) {
  const [wished, setWished] = useState(false)

  const isCouple    = mode === 'couple'
  const accentColor = isCouple ? '#fb7185' : '#a78bfa'

  const title      = product.title
  const handle     = product.handle
  const imgUrl     = product.images?.edges[0]?.node?.url
  const imgAlt     = product.images?.edges[0]?.node?.altText || title
  const variant    = product.variants?.edges[0]?.node
  const price      = variant?.price
  const compare    = variant?.compareAtPrice

  const saleAmt    = parseFloat(price?.amount   || 0)
  const compareAmt = parseFloat(compare?.amount || 0)
  const currency   = price?.currencyCode || 'INR'

  const hasDiscount = compare && compareAmt > saleAmt && compareAmt > 0
  const discountPct = hasDiscount
    ? Math.round(((compareAmt - saleAmt) / compareAmt) * 100)
    : 0

  const fmt = (n) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
    }).format(n)

  const productUrl = `https://priyanka-frido-store.myshopify.com/products/${handle}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: index * 0.055 }}
      whileHover={{ y: -4, transition: { duration: 0.18 } }}
      className="rounded-2xl overflow-hidden flex flex-col group"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* ── Image ───────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ aspectRatio: '4/3' }}
      >
        {imgUrl ? (
          <img
            src={imgUrl}
            alt={imgAlt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-5xl select-none"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            🎁
          </div>
        )}

        {/* Discount badge — top right */}
        {hasDiscount && discountPct > 0 && (
          <span
            className="absolute top-2.5 right-2.5 text-xs font-bold px-2.5 py-1 rounded-full text-white"
            style={{
              background: accentColor,
              letterSpacing: '0.02em',
            }}
          >
            {discountPct}% OFF
          </span>
        )}

        {/* Wishlist — top left */}
        <button
          onClick={() => setWished((w) => !w)}
          aria-label="Wishlist"
          className="absolute top-2.5 left-2.5 rounded-full border-none outline-none cursor-pointer flex items-center justify-center hover:scale-110 transition-transform duration-150"
          style={{
            width: 30,
            height: 30,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(6px)',
            fontSize: 14,
          }}
        >
          {wished ? (isCouple ? '❤️' : '💜') : '🤍'}
        </button>
      </div>

      {/* ── Info ────────────────────────────────────────────── */}
      <div style={{ padding: '16px 20px 20px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        {/* Title */}
        <h3
          className="line-clamp-2"
          style={{ color: 'rgba(255,255,255,0.92)', lineHeight: 1.45, fontSize: '0.95rem', fontWeight: 600, margin: 0 }}
        >
          {title}
        </h3>

        {/* Price row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <span style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 700 }}>
            {fmt(saleAmt)}
          </span>
          {hasDiscount && (
            <span
              className="text-xs line-through"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              {fmt(compareAmt)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <a
          href={productUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            marginTop: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            padding: '13px 18px',
            borderRadius: 14,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: '#fff',
            fontSize: '0.88rem',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'background 0.2s',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.14)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
          }}
        >
          {/* Cart icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          Add to Cart
        </a>
      </div>
    </motion.article>
  )
}

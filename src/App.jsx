// App.jsx — Root: manages mode + tab state, renders Navbar + Hero + Products + Features + Footer
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import ProductList from './components/ProductList'
import Features    from './components/Features'

const FIRST_TAB = { couple: 'sleep', single: 'mom' }

// Consistent horizontal padding used on every section
const SIDE_PAD = { paddingLeft: 48, paddingRight: 48 }

export default function App() {
  const [mode, setMode] = useState('couple')
  const [activeTab, setActiveTab] = useState('sleep')

  const isCouple = mode === 'couple'
  const accent   = isCouple ? '#fb7185' : '#a78bfa'

  function handleModeChange(newMode) {
    setMode(newMode)
    setActiveTab(FIRST_TAB[newMode])
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a' }}>

      {/* ── Sticky Navbar ── */}
      <Navbar mode={mode} setMode={handleModeChange} sidePad={SIDE_PAD} />

      {/* ── Hero: video strip + content + tabs ── */}
      <Hero
        mode={mode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidePad={SIDE_PAD}
      />

      {/* ── Product Section ── */}
      <section
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          ...SIDE_PAD,
          paddingBottom: 64,
        }}
      >
        {/* Section heading */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode + '-heading'}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            style={{ marginBottom: 28, paddingTop: 8 }}
          >
            <h2
              style={{
                color: '#fff',
                fontSize: 'clamp(1.4rem, 3vw, 1.9rem)',
                fontWeight: 700,
                margin: 0,
              }}
            >
              {isCouple ? 'Gift for Loved Ones' : 'Gifts for You'}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem', marginTop: 5 }}>
              {isCouple
                ? 'Thoughtfully curated for every couple vibe'
                : 'Because you deserve it — treat yourself'}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Products */}
        <ProductList mode={mode} activeTab={activeTab} />
      </section>

      {/* ── Features / Trust Strip ── */}
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          ...SIDE_PAD,
        }}
      >
        <Features mode={mode} />
      </div>

      {/* ── Divider ── */}
      <div
        style={{
          height: 1,
          background: 'rgba(255,255,255,0.07)',
          margin: '0 48px',
        }}
      />

      {/* ── Footer ── */}
      <footer
        style={{
          ...SIDE_PAD,
          paddingTop: 40,
          paddingBottom: 40,
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 40,
          }}
        >
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 22 }}>🎁</span>
              <span
                style={{
                  fontFamily: `'Dancing Script', cursive`,
                  fontSize: '1.6rem',
                  fontWeight: 700,
                  color: accent,
                  transition: 'color 0.4s ease',
                }}
              >
                Frido
              </span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.82rem', lineHeight: 1.65, margin: 0 }}>
              Comfort-first products designed for the everyday. Gift love, gift comfort.
            </p>
            {/* Social icons */}
            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
              {['instagram', 'twitter', 'youtube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  style={{
                    width: 34, height: 34,
                    borderRadius: 8,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 15,
                    textDecoration: 'none',
                  }}
                >
                  {s === 'instagram' ? '📸' : s === 'twitter' ? '🐦' : '▶️'}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem', margin: '0 0 4px' }}>
              Quick Links
            </h4>
            {['Shop All', 'Valentine Gifts', 'Self Care', 'Gift Bundles', 'New Arrivals'].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  color: 'rgba(255,255,255,0.42)',
                  fontSize: '0.83rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#fff')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.42)')}
              >
                {l}
              </a>
            ))}
          </div>

          {/* Support */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem', margin: '0 0 4px' }}>
              Support
            </h4>
            {['Contact Us', 'FAQs', 'Track Order', 'Return Policy', 'Size Guide'].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  color: 'rgba(255,255,255,0.42)',
                  fontSize: '0.83rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#fff')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.42)')}
              >
                {l}
              </a>
            ))}
          </div>

          {/* Newsletter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem', margin: '0 0 4px' }}>
              Stay Updated
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.82rem', margin: 0, lineHeight: 1.55 }}>
              Get exclusive deals and new arrivals straight to your inbox.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  fontSize: '0.83rem',
                  outline: 'none',
                  minWidth: 0,
                }}
              />
              <button
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: accent,
                  border: 'none',
                  color: '#fff',
                  fontSize: '0.83rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'opacity 0.2s',
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            maxWidth: 1400,
            margin: '32px auto 0',
            paddingTop: 20,
            borderTop: '1px solid rgba(255,255,255,0.07)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '0.78rem', margin: 0 }}>
            © 2025 Frido. All rights reserved. Made with {isCouple ? '❤️' : '💜'} for comfort lovers.
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  color: 'rgba(255,255,255,0.28)',
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.color = 'rgba(255,255,255,0.65)')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.28)')}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

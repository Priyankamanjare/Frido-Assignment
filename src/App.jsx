// App.jsx — Root: manages mode + tab state, renders Navbar + Hero + Products
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductList from './components/ProductList'

const FIRST_TAB = { couple: 'sleep', single: 'mom' }

// Consistent horizontal padding used on every section
const SIDE_PAD = { paddingLeft: 48, paddingRight: 48 }

export default function App() {
  const [mode, setMode] = useState('couple')
  const [activeTab, setActiveTab] = useState('sleep')

  const isCouple = mode === 'couple'

  function handleModeChange(newMode) {
    setMode(newMode)
    setActiveTab(FIRST_TAB[newMode])
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a' }}>

      {/* ── Sticky Navbar ── */}
      <Navbar mode={mode} setMode={handleModeChange} sidePad={SIDE_PAD} />

      {/* ── Hero: video strip + content section + tabs ── */}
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
          paddingBottom: 80,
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
            <h2 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: 700, margin: 0 }}>
              {isCouple ? 'Gift for Loved Ones' : 'Gifts for You'}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem', marginTop: 4 }}>
              {isCouple
                ? 'Thoughtfully curated for every couple vibe'
                : 'Because you deserve it — treat yourself'}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Products */}
        <ProductList mode={mode} activeTab={activeTab} />
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          textAlign: 'center',
          paddingTop: 24,
          paddingBottom: 24,
          ...SIDE_PAD,
          fontSize: 12,
          color: 'rgba(255,255,255,0.28)',
          borderTop: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        Made with {isCouple ? '❤️' : '💜'} by{' '}
        <a
          href="https://priyanka-frido-store.myshopify.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: isCouple ? '#fb7185' : '#a78bfa', textDecoration: 'none' }}
        >
          Frido
        </a>
      </footer>
    </div>
  )
}

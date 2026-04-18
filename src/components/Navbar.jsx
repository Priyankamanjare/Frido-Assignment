// Navbar.jsx — receives sidePad prop for consistent horizontal spacing
import { motion } from 'framer-motion'

export default function Navbar({ mode, setMode, sidePad }) {
  const isCouple = mode === 'couple'

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 60,
        background: 'rgba(10,10,10,0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        ...sidePad,
      }}
    >
      {/* ── Logo ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, userSelect: 'none' }}>
        <div
          style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 17,
          }}
        >
          🎁
        </div>
        <span style={{ fontWeight: 700, color: '#fff', fontSize: 17, letterSpacing: '-0.01em' }}>
          Frido
        </span>
      </div>

      {/* ── Toggle — dark pill ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Single label */}
        <span
          onClick={() => setMode('single')}
          style={{
            fontSize: 14, fontWeight: 500, cursor: 'pointer', userSelect: 'none',
            color: !isCouple ? '#fff' : 'rgba(255,255,255,0.38)',
            transition: 'color 0.2s',
          }}
        >
          Single
        </span>

        {/* Pill track */}
        <button
          onClick={() => setMode(isCouple ? 'single' : 'couple')}
          aria-label="Toggle couple/single mode"
          style={{
            position: 'relative',
            width: 52, height: 28,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.15)',
            cursor: 'pointer',
            padding: 0,
            outline: 'none',
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
          }}
        >
          <motion.span
            animate={{ x: isCouple ? 26 : 2 }}
            transition={{ type: 'spring', stiffness: 550, damping: 32 }}
            style={{
              position: 'absolute',
              width: 22, height: 22,
              borderRadius: '50%',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
            }}
          >
            {isCouple ? '❤️' : '✨'}
          </motion.span>
        </button>

        {/* Couple label */}
        <span
          onClick={() => setMode('couple')}
          style={{
            fontSize: 14, fontWeight: 500, cursor: 'pointer', userSelect: 'none',
            color: isCouple ? '#fff' : 'rgba(255,255,255,0.38)',
            transition: 'color 0.2s',
          }}
        >
          Couple
        </span>
      </div>

      {/* ── Cart icon ── */}
      <button
        aria-label="Shopping cart"
        style={{
          width: 38, height: 38, borderRadius: 10,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.1)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 17,
          outline: 'none',
        }}
      >
        🛒
      </button>
    </header>
  )
}

// Hero.jsx — Video strip (full-bleed) + content section (black bg, sidePad)
import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Tabs from './Tabs'

const COUPLE_VIDEO = 'https://cdn.shopify.com/videos/c/o/v/c102dc6ee2be49fc9935403b43e413bb.mp4'
const SINGLE_VIDEO  = 'https://cdn.shopify.com/videos/c/o/v/452bedba47694a96a7e5684c79a0eeb3.mp4'

const HEARTS = [
  { x: '5%',  y: '18%', size: 13, dur: 3.8, delay: 0 },
  { x: '90%', y: '14%', size: 10, dur: 4.5, delay: 0.9 },
  { x: '88%', y: '68%', size: 16, dur: 3.2, delay: 0.3 },
  { x: '7%',  y: '72%', size: 12, dur: 5.1, delay: 1.1 },
  { x: '50%', y: '82%', size: 9,  dur: 4.2, delay: 0.6 },
]

const CONTENT = {
  couple: {
    badge:  "Valentine's Special",
    line1:  "Gift Them",
    line2:  'Pure Comfort',
    sub:    'Discover curated gifts that speak the language of love',
    accent: '#fb7185',
    glow:   'rgba(225,29,72,0.15)',
  },
  single: {
    badge:  'Self Love Season',
    line1:  'You Deserve',
    line2:  'The Best',
    sub:    "You don't need a plus-one. Treat yourself this season",
    accent: '#a78bfa',
    glow:   'rgba(124,58,237,0.15)',
  },
}

export default function Hero({ mode, activeTab, setActiveTab, sidePad }) {
  const coupleRef = useRef(null)
  const singleRef  = useRef(null)
  const isCouple   = mode === 'couple'
  const c          = CONTENT[mode]

  useEffect(() => {
    coupleRef.current?.play().catch(() => {})
    singleRef.current?.play().catch(() => {})
  }, [])

  return (
    <>
      {/* ══ SECTION 1: Video strip — full bleed, no text ══ */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          height: '52vh',
          minHeight: 240,
          maxHeight: 460,
        }}
      >
        {[
          { ref: coupleRef, src: COUPLE_VIDEO, show: isCouple },
          { ref: singleRef, src: SINGLE_VIDEO,  show: !isCouple },
        ].map(({ ref, src, show }) => (
          <video
            key={src}
            ref={ref}
            src={src}
            autoPlay muted loop playsInline
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover',
              opacity: show ? 1 : 0,
              zIndex:  show ? 1 : 0,
              transition: 'opacity 0.75s ease',
            }}
          />
        ))}

        {/* Bottom fade into black */}
        <div
          style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: '40%',
            background: 'linear-gradient(to bottom, transparent, #0a0a0a)',
            zIndex: 2,
          }}
        />
      </div>

      {/* ══ SECTION 2: Brand content — solid black bg, with sidePad ══ */}
      <div
        style={{
          background: '#0a0a0a',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 56,
          paddingBottom: 56,
          ...sidePad,
        }}
      >
        {/* Floating hearts */}
        {HEARTS.map((h, i) => (
          <span
            key={i}
            className="heart-float"
            style={{
              position: 'absolute',
              left: h.x, top: h.y,
              fontSize: h.size,
              '--dur': `${h.dur}s`,
              animationDelay: `${h.delay}s`,
              pointerEvents: 'none',
              userSelect: 'none',
              opacity: 0.16,
              zIndex: 0,
            }}
          >
            {isCouple ? '❤️' : '💜'}
          </span>
        ))}

        {/* Radial glow */}
        <div
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: `radial-gradient(ellipse 60% 70% at 50% 30%, ${c.glow} 0%, transparent 75%)`,
            transition: 'background 0.5s ease',
            zIndex: 0,
          }}
        />

        {/* Animated content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.38, ease: 'easeInOut' }}
            style={{
              position: 'relative', zIndex: 1,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', textAlign: 'center',
              gap: 20,
            }}
          >
            {/* Badge */}
            <span
              style={{
                fontSize: 11, fontWeight: 600,
                padding: '6px 16px', borderRadius: 999,
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.13)',
                color: '#fff',
                backdropFilter: 'blur(6px)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              {c.badge}
            </span>

            {/* Heading — Inter for line1, Dancing Script for accent line2 */}
            <h1
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                fontWeight: 900,
                lineHeight: 1.15,
                color: '#fff',
                letterSpacing: '-0.01em',
                margin: 0,
              }}
            >
              {c.line1}{' '}
              <span
                style={{
                  fontFamily: `'Dancing Script', cursive`,
                  fontWeight: 700,
                  color: c.accent,
                  fontSize: 'clamp(2.6rem, 6.5vw, 5rem)',
                  letterSpacing: '0.01em',
                  display: 'block',
                  lineHeight: 1.1,
                }}
              >
                {c.line2}
              </span>
            </h1>

            {/* Sub */}
            <p
              style={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: '0.95rem',
                maxWidth: 400,
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              {c.sub}
            </p>

            {/* Accent divider */}
            <div
              style={{
                width: 44, height: 2, borderRadius: 2,
                background: c.accent, opacity: 0.55,
              }}
            />

            {/* Tabs */}
            <div style={{ marginTop: 4 }}>
              <Tabs mode={mode} activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}

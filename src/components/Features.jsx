// Features.jsx — Trust/value-prop strip shown below the product section
import { motion } from 'framer-motion'

const FEATURES = [
  {
    icon: '🚚',
    title: 'Free Delivery',
    desc: 'On all orders above ₹999',
  },
  {
    icon: '🔄',
    title: 'Easy Returns',
    desc: '7-day hassle-free returns',
  },
  {
    icon: '✅',
    title: '100% Original',
    desc: 'Certified authentic products',
  },
  {
    icon: '🎁',
    title: 'Gift Wrapping',
    desc: 'Complimentary on orders',
  },
  {
    icon: '🔒',
    title: 'Secure Payment',
    desc: 'SSL encrypted checkout',
  },
]

export default function Features({ mode }) {
  const isCouple  = mode === 'couple'
  const accent    = isCouple ? '#fb7185' : '#a78bfa'
  const accentBg  = isCouple ? 'rgba(251,113,133,0.1)' : 'rgba(167,139,250,0.1)'

  return (
    <section style={{ paddingBottom: 64 }}>
      {/* Section label */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <span
          style={{
            fontFamily: `'Dancing Script', cursive`,
            fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
            fontWeight: 700,
            color: accent,
          }}
        >
          Why Shop With Us?
        </span>
        <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.88rem', marginTop: 6 }}>
          Everything you need for a seamless gifting experience
        </p>
      </div>

      {/* Feature cards row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 16,
        }}
      >
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: i * 0.07 }}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 18,
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 12,
            }}
          >
            {/* Icon bubble */}
            <div
              style={{
                width: 52, height: 52,
                borderRadius: '50%',
                background: accentBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                flexShrink: 0,
                transition: 'background 0.4s ease',
              }}
            >
              {f.icon}
            </div>
            <div>
              <p style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem', margin: 0 }}>
                {f.title}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.78rem', marginTop: 4 }}>
                {f.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

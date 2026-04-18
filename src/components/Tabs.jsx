// Tabs.jsx — Category tabs: pill-style icons. Active = rose/violet pill bg.
import { motion } from 'framer-motion'

const ICONS = {
  sleep:  '🌙',
  travel: '✈️',
  wfh:    '💻',
  gym:    '🏋️',
  mom:    '🌸',
  dad:    '🛠️',
  bff:    '🎉',
  kids:   '🧸',
}

const MODE_TABS = {
  couple: [
    { label: 'Sleep',  tag: 'sleep'  },
    { label: 'Travel', tag: 'travel' },
    { label: 'WFH',   tag: 'wfh'   },
    { label: 'GYM',   tag: 'gym'   },
  ],
  single: [
    { label: 'Mom',  tag: 'mom'  },
    { label: 'Dad',  tag: 'dad'  },
    { label: 'BFF',  tag: 'bff'  },
    { label: 'Kids', tag: 'kids' },
  ],
}

export default function Tabs({ mode, activeTab, setActiveTab }) {
  const tabs      = MODE_TABS[mode] || []
  const isCouple  = mode === 'couple'

  // Active pill colour
  const activeBg = isCouple
    ? 'linear-gradient(135deg, #e11d48, #fb7185)'
    : 'linear-gradient(135deg, #7c3aed, #a78bfa)'

  return (
    <div
      className="flex items-stretch gap-2 rounded-2xl overflow-hidden p-1.5"
      style={{
        background:   'rgba(255,255,255,0.07)',
        border:       '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(12px)',
        display: 'inline-flex',
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.tag
        return (
          <button
            key={tab.tag}
            onClick={() => setActiveTab(tab.tag)}
            className="relative flex flex-col items-center gap-1 px-6 py-3 rounded-xl border-none outline-none cursor-pointer transition-colors duration-200"
            style={{
              background: isActive ? activeBg : 'transparent',
              color:      isActive ? '#fff' : 'rgba(255,255,255,0.45)',
              fontWeight: isActive ? 700 : 500,
              minWidth:   80,
            }}
          >
            {/* Spring-animated pill highlight */}
            {isActive && (
              <motion.div
                layoutId="tab-pill"
                className="absolute inset-0 rounded-xl"
                style={{ background: activeBg, zIndex: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
              />
            )}

            <span className="relative z-10 text-xl leading-none">
              {ICONS[tab.tag]}
            </span>
            <span className="relative z-10 text-xs font-semibold">
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell
} from 'recharts'
import { ScanFace, Activity, Users, Target, Zap, TrendingUp, Eye } from 'lucide-react'

/* ─── Mock data ─── */
const radarData = [
  { subject: 'Age',       A: 94 },
  { subject: 'Gender',    A: 98 },
  { subject: 'Ethnicity', A: 87 },
  { subject: 'Emotion',   A: 91 },
  { subject: 'Liveness',  A: 99 },
  { subject: 'Pose',      A: 88 },
]

const barData = [
  { age: '13–17', count: 142  },
  { age: '18–24', count: 3871 },
  { age: '25–34', count: 5204 },
  { age: '35–44', count: 4119 },
  { age: '45–54', count: 2687 },
  { age: '55–64', count: 1432 },
  { age: '65+',   count: 889  },
]

const METRICS = [
  { label: 'Faces Scanned',      value: '18,344',  icon: Users,     color: '#00d4ff', delta: '+12.4%' },
  { label: 'Avg Confidence',     value: '96.2%',   icon: Target,    color: '#10b981', delta: '+0.8%'  },
  { label: 'False Positive Rate',value: '0.003%',  icon: Activity,  color: '#ff6b35', delta: '-0.001%'},
  { label: 'Avg Process Time',   value: '18ms',    icon: Zap,       color: '#8b5cf6', delta: '-2ms'   },
]

const BAR_COLORS = ['#00d4ff', '#00c8ee', '#00bbdd', '#00aece', '#0099bb', '#0085a8', '#007096']

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } },
}

/* ─── Custom tooltip ─── */
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass px-3 py-2 rounded-lg border border-vault-400/20 text-xs font-mono">
        <p className="text-shadow-300">{label}</p>
        <p className="text-vault-400 font-bold">{payload[0].value.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export default function FaceDemoVerification() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="faceid" ref={ref} className="relative py-28 bg-shadow-800">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-glow-ember opacity-30 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 18 }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow mb-4">// CORE MODULE 02</p>
          <h2 className="font-grotesk font-bold text-4xl md:text-5xl text-white mb-4">
            Face{' '}
            <span className="gradient-text-ember">Demographic</span>{' '}
            Verification
          </h2>
          <p className="text-shadow-300 font-grotesk text-lg max-w-2xl mx-auto">
            Real-time AI inference pipeline for liveness detection, demographic profiling,
            and identity confidence scoring at scale.
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          {/* Camera panel — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Mock camera feed */}
            <div className="glass-ember rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye size={14} className="text-ember-400" />
                  <span className="font-mono text-xs text-shadow-400 uppercase tracking-widest">Live Feed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="font-mono text-xs text-red-400">REC</span>
                </div>
              </div>

              {/* Video placeholder with face scan animation */}
              <div className="scan-container relative bg-shadow-950 aspect-[4/3] flex items-center justify-center">
                {/* Grid overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255,107,53,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,53,0.5) 1px, transparent 1px)',
                    backgroundSize: '30px 30px',
                  }}
                />

                {/* Face outline SVG */}
                <svg width="140" height="160" viewBox="0 0 140 160" className="relative z-10 opacity-60">
                  {/* Head outline */}
                  <ellipse cx="70" cy="72" rx="52" ry="62" fill="none" stroke="#ff6b35" strokeWidth="1.5" strokeDasharray="4 3" />
                  {/* Eyes */}
                  <ellipse cx="48" cy="62" rx="10" ry="7" fill="none" stroke="#ff9500" strokeWidth="1" />
                  <ellipse cx="92" cy="62" rx="10" ry="7" fill="none" stroke="#ff9500" strokeWidth="1" />
                  {/* Pupils */}
                  <circle cx="48" cy="62" r="3" fill="#ff6b35" opacity="0.8" />
                  <circle cx="92" cy="62" r="3" fill="#ff6b35" opacity="0.8" />
                  {/* Nose */}
                  <path d="M70 70 L62 88 Q70 92 78 88 Z" fill="none" stroke="#ff9500" strokeWidth="1" />
                  {/* Mouth */}
                  <path d="M54 100 Q70 112 86 100" fill="none" stroke="#ff9500" strokeWidth="1.5" strokeLinecap="round" />
                  {/* Corner markers */}
                  <path d="M18 18 L18 28 M18 18 L28 18" stroke="#ff6b35" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M122 18 L122 28 M122 18 L112 18" stroke="#ff6b35" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M18 142 L18 132 M18 142 L28 142" stroke="#ff6b35" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M122 142 L122 132 M122 142 L112 142" stroke="#ff6b35" strokeWidth="1.5" strokeLinecap="round" />
                </svg>

                {/* Scan line */}
                <div className="scan-line" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,107,53,0.8), transparent)' }} />

                {/* Landmarks dots */}
                {[
                  [48, 62], [92, 62], [70, 82], [54, 100], [86, 100],
                  [34, 50], [106, 50], [70, 52],
                ].map(([x, y], i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-ember-400"
                    style={{
                      left: `${(x / 140) * 100}%`,
                      top:  `${(y / 160) * 100}%`,
                    }}
                    animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.4, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.12 }}
                  />
                ))}
              </div>

              {/* Status bar */}
              <div className="px-4 py-3 flex items-center justify-between border-t border-white/5">
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-neon-green"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                  <span className="font-mono text-xs text-neon-green font-bold">VERIFIED</span>
                </div>
                <span className="font-mono text-xs text-shadow-400">Confidence: <span className="text-white">98.7%</span></span>
                <span className="font-mono text-xs text-shadow-400">Liveness: <span className="text-ember-400">REAL</span></span>
              </div>
            </div>

            {/* Inference details */}
            <div className="glass rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 mb-1">
                <ScanFace size={14} className="text-ember-400" />
                <span className="font-grotesk text-xs font-semibold text-white uppercase tracking-wider">Inference Result</span>
              </div>
              {[
                { label: 'Predicted Age',  value: '28–34',       color: '#00d4ff' },
                { label: 'Gender',         value: 'Male (94.1%)',  color: '#00d4ff' },
                { label: 'Emotion',        value: 'Neutral',       color: '#10b981' },
                { label: 'Liveness Score', value: '0.987',         color: '#10b981' },
                { label: 'Spoof Risk',     value: 'NONE',          color: '#ff9500' },
                { label: 'Model',          value: 'SV-FaceNet-v3', color: '#8b5cf6' },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-between">
                  <span className="font-mono text-xs text-shadow-400">{row.label}</span>
                  <span className="font-mono text-xs font-semibold" style={{ color: row.color }}>{row.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Charts — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.15 }}
            className="lg:col-span-3 space-y-4"
          >
            {/* Radar chart */}
            <div className="glass rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Target size={14} className="text-vault-400" />
                <span className="font-grotesk text-sm font-semibold text-white">Model Confidence Scores</span>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                  <PolarGrid stroke="rgba(255,255,255,0.06)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: '#8892a4', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: '#4a5568', fontSize: 9 }}
                    tickCount={4}
                  />
                  <Radar
                    name="Confidence"
                    dataKey="A"
                    stroke="#00d4ff"
                    fill="#00d4ff"
                    fillOpacity={0.12}
                    strokeWidth={2}
                    dot={{ fill: '#00d4ff', r: 3 }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Bar chart */}
            <div className="glass rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp size={14} className="text-ember-400" />
                  <span className="font-grotesk text-sm font-semibold text-white">Age Group Distribution</span>
                </div>
                <span className="font-mono text-xs text-shadow-500">n = 18,344</span>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={barData} margin={{ top: 4, right: 4, left: -20, bottom: 4 }}>
                  <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
                  <XAxis
                    dataKey="age"
                    tick={{ fill: '#8892a4', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#4a5568', fontSize: 9, fontFamily: 'JetBrains Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                  <Bar dataKey="count" radius={[3, 3, 0, 0]}>
                    {barData.map((_, index) => (
                      <Cell key={index} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Metric cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {METRICS.map(m => (
            <motion.div key={m.label} variants={itemVariants} className="stat-card glow-border-ember">
              <div className="flex items-center justify-between mb-3">
                <m.icon size={18} style={{ color: m.color }} />
                <span
                  className="font-mono text-xs px-1.5 py-0.5 rounded"
                  style={{
                    color: m.delta.startsWith('+') ? '#10b981' : m.delta.startsWith('-') && m.label !== 'Avg Process Time' ? '#ff6b35' : '#10b981',
                    background: 'rgba(16,185,129,0.08)',
                  }}
                >
                  {m.delta}
                </span>
              </div>
              <div className="font-grotesk font-bold text-2xl text-white">{m.value}</div>
              <div className="font-grotesk text-xs text-shadow-400 uppercase tracking-widest mt-1">{m.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}


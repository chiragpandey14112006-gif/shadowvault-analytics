import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Shield, Zap, Globe, ArrowRight, Play } from 'lucide-react'
import Spline from '@splinetool/react-spline'

const floatingStats = [
  { label: 'Encrypted Files',       value: '2.4M+',  icon: Shield, color: 'vault' },
  { label: 'Verified Identities',   value: '891K',   icon: Zap,    color: 'ember' },
  { label: 'System Uptime',         value: '99.97%', icon: Globe,  color: 'neon'  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 22 } },
}

export default function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yParallax  = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opFade     = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      id="dashboard"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: '#0a0a0f' }}
    >
      {/* ── Animated Gradient Mesh Background ── */}
      <motion.div
        style={{ y: yParallax }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Primary mesh */}
        <div className="absolute inset-0 mesh-bg" />

        {/* Animated circles */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute top-[40%] right-[20%] w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,107,53,0.1) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.8) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </motion.div>

      {/* ── Main Content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* ── Left: Hero Text ── */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              {/* Eyebrow */}
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-vault-400/30 bg-vault-400/5 font-rajdhani text-xs tracking-[0.25em] uppercase text-vault-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-vault-400 animate-pulse" />
                  Classified // Tier-1 Security
                </span>
              </motion.div>

              {/* H1 */}
              <motion.div variants={itemVariants}>
                <h1 className="font-grotesk font-bold leading-[0.9] tracking-tight">
                  <span
                    className="block text-[clamp(4rem,9vw,7rem)] neon-gradient-text"
                    style={{ lineHeight: 1 }}
                  >
                    ShadowVault
                  </span>
                  <span
                    className="block text-[clamp(3.5rem,8vw,6.5rem)] text-white/90"
                    style={{ lineHeight: 1.05 }}
                  >
                    Analytics
                    <span className="text-vault-400">.</span>
                  </span>
                </h1>
              </motion.div>

              {/* Subheading */}
              <motion.p
                variants={itemVariants}
                className="text-[#8888aa] text-base sm:text-lg leading-relaxed max-w-lg font-grotesk"
              >
                Military-grade cryptographic vault infrastructure fused with
                real-time AI demographic verification. Your data, locked in the
                shadow council's most impenetrable fortress.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(0,212,255,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="group flex items-center gap-2 px-6 py-3 rounded-md
                    bg-vault-400 text-shadow-900 font-rajdhani font-bold text-sm tracking-widest uppercase
                    border border-vault-300/50 hover:bg-vault-300 transition-colors"
                >
                  <Shield size={16} />
                  Initialize Vault
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.04, borderColor: 'rgba(0,212,255,0.6)', color: '#00d4ff' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="group flex items-center gap-2 px-6 py-3 rounded-md
                    border border-white/15 text-white/70 font-rajdhani font-semibold text-sm tracking-widest uppercase
                    hover:bg-white/5 transition-all"
                >
                  <div className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center
                    group-hover:border-vault-400/60 group-hover:shadow-[0_0_8px_rgba(0,212,255,0.3)] transition-all">
                    <Play size={10} className="ml-0.5" />
                  </div>
                  View Demo
                </motion.button>
              </motion.div>

              {/* Trust bar */}
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-4 pt-2"
              >
                <div className="flex -space-x-2">
                  {['#ff6b35','#00d4ff','#8b5cf6','#22c55e'].map((c, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border-2 border-shadow-900"
                      style={{ backgroundColor: c, opacity: 0.85 }}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#555570] font-rajdhani tracking-wider">
                  <span className="text-vault-400 font-semibold">12,400+</span> operators active
                </span>
              </motion.div>
            </motion.div>

            {/* ── Right: Spline 3D Embed ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.4 }}
              className="relative hidden lg:flex items-center justify-center"
              style={{ minHeight: '520px' }}
            >
              {/* Glow behind spline */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, rgba(0,212,255,0.08) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }}
              />
              <div className="w-full h-[520px] rounded-2xl overflow-hidden relative">
                {/* Spline embed */}
                <Spline
                  scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
                  style={{ width: '100%', height: '100%' }}
                />
                {/* Corner decorators */}
                <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-vault-400/60 rounded-tl" />
                <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-vault-400/60 rounded-tr" />
                <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-vault-400/60 rounded-bl" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-vault-400/60 rounded-br" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Floating Stats Cards ── */}
      <motion.div
        style={{ opacity: opFade }}
        className="relative z-10 w-full pb-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {floatingStats.map((stat, i) => {
              const Icon = stat.icon
              const isVault = stat.color === 'vault'
              const isEmber = stat.color === 'ember'
              const borderColor = isVault ? '#00d4ff' : isEmber ? '#ff6b35' : '#8b5cf6'
              const glowColor   = isVault ? 'rgba(0,212,255,0.3)' : isEmber ? 'rgba(255,107,53,0.3)' : 'rgba(139,92,246,0.3)'
              const textColor   = isVault ? '#00d4ff' : isEmber ? '#ff6b35' : '#8b5cf6'

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.6 + i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass rounded-xl p-4 flex items-center gap-4 card-hover"
                  style={{
                    border: `1px solid ${borderColor}22`,
                    boxShadow: `0 0 20px ${glowColor}20`,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${borderColor}15`, border: `1px solid ${borderColor}30` }}
                  >
                    <Icon size={18} style={{ color: textColor }} />
                  </div>
                  <div>
                    <div className="font-grotesk font-bold text-xl" style={{ color: textColor }}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#555570] font-rajdhani tracking-wider uppercase">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none"
      >
        <span className="text-[10px] font-rajdhani tracking-[0.3em] uppercase text-[#555570]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-vault-400/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}

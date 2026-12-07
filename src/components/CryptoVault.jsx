import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Lock, Upload, CheckCircle, Clock, HardDrive,
  Terminal, ChevronRight, Shield, Key, Cpu, AlertTriangle
} from 'lucide-react'

/* ── Mock data ──────────────────────────────────────────────────────────────── */
const MOCK_FILES = [
  { name: 'classified_ops_2024.pdf',  size: '4.2 MB',  status: 'ENCRYPTED', id: 1 },
  { name: 'vault_manifest_alpha.xlsx',size: '1.8 MB',  status: 'ENCRYPTED', id: 2 },
  { name: 'shadow_council_keys.bin',  size: '256 B',   status: 'ENCRYPTED', id: 3 },
  { name: 'biometric_hashes.db',      size: '18.4 MB', status: 'ENCRYPTED', id: 4 },
  { name: 'encrypted_comms_log.txt',  size: '820 KB',  status: 'PENDING',   id: 5 },
]

const VAULT_STATS = [
  { label: 'Total Files',    value: '2,441',  icon: HardDrive,    color: '#00d4ff' },
  { label: 'Encrypted',      value: '2,436',  icon: Lock,         color: '#22c55e' },
  { label: 'Pending',        value: '5',      icon: Clock,        color: '#ff9500' },
  { label: 'Storage Used',   value: '14.7 GB',icon: Cpu,          color: '#8b5cf6' },
]

function generateIV() {
  const bytes = Array.from({ length: 12 }, () =>
    Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
  )
  return bytes.join('')
}

function generateLogEntry(index) {
  const now    = new Date()
  const ts     = now.toISOString().replace('T', ' ').slice(0, 19)
  const events = [
    `[AES-256-GCM] File encrypted successfully — IV: ${generateIV()}`,
    `[KEY-GEN] 256-bit symmetric key generated — PBKDF2/SHA-512`,
    `[AUTH] Tag verified — 128-bit GCM authentication passed`,
    `[VAULT] Sharding complete — 3/5 threshold secret shares distributed`,
    `[AUDIT] Zero-knowledge proof submitted to council relay`,
    `[ENTROPY] /dev/urandom seeded — 4096 bits collected`,
  ]
  return { ts, msg: events[index % events.length], id: index }
}

const ACTIVITY_LOG = Array.from({ length: 12 }, (_, i) => generateLogEntry(i))

/* ── Section Header ─────────────────────────────────────────────────────────── */
function SectionHeader({ eyebrow, title, subtitle, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      className="text-center mb-16"
    >
      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-vault-400/30
        bg-vault-400/5 font-rajdhani text-xs tracking-[0.25em] uppercase text-vault-400 mb-4">
        <Lock size={11} />
        {eyebrow}
      </span>
      <h2 className="font-grotesk font-bold text-4xl sm:text-5xl text-white mb-4">
        {title}
        <span className="text-vault-400">.</span>
      </h2>
      <p className="text-[#8888aa] text-base max-w-xl mx-auto font-grotesk leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  )
}

/* ── Upload Zone ────────────────────────────────────────────────────────────── */
function UploadZone({ files, onSimulateUpload }) {
  const [dragging, setDragging] = useState(false)

  const handleDragOver = useCallback(e => {
    e.preventDefault()
    setDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => setDragging(false), [])

  const handleDrop = useCallback(e => {
    e.preventDefault()
    setDragging(false)
    onSimulateUpload()
  }, [onSimulateUpload])

  return (
    <div className="space-y-4">
      {/* Drop Target */}
      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={onSimulateUpload}
        animate={dragging
          ? { borderColor: '#00d4ff', boxShadow: '0 0 24px rgba(0,212,255,0.4)' }
          : { borderColor: 'rgba(0,212,255,0.25)', boxShadow: '0 0 0px rgba(0,212,255,0)' }
        }
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="relative rounded-xl border-2 border-dashed cursor-pointer
          flex flex-col items-center justify-center gap-4 py-12 px-6
          bg-vault-400/[0.02] hover:bg-vault-400/[0.04] transition-colors group"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl border border-vault-400/30 bg-vault-400/10
            flex items-center justify-center group-hover:border-vault-400/60 transition-colors"
        >
          <Lock size={28} className="text-vault-400" />
        </motion.div>

        <div className="text-center">
          <p className="font-rajdhani font-bold text-sm tracking-[0.2em] uppercase text-vault-400">
            DROP FILES TO ENCRYPT
          </p>
          <p className="text-xs text-[#555570] mt-1 font-rajdhani tracking-wider">
            or click to browse — AES-256-GCM applied instantly
          </p>
        </div>

        <div className="flex gap-2 flex-wrap justify-center">
          {['PDF','XLSX','BIN','DB','JSON','ZIP'].map(ext => (
            <span key={ext} className="px-2 py-0.5 rounded text-[10px] font-rajdhani tracking-wider
              border border-white/10 text-[#555570] bg-white/[0.02]">
              {ext}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Uploaded Files List */}
      <AnimatePresence>
        {files.map((file, i) => (
          <motion.div
            key={file.id}
            initial={{ opacity: 0, x: -20, height: 0 }}
            animate={{ opacity: 1, x: 0, height: 'auto' }}
            exit={{ opacity: 0, x: 20, height: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26, delay: i * 0.06 }}
            className="flex items-center gap-3 px-4 py-3 rounded-lg
              bg-shadow-800/60 border border-white/5 hover:border-vault-400/20 transition-colors group"
          >
            <div className="w-8 h-8 rounded-md bg-vault-400/10 flex items-center justify-center flex-shrink-0">
              <Lock size={14} className="text-vault-400" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <p className="text-sm text-white/80 font-grotesk truncate">{file.name}</p>
              </div>
              <p className="text-[11px] text-[#555570] font-rajdhani tracking-wider">{file.size}</p>
            </div>

            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-rajdhani font-bold tracking-wider uppercase flex-shrink-0
              ${file.status === 'ENCRYPTED'
                ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
              }`}>
              {file.status === 'ENCRYPTED'
                ? <CheckCircle size={10} />
                : <AlertTriangle size={10} />
              }
              {file.status}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

/* ── Encryption Config Panel ────────────────────────────────────────────────── */
function EncryptionConfig({ iv }) {
  const params = [
    { label: 'Algorithm',  value: 'AES-256-GCM', badge: true,  color: '#00d4ff' },
    { label: 'Key Size',   value: '256-bit',      badge: false, color: '#00d4ff' },
    { label: 'IV',         value: iv,             badge: false, color: '#8b5cf6', mono: true },
    { label: 'Auth Tag',   value: '128-bit',      badge: false, color: '#22c55e' },
    { label: 'KDF',        value: 'PBKDF2-SHA512',badge: false, color: '#ff9500' },
    { label: 'Iterations', value: '600,000',      badge: false, color: '#ff9500' },
  ]

  return (
    <div className="glass rounded-xl p-6 border border-vault-400/10 space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Key size={15} className="text-vault-400" />
        <h3 className="font-rajdhani font-bold text-sm tracking-widest uppercase text-white/80">
          Encryption Config
        </h3>
      </div>

      <div className="space-y-3">
        {params.map((p) => (
          <div key={p.label} className="flex items-center justify-between gap-4">
            <span className="text-xs text-[#555570] font-rajdhani tracking-wider uppercase flex-shrink-0">
              {p.label}
            </span>
            {p.badge ? (
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-rajdhani font-bold tracking-wider border"
                style={{ color: p.color, borderColor: `${p.color}40`, background: `${p.color}10` }}
              >
                {p.value}
              </span>
            ) : (
              <span
                className={`text-xs font-semibold text-right ${p.mono ? 'font-mono text-[10px]' : ''}`}
                style={{ color: p.color }}
              >
                {p.value}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="pt-2">
        <div className="flex justify-between text-[10px] font-rajdhani tracking-wider text-[#555570] mb-1.5">
          <span>ENCRYPTION STRENGTH</span>
          <span className="text-green-400">MAXIMUM</span>
        </div>
        <div className="h-1.5 rounded-full bg-shadow-700 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '97%' }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, #00d4ff, #00ffcc)',
              boxShadow: '0 0 8px rgba(0,212,255,0.6)',
            }}
          />
        </div>
      </div>
    </div>
  )
}

/* ── Vault Stats Bar ────────────────────────────────────────────────────────── */
function VaultStatsBar({ inView }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {VAULT_STATS.map((stat, i) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.1 + i * 0.08 }}
            className="glass rounded-xl p-5 text-center card-hover"
            style={{ border: `1px solid ${stat.color}18` }}
          >
            <div
              className="w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center"
              style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}30` }}
            >
              <Icon size={18} style={{ color: stat.color }} />
            </div>
            <div className="font-grotesk font-bold text-2xl" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="text-[10px] text-[#555570] font-rajdhani tracking-[0.2em] uppercase mt-1">
              {stat.label}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

/* ── Activity Log ───────────────────────────────────────────────────────────── */
function ActivityLog({ inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.3 }}
      className="rounded-xl overflow-hidden border border-vault-400/10"
    >
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-shadow-800 border-b border-white/5">
        <Terminal size={13} className="text-vault-400" />
        <span className="font-rajdhani text-xs tracking-[0.2em] uppercase text-[#555570]">
          Vault Activity Log
        </span>
        <div className="ml-auto flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
      </div>

      {/* Log Body */}
      <div
        className="bg-shadow-950/80 p-4 h-56 overflow-y-auto terminal space-y-1.5"
        style={{ scrollbarWidth: 'thin' }}
      >
        {ACTIVITY_LOG.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 + i * 0.06 }}
            className="flex gap-3 text-[11px]"
          >
            <span className="text-[#555570] flex-shrink-0">{entry.ts}</span>
            <ChevronRight size={10} className="text-vault-400 mt-0.5 flex-shrink-0" />
            <span className="text-vault-400/80 break-all">{entry.msg}</span>
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="flex gap-1 items-center mt-2"
        >
          <span className="text-[#555570] text-[11px]">{'>'}</span>
          <span className="w-2 h-3 bg-vault-400/60 rounded-sm" />
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ── Main Component ─────────────────────────────────────────────────────────── */
export default function CryptoVault() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const [files, setFiles] = useState(MOCK_FILES.slice(0, 3))
  const [iv]   = useState(generateIV)

  const handleSimulateUpload = useCallback(() => {
    const remaining = MOCK_FILES.filter(f => !files.find(e => e.id === f.id))
    if (remaining.length > 0) {
      setFiles(prev => [...prev, remaining[0]])
    }
  }, [files])

  return (
    <section
      id="vault"
      ref={ref}
      className="section-padding mesh-bg relative"
      style={{ backgroundColor: '#0d0d14' }}
    >
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-vault-400/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Cryptographic Engine"
          title="Crypto Vault"
          subtitle="AES-256-GCM encryption with zero-knowledge proofs. Your files are encrypted client-side before they ever leave your machine."
          inView={inView}
        />

        {/* Stats Bar */}
        <div className="mb-10">
          <VaultStatsBar inView={inView} />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Upload Zone */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 160, damping: 22, delay: 0.2 }}
          >
            <h3 className="font-rajdhani font-bold text-sm tracking-[0.2em] uppercase text-[#555570] mb-4 flex items-center gap-2">
              <Upload size={13} />
              Secure Upload
            </h3>
            <UploadZone files={files} onSimulateUpload={handleSimulateUpload} />
          </motion.div>

          {/* Config Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 160, damping: 22, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="font-rajdhani font-bold text-sm tracking-[0.2em] uppercase text-[#555570] flex items-center gap-2">
              <Shield size={13} />
              Cipher Configuration
            </h3>
            <EncryptionConfig iv={iv} />

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 24px rgba(0,212,255,0.4)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="w-full py-3 rounded-xl font-rajdhani font-bold text-sm tracking-widest uppercase
                bg-vault-400 text-shadow-900 hover:bg-vault-300 transition-colors
                flex items-center justify-center gap-2"
            >
              <Lock size={15} />
              Encrypt All Files
            </motion.button>
          </motion.div>
        </div>

        {/* Activity Log */}
        <ActivityLog inView={inView} />
      </div>
    </section>
  )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Hexagon, Zap, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Dashboard', href: '#' },
  { label: 'Vault',     href: '#vault' },
  { label: 'Face-ID',  href: '#faceid' },
  { label: 'Analytics',href: '#' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="relative">
            <Hexagon
              size={28}
              className="text-vault-400 animate-pulse-neon"
              strokeWidth={1.5}
            />
            <Zap
              size={12}
              className="absolute inset-0 m-auto text-vault-400"
              strokeWidth={2}
            />
          </div>
          <span
            className="font-grotesk font-bold text-lg tracking-widest neon-text-teal"
            style={{ letterSpacing: '0.2em' }}
          >
            SHADOWVAULT
          </span>
        </motion.a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1,  y: 0 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              className="font-grotesk text-sm font-medium text-shadow-200 hover:text-vault-400 transition-colors duration-200 tracking-wide uppercase relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-vault-400 group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </nav>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1,  x: 0 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
          className="hidden md:flex items-center gap-3"
        >
          <div className="text-xs font-mono text-shadow-400 border border-white/10 px-2 py-1 rounded">
            <span className="text-neon-green animate-pulse-neon">●</span> SECURE
          </div>
          <button className="btn-ember text-xs py-2 px-5">
            Connect Wallet
          </button>
        </motion.div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-shadow-300 hover:text-vault-400 transition-colors"
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
            className="md:hidden overflow-hidden glass border-t border-white/5"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-shadow-200 hover:text-vault-400 transition-colors font-grotesk font-medium tracking-wide uppercase text-sm"
                >
                  {link.label}
                </a>
              ))}
              <button className="btn-ember text-xs py-2 w-full mt-2">Connect Wallet</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

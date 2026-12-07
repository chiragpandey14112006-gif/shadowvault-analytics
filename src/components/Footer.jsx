import { motion } from 'framer-motion'
import { Hexagon, Zap, Github, BookOpen, Code2, Heart } from 'lucide-react'

const footerLinks = [
  { label: 'GitHub',    href: 'https://github.com', icon: Github   },
  { label: 'Docs',      href: '#',                  icon: BookOpen },
  { label: 'API Ref',   href: '#',                  icon: Code2    },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-shadow-950 py-12 overflow-hidden">
      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.5) 30%, rgba(139,92,246,0.5) 70%, transparent 100%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="flex flex-col items-center md:items-start gap-2"
          >
            <div className="flex items-center gap-2">
              <div className="relative">
                <Hexagon size={22} className="text-vault-400" strokeWidth={1.5} />
                <Zap size={10} className="absolute inset-0 m-auto text-vault-400" strokeWidth={2} />
              </div>
              <span className="font-grotesk font-bold tracking-widest neon-text-teal text-sm" style={{ letterSpacing: '0.2em' }}>
                SHADOWVAULT
              </span>
            </div>
            <p className="font-mono text-xs text-shadow-500 tracking-widest uppercase">
              Built for the Shadow Council
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.1 }}
            className="flex items-center gap-6"
          >
            {footerLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-center gap-1.5 font-grotesk text-sm text-shadow-400 hover:text-vault-400 transition-colors duration-200 group"
              >
                <link.icon size={13} className="group-hover:scale-110 transition-transform" />
                {link.label}
              </a>
            ))}
          </motion.div>

          {/* Tech stack badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
            className="flex flex-wrap gap-2 justify-center md:justify-end"
          >
            {['React', 'Vite', 'Tailwind', 'Framer', 'Recharts'].map(tech => (
              <span
                key={tech}
                className="font-mono text-xs px-2 py-0.5 rounded border border-white/8 text-shadow-500"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono text-xs text-shadow-600">
            © 2026 ShadowVault Analytics. MIT License. All ops are classified.
          </p>
          <p className="font-mono text-xs text-shadow-600 flex items-center gap-1.5">
            Crafted with <Heart size={10} className="text-ember-400" /> using React + Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}


import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const rings = [160, 220, 280, 340]

export default function Home() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-16">
      {/* Animated rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden>
        {rings.map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border border-accent/10"
            style={{ width: size, height: size }}
            animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
        <div className="w-24 h-24 rounded-full border-2 border-accent/30 bg-accent/5 flex items-center justify-center">
          <span className="font-mono text-accent font-bold text-xl">BA</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-accent text-sm tracking-widest uppercase mb-4"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white leading-tight"
        >
          Adebukola
          <br />
          <span className="text-accent">Aaliyah</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-gray-400 leading-relaxed"
        >
          Full-Stack Developer &amp; Cybersecurity Enthusiast
          <br />
          Building fast, secure, and scalable backend systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <Link
            to="/projects"
            className="px-7 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3 border border-white/20 text-white font-semibold rounded-lg hover:border-accent hover:text-accent transition-colors"
          >
            Get In Touch
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '4+', label: 'Years Experience' },
            { value: '25%', label: 'API Speed Boost' },
            { value: '10+', label: 'Projects Shipped' },
            { value: '3+', label: 'Languages' },
          ].map(({ value, label }) => (
            <div key={label} className="bg-card border border-white/5 rounded-xl p-4">
              <p className="text-2xl font-bold text-accent">{value}</p>
              <p className="text-xs text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-9 rounded-full border border-white/20 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-accent rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}

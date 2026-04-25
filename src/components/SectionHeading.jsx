import { motion } from 'framer-motion'

export default function SectionHeading({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12 text-center"
    >
      {label && (
        <span className="font-mono text-accent text-sm tracking-widest uppercase mb-3 block">
          {label}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold text-white">{title}</h2>
      {subtitle && <p className="mt-3 text-gray-400 max-w-xl mx-auto">{subtitle}</p>}
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

const projects = [
  {
    title: 'Gym Progress Tracker',
    description:
      'A React-based fitness app to log workouts, track personal records, and visualize progress over time with interactive charts. Features user authentication and a clean mobile-first UI.',
    tags: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
    github: 'https://github.com/bukihax',
    demo: null,
    emoji: '🏋️',
  },
  {
    title: 'Buki Worx Studio',
    description:
      'A fully responsive website for a fitness business featuring class schedules, trainer profiles, and a booking form. Built for performance and accessibility.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
    github: 'https://github.com/bukihax/buki-worx-studio',
    demo: null,
    emoji: '💪',
  },
  {
    title: 'Portfolio Website',
    description:
      'This very site — built with React, Vite, Tailwind CSS, and Framer Motion. Multi-page SPA with smooth animations, responsive design, and a contact form.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/bukihax/portfolio',
    demo: null,
    emoji: '🌐',
  },
  {
    title: 'Network Security Scanner',
    description:
      'A Python CLI tool that wraps Nmap to automate host discovery and vulnerability scans, outputting structured JSON reports for further analysis.',
    tags: ['Python', 'Nmap', 'Cybersecurity', 'CLI'],
    github: 'https://github.com/bukihax',
    demo: null,
    emoji: '🔐',
  },
]

const card = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
}

export default function Projects() {
  return (
    <section className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="My Work"
          title="Projects"
          subtitle="A selection of things I've built — from full-stack apps to security tools."
        />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {projects.map((p) => (
            <motion.article
              key={p.title}
              variants={card}
              transition={{ duration: 0.5 }}
              className="bg-card border border-white/5 rounded-2xl p-6 flex flex-col gap-4 hover:border-accent/30 transition-colors group"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{p.emoji}</span>
                <div className="flex gap-3">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-accent transition-colors text-xs border border-white/10 px-3 py-1 rounded-full"
                    >
                      Live ↗
                    </a>
                  )}
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-accent transition-colors"
                    aria-label="GitHub"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">{p.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono bg-dark border border-white/5 text-gray-400 px-2.5 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

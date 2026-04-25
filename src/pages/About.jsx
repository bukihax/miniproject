import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

const skills = {
  Languages: ['Python', 'JavaScript', 'Java', 'C++', 'SQL', 'Bash'],
  Frameworks: ['React', 'Node.js', 'Express', 'Flask', 'REST APIs'],
  'Security / Networking': ['Wireshark', 'Nmap', 'Metasploit', 'Burp Suite', 'TCP/IP'],
  'Operating Systems': ['Linux', 'Windows', 'macOS'],
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export default function About() {
  return (
    <section className="pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading label="Who I am" title="About Me" />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 text-gray-400 leading-relaxed"
          >
            <p>
              I'm a full-stack developer and cybersecurity student with{' '}
              <span className="text-white font-medium">4+ years of experience</span> building performant backend
              systems and responsive web applications.
            </p>
            <p>
              I specialize in Python and JavaScript ecosystems, with a strong interest in network security, API
              optimization, and developer tooling. My background spans both software engineering and cybersecurity,
              giving me a security-first mindset when writing code.
            </p>
            <p>
              When I'm not coding, you'll find me in the gym, running my fitness business{' '}
              <span className="text-accent font-medium">Buki Worx Studio</span>, or exploring new CTF challenges.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              {[
                { icon: '📍', text: 'Orlando, FL' },
                { icon: '🎓', text: 'UCF Student' },
                { icon: '🔐', text: 'Cybersecurity Focus' },
              ].map(({ icon, text }) => (
                <span
                  key={text}
                  className="flex items-center gap-2 text-sm bg-card border border-white/5 px-3 py-1.5 rounded-full text-gray-300"
                >
                  {icon} {text}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {Object.entries(skills).map(([category, items]) => (
              <motion.div key={category} variants={item}>
                <h3 className="text-xs font-mono text-accent uppercase tracking-widest mb-3">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm bg-card border border-white/5 text-gray-300 px-3 py-1 rounded-md hover:border-accent/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

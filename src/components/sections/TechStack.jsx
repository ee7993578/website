import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const techCategories = [
  {
    name: 'Frontend',
    color: '#00E5FF',
    techs: [
      { name: 'React JS', icon: '⚛️' },
      { name: 'HTML5', icon: '🌐' },
      { name: 'CSS3', icon: '🎨' },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'Tailwind CSS', icon: '💨' },
    ],
  },
  {
    name: 'Backend',
    color: '#7C3AED',
    techs: [
      { name: 'Java', icon: '☕' },
      { name: 'Spring Boot', icon: '🍃' },
      { name: 'Hibernate', icon: '🔄' },
      { name: 'JPA', icon: '📦' },
      { name: 'ASP.NET', icon: '🔷' },
    ],
  },
  {
    name: 'Database',
    color: '#00FFA3',
    techs: [
      { name: 'SQL Server', icon: '🗄️' },
      { name: 'MySQL', icon: '🐬' },
    ],
  },
  {
    name: 'Tools & DevOps',
    color: '#F59E0B',
    techs: [
      { name: 'Git', icon: '🔀' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'Vercel', icon: '▲' },
      { name: 'Postman', icon: '📮' },
    ],
  },
]

function TechBadge({ tech, color, delay }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.08, y: -4 }}
      className="glass-card flex flex-col items-center gap-2 p-4 cursor-default group"
      style={{ borderColor: `${color}20` }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform"
        style={{ background: `${color}15` }}
      >
        {tech.icon}
      </div>
      <span className="text-white/70 text-xs font-medium text-center group-hover:text-white transition-colors">
        {tech.name}
      </span>
    </motion.div>
  )
}

export default function TechStack() {
  const ref = useRef()
  const inView = useInView(ref, { once: true })

  return (
    <section id="tech" className="section-padding relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,229,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-screen-2xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-primary text-sm font-medium">Technologies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            Our <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Industry-leading technologies chosen for performance, scalability, and developer experience.
          </p>
        </motion.div>

        {/* Tech categories */}
        <div className="space-y-10">
          {techCategories.map((cat, ci) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, x: ci % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.15 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px flex-1 max-w-16" style={{ background: `linear-gradient(90deg, transparent, ${cat.color})` }} />
                <span className="text-sm font-bold uppercase tracking-widest" style={{ color: cat.color }}>
                  {cat.name}
                </span>
                <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${cat.color}, transparent)` }} />
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3">
                {cat.techs.map((tech, ti) => (
                  <TechBadge key={tech.name} tech={tech} color={cat.color} delay={ci * 0.1 + ti * 0.05} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Technologies Mastered', value: '15+' },
            { label: 'Lines of Code Written', value: '500K+' },
            { label: 'Projects Shipped', value: '100+' },
            { label: 'Years of Experience', value: '3+' },
          ].map((s) => (
            <div key={s.label} className="glass-card p-5 text-center">
              <div className="text-3xl font-black gradient-text mb-1">{s.value}</div>
              <div className="text-white/40 text-xs">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

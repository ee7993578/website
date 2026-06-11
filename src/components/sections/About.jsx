import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  FiCode, FiSmartphone, FiDatabase, FiLayout,
  FiGlobe, FiCloud, FiCpu, FiLifeBuoy
} from 'react-icons/fi'

const strengths = [
  { icon: FiCode, title: 'Custom Software Development', desc: 'Enterprise-grade software tailored precisely to your business needs and workflows.', color: '#00E5FF' },
  { icon: FiSmartphone, title: 'Mobile App Development', desc: 'Native Android & iOS apps with stunning UI/UX and seamless performance.', color: '#7C3AED' },
  { icon: FiDatabase, title: 'ERP Solutions', desc: 'Comprehensive ERP systems that streamline operations, boost productivity.', color: '#00FFA3' },
  { icon: FiLayout, title: 'UI/UX Design', desc: 'Pixel-perfect interfaces that deliver exceptional user experiences.', color: '#F59E0B' },
  { icon: FiGlobe, title: 'Web Development', desc: 'Fast, responsive websites and web apps built with modern tech stacks.', color: '#00E5FF' },
  { icon: FiCloud, title: 'Cloud Solutions', desc: 'Scalable cloud architecture for high availability and performance.', color: '#7C3AED' },
  { icon: FiCpu, title: 'AI Integration', desc: 'Smart automation and AI-powered features to future-proof your products.', color: '#00FFA3' },
  { icon: FiLifeBuoy, title: 'Maintenance & Support', desc: 'Dedicated post-launch support to keep your software running flawlessly.', color: '#F59E0B' },
]

function StrengthCard({ item, index }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="glass-card p-6 group hover:scale-105 transition-all duration-300 cursor-default"
      style={{ '--card-color': item.color }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
        style={{ background: `${item.color}20`, border: `1px solid ${item.color}30` }}
      >
        <item.icon size={22} style={{ color: item.color }} />
      </div>
      <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
      <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
      <div
        className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
        style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
      />
    </motion.div>
  )
}

export default function About() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
      </div>

      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="text-secondary text-sm font-medium tracking-wide">About Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            Why Choose{' '}
            <span className="gradient-text">Brythiq Solution?</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            We combine technical excellence with creative innovation to deliver solutions that stand out in today's competitive digital landscape.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {strengths.map((item, i) => (
            <StrengthCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-14"
        >
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold hover:scale-105 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
          >
            Start Your Project Today
          </button>
        </motion.div>
      </div>
    </section>
  )
}

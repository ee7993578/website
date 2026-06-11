import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiZap, FiDollarSign, FiLayers, FiStar, FiShield, FiUsers } from 'react-icons/fi'

const reasons = [
  { icon: FiZap, title: 'Fast Delivery', desc: 'We follow agile methodology with weekly sprint deliverables, ensuring your project ships on time every time.', color: '#00E5FF', stat: '2x Faster' },
  { icon: FiDollarSign, title: 'Affordable Pricing', desc: 'Premium quality software at competitive pricing. Transparent quotes with no hidden costs or surprise bills.', color: '#00FFA3', stat: '40% Savings' },
  { icon: FiLayers, title: 'Scalable Architecture', desc: 'Future-proof code designed to scale from 10 to 10 million users without costly rewrites.', color: '#7C3AED', stat: '99.9% Uptime' },
  { icon: FiStar, title: 'Modern Design', desc: 'Apple-inspired UI/UX that users love. Every pixel is intentional, every interaction is delightful.', color: '#F59E0B', stat: '4.9★ Rating' },
  { icon: FiShield, title: 'Long Term Support', desc: 'We don\'t disappear after launch. Dedicated support, regular updates, and proactive monitoring for years.', color: '#00E5FF', stat: '24/7 Support' },
  { icon: FiUsers, title: 'Experienced Developers', desc: 'Senior engineers with 3+ years of enterprise software experience across diverse industries.', color: '#00FFA3', stat: '3+ Years Exp' },
]

export default function WhyUs() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="why-us" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 80% 20%, rgba(0,229,255,0.04) 0%, transparent 60%)' }} />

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
            <span className="text-primary text-sm font-medium">Why Clients Love Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            What Makes Us{' '}
            <span className="gradient-text">Different</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            We're not just developers — we're your long-term technology partners.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-7 group hover:scale-105 transition-all duration-300 relative overflow-hidden"
              style={{ borderColor: `${r.color}15` }}
            >
              {/* Background glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl" style={{ background: r.color }} />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${r.color}15` }}>
                    <r.icon size={22} style={{ color: r.color }} />
                  </div>
                  <span className="text-xs font-black px-3 py-1 rounded-full" style={{ background: `${r.color}15`, color: r.color }}>
                    {r.stat}
                  </span>
                </div>
                <h3 className="text-white font-bold text-base mb-3">{r.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

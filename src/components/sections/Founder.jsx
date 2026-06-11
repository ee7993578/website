import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const skills = [
  'Android Development', 'Java Development', 'Spring Boot',
  'SQL Server', 'ASP.NET', 'React JS', 'ERP Development', 'Enterprise Software',
]

const socials = [
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/mohd-mustaqeem', color: '#0077B5' },
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/mohd-mustaqeem', color: '#ffffff' },
  { icon: FiMail, label: 'Email', href: 'mailto:mustakimraza38@gmail.com', color: '#00E5FF' },
  { icon: FaWhatsapp, label: 'WhatsApp', href: 'https://wa.me/917830402482', color: '#25D366' },
]

export default function Founder() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="founder" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(0,229,255,0.05) 0%, transparent 60%)' }} />

      <div className="max-w-screen-2xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-accent text-sm font-medium">The Team</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
            Meet The <span className="gradient-text">Founder</span>
          </h2>
        </motion.div>

        {/* Founder card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 sm:p-12 grid md:grid-cols-2 gap-10 items-center"
          >
            {/* Photo placeholder */}
            <div className="flex flex-col items-center md:items-start">
              <div className="relative mb-6">
                <div
                  className="w-48 h-48 rounded-2xl flex items-center justify-center text-7xl"
                  style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))', border: '1px solid rgba(0,229,255,0.2)' }}
                >
                  👨‍💻
                </div>
                {/* Glow */}
                <div className="absolute inset-0 rounded-2xl blur-2xl opacity-30" style={{ background: 'linear-gradient(135deg, #00E5FF, #7C3AED)' }} />
                {/* Online badge */}
                <div className="absolute -bottom-2 -right-2 flex items-center gap-1.5 glass-card px-3 py-1.5 text-xs font-semibold text-accent">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  Available
                </div>
              </div>

              {/* Social icons */}
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl glass-card flex items-center justify-center hover:scale-110 transition-all duration-300"
                    style={{ borderColor: `${s.color}30` }}
                    title={s.label}
                  >
                    <s.icon size={16} style={{ color: s.color }} />
                  </a>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Founder & Software Engineer</div>
              <h3 className="text-3xl font-black text-white mb-1">Mohd Mustaqeem</h3>
              <p className="text-white/40 text-sm mb-5">B.Tech Graduate · Software Engineer · Entrepreneur</p>

              <p className="text-white/60 leading-relaxed text-sm mb-6">
                Passionate B.Tech graduate and Software Engineer who founded Brythiq Solution to deliver world-class digital solutions. With hands-on expertise in full-stack development, ERP systems, and enterprise software, Mustaqeem leads a team dedicated to transforming business challenges into elegant software.
              </p>

              <div className="mb-6">
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Expertise</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full text-xs font-medium text-primary bg-primary/10 border border-primary/20">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
              >
                Let's Work Together
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

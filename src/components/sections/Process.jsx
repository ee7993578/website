import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiSearch, FiClipboard, FiPenTool, FiCode, FiCheckCircle, FiUploadCloud, FiHeadphones } from 'react-icons/fi'

const steps = [
  { num: '01', icon: FiSearch, title: 'Requirement Analysis', desc: 'We deep-dive into your business goals, technical requirements, and user needs to create a comprehensive project blueprint.', color: '#00E5FF' },
  { num: '02', icon: FiClipboard, title: 'Planning', desc: 'Detailed project roadmap with milestones, timeline estimates, technology selection, and resource allocation.', color: '#7C3AED' },
  { num: '03', icon: FiPenTool, title: 'UI/UX Design', desc: 'Wireframes, prototypes, and pixel-perfect designs crafted in Figma with user testing and feedback iterations.', color: '#00FFA3' },
  { num: '04', icon: FiCode, title: 'Development', desc: 'Agile development with weekly sprints, code reviews, and regular client demos to ensure alignment at every stage.', color: '#F59E0B' },
  { num: '05', icon: FiCheckCircle, title: 'Testing & QA', desc: 'Rigorous manual and automated testing — unit, integration, performance, and security testing before release.', color: '#00E5FF' },
  { num: '06', icon: FiUploadCloud, title: 'Deployment', desc: 'Smooth production deployment with zero downtime, CI/CD pipelines, monitoring setup, and go-live support.', color: '#7C3AED' },
  { num: '07', icon: FiHeadphones, title: 'Support & Maintenance', desc: 'Dedicated post-launch support with proactive monitoring, regular updates, and fast response times.', color: '#00FFA3' },
]

export default function Process() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-screen-2xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-accent text-sm font-medium">How We Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            Our <span className="gradient-text">Development Process</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            A proven, transparent process that ensures quality at every step.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line - desktop */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-accent/40" />

          <div className="space-y-6 lg:space-y-0">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`lg:flex items-center gap-8 lg:mb-8 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className={`lg:w-5/12 ${isLeft ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="glass-card p-6 group hover:scale-105 transition-transform duration-300" style={{ borderColor: `${step.color}20` }}>
                      <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${step.color}15` }}>
                          <step.icon size={18} style={{ color: step.color }} />
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-widest" style={{ color: step.color }}>Step {step.num}</div>
                          <h3 className="text-white font-bold text-sm">{step.title}</h3>
                        </div>
                      </div>
                      <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex w-2/12 justify-center">
                    <div className="relative">
                      <div className="w-5 h-5 rounded-full border-2 z-10 relative" style={{ background: '#050816', borderColor: step.color, boxShadow: `0 0 12px ${step.color}60` }} />
                    </div>
                  </div>

                  {/* Empty space */}
                  <div className="hidden lg:block lg:w-5/12" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

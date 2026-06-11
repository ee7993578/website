import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Principal, Sunrise Public School',
    text: 'Brythiq Solution delivered our School ERP system in just 6 weeks. The fee management and attendance modules have saved us countless hours. Exceptional quality and support!',
    rating: 5,
    avatar: 'RK',
    color: '#00E5FF',
  },
  {
    name: 'Priya Sharma',
    role: 'Owner, Flavors Restaurant',
    text: 'Our restaurant management app transformed how we operate. Real-time order tracking, billing, and inventory are now seamless. The team was professional and responsive throughout.',
    rating: 5,
    avatar: 'PS',
    color: '#7C3AED',
  },
  {
    name: 'Amit Singh',
    role: 'Director, TechRetail Pvt. Ltd.',
    text: 'The POS system Brythiq built for us is outstanding. It handles our high-volume retail operations flawlessly. Best investment we made for our business automation.',
    rating: 5,
    avatar: 'AS',
    color: '#00FFA3',
  },
  {
    name: 'Sunita Verma',
    role: 'CEO, EduQuest Learning',
    text: 'Our quiz platform for government exam aspirants exceeded expectations. 10,000+ students use it daily. Brythiq team is truly talented and deeply committed.',
    rating: 5,
    avatar: 'SV',
    color: '#F59E0B',
  },
  {
    name: 'Mohammed Raza',
    role: 'Manager, ClearPay Finance',
    text: 'The banking application they developed is secure, fast, and intuitive. The code quality and architecture are enterprise-grade. Highly recommend Brythiq Solution.',
    rating: 5,
    avatar: 'MR',
    color: '#00E5FF',
  },
  {
    name: 'Kavya Nair',
    role: 'Founder, NIOS Hub',
    text: 'From concept to launch in 8 weeks — our e-commerce platform for NIOS books runs beautifully. Orders, payments, and digital downloads all work perfectly. Fantastic team!',
    rating: 5,
    avatar: 'KN',
    color: '#7C3AED',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [auto, setAuto] = useState(true)
  const ref = useRef()
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 4000)
    return () => clearInterval(t)
  }, [auto])

  const prev = () => { setAuto(false); setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length) }
  const next = () => { setAuto(false); setCurrent((c) => (c + 1) % testimonials.length) }

  const t = testimonials[current]

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-screen-2xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="text-secondary text-sm font-medium">Client Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            What Clients <span className="gradient-text">Say</span>
          </h2>
        </motion.div>

        {/* Main testimonial */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-8 sm:p-10 text-center mb-8"
              style={{ borderColor: `${t.color}25` }}
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FiStar key={i} size={18} className="fill-current" style={{ color: '#F59E0B' }} />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-white/80 text-lg sm:text-xl leading-relaxed italic mb-8">
                "{t.text}"
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-black text-white" style={{ background: `linear-gradient(135deg, ${t.color}, #7C3AED)` }}>
                  {t.avatar}
                </div>
                <div className="font-bold text-white">{t.name}</div>
                <div className="text-white/40 text-sm">{t.role}</div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button onClick={prev} className="p-3 glass-card hover:border-primary/40 transition-all rounded-xl">
              <FiChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAuto(false); setCurrent(i) }}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-6' : 'bg-white/20 w-2'}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-3 glass-card hover:border-primary/40 transition-all rounded-xl">
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Bottom avatars row */}
        <div className="flex justify-center gap-3 mt-10 flex-wrap">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => { setAuto(false); setCurrent(i) }}
              className={`w-10 h-10 rounded-full text-xs font-black text-white transition-all duration-300 ${i === current ? 'scale-125 shadow-lg' : 'opacity-40 hover:opacity-70'}`}
              style={{ background: `linear-gradient(135deg, ${t.color}, #7C3AED)` }}
            >
              {t.avatar}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

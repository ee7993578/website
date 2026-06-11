import React, { useEffect, useRef, Suspense } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiBriefcase } from 'react-icons/fi'
import Globe3D from '../3d/Globe3D'

const stats = [
  { value: '100+', label: 'Projects Delivered' },
  { value: '50+', label: 'Happy Clients' },
  { value: '5+', label: 'Technologies' },
  { value: '24/7', label: 'Support' },
]

const techIcons = ['⚛️', '☕', '🌐', '📱', '🔧', '🚀', '🛡️', '💾']

function ParticleCanvas() {
  const canvasRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const count = 80

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        color: Math.random() > 0.5 ? '#00E5FF' : '#7C3AED',
        alpha: Math.random() * 0.5 + 0.2,
      })
    }

    let animId
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()

        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = p.color
            ctx.globalAlpha = (1 - dist / 120) * 0.15
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
        ctx.globalAlpha = 1
      })
      animId = requestAnimationFrame(draw)
    }
    draw()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />
}

export default function Hero() {
  const handleScroll = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
      {/* Particle background */}
      <ParticleCanvas />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(0,229,255,0.08) 0%, transparent 60%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.08) 0%, transparent 60%)' }} />

      {/* 3D Globe - right side */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-[55%] lg:w-[50%] h-[70vh] md:h-screen pointer-events-none opacity-70 md:opacity-100">
        <Suspense fallback={null}>
          <Globe3D />
        </Suspense>
      </div>

      {/* Floating tech icons */}
      {techIcons.map((icon, i) => (
        <motion.div
          key={i}
          className="absolute text-xl hidden lg:block"
          style={{
            left: `${10 + (i % 4) * 8}%`,
            top: `${20 + Math.floor(i / 4) * 30}%`,
          }}
          animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        >
          <div className="glass-card p-3 text-2xl opacity-60 hover:opacity-100 transition-opacity">
            {icon}
          </div>
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24">
        <div className="max-w-2xl xl:max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-sm font-medium tracking-wide">Premium Digital Solutions</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-6"
          >
            Transforming{' '}
            <span className="gradient-text">Ideas</span>{' '}
            Into Powerful{' '}
            <span className="gradient-text">Digital Solutions</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-white/60 leading-relaxed mb-10 max-w-xl"
          >
            We Build Software, Mobile Applications, Websites, ERP Systems, AI Solutions & Stunning Digital Experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <button
              onClick={() => handleScroll('#contact')}
              className="group flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-base hover:scale-105 hover:shadow-xl hover:shadow-primary/25 transition-all duration-300"
            >
              Get Free Consultation
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScroll('#portfolio')}
              className="group flex items-center justify-center gap-2 px-8 py-4 rounded-xl glass-card text-white font-bold text-base hover:border-primary/40 hover:scale-105 transition-all duration-300 border border-white/10"
            >
              <FiBriefcase />
              View Portfolio
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="glass-card p-4 text-center group hover:border-primary/30 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">{stat.value}</div>
                <div className="text-white/50 text-xs sm:text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-primary to-transparent" />
        <span className="text-xs text-white/40 tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  )
}

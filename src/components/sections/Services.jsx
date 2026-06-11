import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { FiX, FiArrowRight } from 'react-icons/fi'
import {
  FiCode, FiDatabase, FiSmartphone, FiLayout,
  FiGlobe, FiShoppingCart, FiPenTool, FiImage,
  FiTag, FiLink, FiCloud, FiServer, FiLifeBuoy
} from 'react-icons/fi'
import { MdSchool } from 'react-icons/md'

const services = [
  {
    icon: FiCode, title: 'Custom Software Development', color: '#00E5FF',
    short: 'Tailored enterprise software built for your exact needs.',
    details: 'We architect and develop robust custom software solutions using Java Spring Boot, ASP.NET, and React. From complex business logic to beautiful interfaces, we handle the full stack.',
    features: ['Enterprise Architecture', 'Microservices', 'REST APIs', 'Scalable Design', 'Performance Optimization'],
  },
  {
    icon: FiDatabase, title: 'ERP Development', color: '#7C3AED',
    short: 'Complete enterprise resource planning systems.',
    details: 'Full-featured ERP platforms covering HR, Finance, Inventory, CRM, and more. Integrated, real-time, and built to scale with your organization.',
    features: ['HR Management', 'Financial Module', 'Inventory Control', 'Reporting Dashboard', 'Role-Based Access'],
  },
  {
    icon: MdSchool, title: 'School ERP Solutions', color: '#00FFA3',
    short: 'Complete school management for modern education.',
    details: 'Comprehensive school ERP covering admissions, attendance, fee management, examinations, library, transport, and parent communication portals.',
    features: ['Student Management', 'Fee Management', 'Attendance System', 'Exam & Results', 'Parent Portal'],
  },
  {
    icon: FiSmartphone, title: 'Mobile App Development', color: '#F59E0B',
    short: 'Cross-platform apps that delight users.',
    details: 'We build high-performance mobile applications for Android and iOS with modern UI/UX, offline capabilities, and seamless backend integration.',
    features: ['Android & iOS', 'Offline Support', 'Push Notifications', 'Biometric Auth', 'App Store Deployment'],
  },
  {
    icon: FiSmartphone, title: 'Android Applications', color: '#00E5FF',
    short: 'Native Android apps with Material Design.',
    details: 'Purpose-built Android applications using Kotlin/Java with native performance, full Google Play compliance, and modern Material You design language.',
    features: ['Native Kotlin/Java', 'Material Design', 'Google Play Ready', 'Firebase Integration', 'Google Maps API'],
  },
  {
    icon: FiLayout, title: 'iOS Applications', color: '#7C3AED',
    short: 'Premium iOS apps with Apple Human Interface Guidelines.',
    details: 'Elegant iOS applications following Apple design philosophy, optimized for all iPhone and iPad screen sizes, App Store ready.',
    features: ['Swift/SwiftUI', 'Apple HIG', 'App Store Ready', 'CoreData', 'Sign in with Apple'],
  },
  {
    icon: FiGlobe, title: 'Website Development', color: '#00FFA3',
    short: 'Fast, modern websites that convert visitors.',
    details: 'High-performance websites and web applications using React, Next.js, with SEO optimization, lightning-fast load times, and beautiful responsive design.',
    features: ['React / Next.js', 'SEO Optimized', 'Performance 95+', 'Mobile First', 'CMS Integration'],
  },
  {
    icon: FiShoppingCart, title: 'E-Commerce Solutions', color: '#F59E0B',
    short: 'Complete online stores ready to sell.',
    details: 'Full-featured e-commerce platforms with product management, payment gateways, inventory tracking, order management, and customer analytics.',
    features: ['Payment Gateway', 'Inventory Management', 'Order Tracking', 'Analytics Dashboard', 'Multi-vendor Support'],
  },
  {
    icon: FiPenTool, title: 'UI/UX Design', color: '#00E5FF',
    short: 'Designs that users love and businesses need.',
    details: 'User-centered design process from wireframes to pixel-perfect prototypes. We create interfaces that are intuitive, beautiful, and conversion-optimized.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design System', 'Usability Testing'],
  },
  {
    icon: FiImage, title: 'Graphic Design', color: '#7C3AED',
    short: 'Visual designs that tell your brand story.',
    details: 'From social media graphics to marketing materials, we create compelling visual content that aligns with your brand identity and engages your audience.',
    features: ['Social Media Posts', 'Banner Ads', 'Infographics', 'Illustrations', 'Print Design'],
  },
  {
    icon: FiTag, title: 'Branding', color: '#00FFA3',
    short: 'Build a brand identity that stands the test of time.',
    details: 'Strategic brand identity creation including logo design, brand guidelines, color palettes, typography systems, and complete brand kits.',
    features: ['Logo Design', 'Brand Guidelines', 'Color System', 'Typography', 'Brand Kit'],
  },
  {
    icon: FiLink, title: 'API Development', color: '#F59E0B',
    short: 'Robust REST APIs for seamless integration.',
    details: 'Secure, well-documented RESTful APIs and GraphQL services. We handle authentication, rate limiting, versioning, and comprehensive Swagger documentation.',
    features: ['REST & GraphQL', 'JWT Auth', 'Swagger Docs', 'Rate Limiting', 'Third-party Integration'],
  },
  {
    icon: FiCloud, title: 'Cloud Deployment', color: '#00E5FF',
    short: 'Deploy and scale on any cloud platform.',
    details: 'Hassle-free deployment on AWS, Azure, GCP, or Vercel. CI/CD pipelines, Docker containerization, monitoring, and auto-scaling configurations.',
    features: ['AWS / Azure / GCP', 'Docker & Kubernetes', 'CI/CD Pipeline', 'Auto Scaling', 'SSL & Security'],
  },
  {
    icon: FiServer, title: 'Database Design', color: '#7C3AED',
    short: 'Optimized databases for peak performance.',
    details: 'Professional database architecture for SQL Server, MySQL, and PostgreSQL. Query optimization, indexing strategies, backup planning, and data security.',
    features: ['Schema Design', 'Query Optimization', 'Indexing', 'Backup Strategy', 'Data Migration'],
  },
  {
    icon: FiLifeBuoy, title: 'Maintenance & Support', color: '#00FFA3',
    short: '24/7 support to keep your software flawless.',
    details: 'Ongoing maintenance, bug fixes, performance monitoring, and feature enhancements. We stay with you long after launch to ensure your software thrives.',
    features: ['Bug Fixes', 'Performance Monitoring', 'Security Updates', 'Feature Enhancements', 'Priority Support'],
  },
]

function ServiceModal({ service, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 20 }}
        className="relative glass-card max-w-lg w-full p-8 z-10 border border-white/10"
        onClick={(e) => e.stopPropagation()}
        style={{ borderColor: `${service.color}30` }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-white/40 hover:text-white rounded-lg hover:bg-white/10 transition-all">
          <FiX size={20} />
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: `${service.color}20`, border: `1px solid ${service.color}40` }}>
            <service.icon size={26} style={{ color: service.color }} />
          </div>
          <h3 className="text-xl font-bold text-white">{service.title}</h3>
        </div>

        <p className="text-white/60 leading-relaxed mb-6">{service.details}</p>

        <div className="mb-6">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Key Features</p>
          <div className="flex flex-wrap gap-2">
            {service.features.map((f) => (
              <span key={f} className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: `${service.color}15`, color: service.color, border: `1px solid ${service.color}25` }}>
                {f}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={() => { onClose(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
          className="w-full py-3 rounded-xl font-bold text-white transition-all hover:scale-105"
          style={{ background: `linear-gradient(135deg, ${service.color}, #7C3AED)` }}
        >
          Get Started
        </button>
      </motion.div>
    </motion.div>
  )
}

function ServiceCard({ service, index, onClick }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-50px' })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    e.currentTarget.style.transform = `perspective(1000px) rotateY(${x / 20}deg) rotateX(${-y / 20}deg) scale(1.03)`
  }

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)'
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 5) * 0.07 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="glass-card p-6 cursor-pointer group transition-all duration-300"
      style={{ transformStyle: 'preserve-3d', transition: 'transform 0.15s ease' }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
        style={{ background: `${service.color}15`, border: `1px solid ${service.color}25` }}
      >
        <service.icon size={22} style={{ color: service.color }} />
      </div>
      <h3 className="text-white font-bold text-sm mb-2">{service.title}</h3>
      <p className="text-white/45 text-xs leading-relaxed mb-4">{service.short}</p>
      <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: service.color }}>
        Learn More <FiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  )
}

export default function Services() {
  const [selected, setSelected] = useState(null)
  const ref = useRef()
  const inView = useInView(ref, { once: true })

  return (
    <section id="services" className="section-padding relative">
      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-accent text-sm font-medium">What We Offer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            End-to-end digital solutions built with precision, passion, and purpose.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} onClick={() => setSelected(s)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ServiceModal service={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}

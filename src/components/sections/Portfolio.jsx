import React, { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiX, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'School ERP System',
    category: 'ERP Solution',
    color: '#00E5FF',
    emoji: '🏫',
    tech: ['Java', 'Spring Boot', 'SQL Server', 'React'],
    features: ['Student Management', 'Fee Management', 'Attendance Tracking', 'Exam & Results', 'Parent Portal', 'Reports & Analytics'],
    desc: 'A comprehensive school management system with modules for admissions, attendance, fees, examinations, library, and transport management.',
  },
  {
    title: 'Restaurant Management App',
    category: 'Business Software',
    color: '#7C3AED',
    emoji: '🍽️',
    tech: ['React', 'Spring Boot', 'MySQL', 'REST API'],
    features: ['Table Management', 'Order Processing', 'Kitchen Display', 'Billing & Invoicing', 'Menu Management', 'Sales Reports'],
    desc: 'Full-stack restaurant management application with real-time order tracking, kitchen display system, and comprehensive reporting.',
  },
  {
    title: 'Real-Time Chat Application',
    category: 'Communication',
    color: '#00FFA3',
    emoji: '💬',
    tech: ['React', 'Spring Boot', 'WebSocket', 'MySQL'],
    features: ['Real-time Messaging', 'Group Chats', 'File Sharing', 'Online Status', 'Message History', 'Push Notifications'],
    desc: 'A scalable real-time chat application using WebSocket technology with support for group chats, file sharing, and notifications.',
  },
  {
    title: 'Banking CRUD Application',
    category: 'FinTech',
    color: '#F59E0B',
    emoji: '🏦',
    tech: ['Java', 'Spring Boot', 'SQL Server', 'REST API'],
    features: ['Account Management', 'Transactions', 'Transfer Funds', 'Statement Generation', 'User Authentication', 'Audit Logs'],
    desc: 'Secure banking CRUD application with account management, fund transfers, transaction history, and comprehensive audit logging.',
  },
  {
    title: 'POS Management Software',
    category: 'Retail',
    color: '#00E5FF',
    emoji: '🛒',
    tech: ['React', 'Spring Boot', 'SQL Server', 'JPA'],
    features: ['Point of Sale', 'Inventory Management', 'Customer Management', 'Discount & Offers', 'Daily Reports', 'Receipt Printing'],
    desc: 'Advanced POS system with inventory management, customer loyalty programs, and detailed sales analytics for retail businesses.',
  },
  {
    title: 'Quiz App for Government Exams',
    category: 'EdTech',
    color: '#7C3AED',
    emoji: '📝',
    tech: ['React', 'Spring Boot', 'MySQL', 'REST API'],
    features: ['Mock Tests', 'Subject-wise Practice', 'Performance Analytics', 'Leaderboard', 'Timer System', 'Explanations'],
    desc: 'Comprehensive quiz platform for government exam aspirants with mock tests, performance analytics, and leaderboard system.',
  },
  {
    title: 'MLM Management System',
    category: 'Network Marketing',
    color: '#00FFA3',
    emoji: '🌐',
    tech: ['Java', 'Spring Boot', 'SQL Server', 'React'],
    features: ['Multi-Level Tree', 'Commission Tracking', 'Downline Management', 'Payout Reports', 'Product Sales', 'Dashboard'],
    desc: 'Robust MLM platform with multi-level commission tracking, downline management, and automated payout calculations.',
  },
  {
    title: 'Video to PDF Converter',
    category: 'Utility Tool',
    color: '#F59E0B',
    emoji: '🎥',
    tech: ['Java', 'Spring Boot', 'FFmpeg', 'iText'],
    features: ['Frame Extraction', 'Batch Processing', 'Custom Intervals', 'PDF Generation', 'Quality Control', 'Bulk Download'],
    desc: 'Smart utility tool that extracts frames from videos at custom intervals and compiles them into well-formatted PDF documents.',
  },
  {
    title: 'NIOS Genius Books Hub',
    category: 'E-Commerce',
    color: '#00E5FF',
    emoji: '📚',
    tech: ['React', 'Spring Boot', 'MySQL', 'Payment Gateway'],
    features: ['Book Catalog', 'Search & Filter', 'Cart & Checkout', 'Order Tracking', 'Payment Integration', 'Digital Downloads'],
    desc: 'Specialized e-commerce platform for NIOS study materials with digital downloads, order tracking, and payment integration.',
  },
  {
    title: 'RFID Attendance System',
    category: 'IoT / Enterprise',
    color: '#7C3AED',
    emoji: '📡',
    tech: ['Java', 'Spring Boot', 'RFID Hardware', 'SQL Server'],
    features: ['RFID Card Scanning', 'Real-time Logging', 'Report Generation', 'Late Arrival Alerts', 'Department-wise View', 'Export to Excel'],
    desc: 'Hardware-integrated RFID attendance system with real-time logging, automated reports, and HR system integration.',
  },
  {
    title: 'Admission Management System',
    category: 'Education',
    color: '#00FFA3',
    emoji: '🎓',
    tech: ['React', 'Spring Boot', 'SQL Server', 'Email API'],
    features: ['Online Applications', 'Document Upload', 'Merit List', 'Interview Scheduling', 'Offer Letters', 'Fee Payment'],
    desc: 'End-to-end admission management portal with online applications, document verification, merit list generation, and offer letters.',
  },
  {
    title: 'Fee Defaulter Reporting',
    category: 'Finance',
    color: '#F59E0B',
    emoji: '💰',
    tech: ['Java', 'Spring Boot', 'SQL Server', 'PDF Reports'],
    features: ['Defaulter Identification', 'SMS Alerts', 'Email Notifications', 'Payment Reminders', 'Aging Reports', 'Dashboard'],
    desc: 'Intelligent fee management system with automated defaulter identification, multi-channel notifications, and detailed aging reports.',
  },
]

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9 }}
        transition={{ type: 'spring', damping: 20 }}
        className="relative glass-card max-w-2xl w-full p-8 z-10 max-h-[90vh] overflow-y-auto"
        style={{ borderColor: `${project.color}30` }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-white/40 hover:text-white rounded-lg hover:bg-white/10 transition-all">
          <FiX size={20} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{ background: `${project.color}15` }}>
            {project.emoji}
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: project.color }}>{project.category}</div>
            <h3 className="text-xl font-black text-white">{project.title}</h3>
          </div>
        </div>

        {/* Screenshot placeholder */}
        <div
          className="w-full h-48 rounded-xl mb-6 flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${project.color}10, rgba(124,58,237,0.1))`, border: `1px solid ${project.color}20` }}
        >
          <div className="text-center">
            <div className="text-5xl mb-2">{project.emoji}</div>
            <div className="text-white/30 text-sm">Project Screenshot</div>
          </div>
        </div>

        <p className="text-white/60 leading-relaxed mb-6">{project.desc}</p>

        {/* Tech used */}
        <div className="mb-6">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold text-white/70 bg-white/5 border border-white/10">{t}</span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Key Features</p>
          <div className="grid grid-cols-2 gap-2">
            {project.features.map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-white/60">
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
                {f}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({ project, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="glass-card overflow-hidden cursor-pointer group h-full flex flex-col"
      style={{ borderColor: `${project.color}15` }}
    >
      {/* Thumbnail */}
      <div
        className="h-44 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${project.color}10, rgba(124,58,237,0.1))` }}
      >
        <div className="text-6xl group-hover:scale-110 transition-transform duration-300">{project.emoji}</div>
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" style={{ background: `${project.color}10` }}>
          <span className="text-white text-sm font-semibold flex items-center gap-2">
            View Details <FiExternalLink size={14} />
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: project.color }}>{project.category}</div>
        <h3 className="text-white font-bold text-sm mb-2 flex-1">{project.title}</h3>
        <p className="text-white/40 text-xs mb-4 line-clamp-2">{project.desc}</p>
        <div className="flex flex-wrap gap-1">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/50">{t}</span>
          ))}
          {project.tech.length > 3 && <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/50">+{project.tech.length - 3}</span>}
        </div>
      </div>
    </motion.div>
  )
}

const PAGE_SIZE = 6

export default function Portfolio() {
  const [selected, setSelected] = useState(null)
  const [page, setPage] = useState(0)
  const ref = useRef()
  const inView = useInView(ref, { once: true })

  const totalPages = Math.ceil(projects.length / PAGE_SIZE)
  const visible = projects.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="text-secondary text-sm font-medium">Our Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            Portfolio <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            A showcase of solutions we've built for clients across industries.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8"
        >
          {visible.map((p) => (
            <ProjectCard key={p.title} project={p} onClick={() => setSelected(p)} />
          ))}
        </motion.div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="p-3 glass-card disabled:opacity-30 hover:border-primary/40 transition-all rounded-xl"
          >
            <FiChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === page ? 'bg-primary w-6' : 'bg-white/20'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="p-3 glass-card disabled:opacity-30 hover:border-primary/40 transition-all rounded-xl"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}

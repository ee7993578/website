import React, { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiSend, FiCheck, FiPhone, FiMail, FiMapPin, FiX } from 'react-icons/fi'

const services = [
  'Custom Software Development', 'ERP Development', 'School ERP',
  'Mobile App Development', 'Website Development', 'E-Commerce Solution',
  'UI/UX Design', 'Graphic Design / Branding', 'API Development',
  'Cloud Deployment', 'Database Design', 'Maintenance & Support', 'Other',
]

const budgets = [
  'Under ₹25,000', '₹25,000 - ₹50,000', '₹50,000 - ₹1,00,000',
  '₹1,00,000 - ₹2,50,000', '₹2,50,000 - ₹5,00,000', 'Above ₹5,00,000',
]

function SuccessModal({ onClose }) {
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
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8 }}
        transition={{ type: 'spring', damping: 20 }}
        className="relative glass-card max-w-md w-full p-10 z-10 text-center"
        style={{ borderColor: 'rgba(0,255,163,0.3)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-white/40 hover:text-white rounded-lg hover:bg-white/10 transition-all">
          <FiX size={18} />
        </button>
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'rgba(0,255,163,0.15)' }}>
          <FiCheck size={36} className="text-accent" />
        </div>
        <h3 className="text-2xl font-black text-white mb-3">Message Sent!</h3>
        <p className="text-white/60 leading-relaxed mb-6">
          Thank you for reaching out! We've received your inquiry and will contact you within 24 hours.
        </p>
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-accent/80 to-primary font-bold text-white"
        >
          Awesome, Thanks!
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function Contact() {
  const ref = useRef()
  const formRef = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', service: '', budget: '', message: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      // EmailJS integration
      // Replace with your actual EmailJS credentials
      await emailjs.send(
        'YOUR_SERVICE_ID',        // Replace with your EmailJS Service ID
        'YOUR_TEMPLATE_ID',       // Replace with your EmailJS Template ID
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          company: form.company,
          service: form.service,
          budget: form.budget,
          message: form.message,
          to_email: 'mustakimraza38@gmail.com',
          subject: 'New Lead From Brythiq Solution Website',
        },
        'YOUR_PUBLIC_KEY'         // Replace with your EmailJS Public Key
      )
      setSuccess(true)
      setForm({ name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      alert('Something went wrong. Please try again or contact us directly.')
    }
    setLoading(false)
  }

  const inputClass = "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-all text-sm"

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,229,255,0.05) 0%, transparent 60%)' }} />

      <div className="max-w-screen-2xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-sm font-medium">Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Fill out the form and our team will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-5">
                <a href="tel:+917830402482" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <FiPhone size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs uppercase tracking-widest mb-0.5">Phone</div>
                    <div className="text-white font-semibold text-sm">+91 7830402482</div>
                  </div>
                </a>
                <a href="mailto:mustakimraza38@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                    <FiMail size={18} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs uppercase tracking-widest mb-0.5">Email</div>
                    <div className="text-white font-semibold text-sm">mustakimraza38@gmail.com</div>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-accent/10">
                    <FiMapPin size={18} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs uppercase tracking-widest mb-0.5">Company</div>
                    <div className="text-white font-semibold text-sm">Brythiq Solution Private Limited</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Response time */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-accent animate-pulse" />
                <span className="text-accent font-semibold text-sm">We're Online</span>
              </div>
              <p className="text-white/50 text-sm">Average response time: <span className="text-white font-semibold">2-4 hours</span></p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-white/40 text-xs mb-3">Or reach us directly on WhatsApp</p>
                <a
                  href="https://wa.me/917830402482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-white hover:scale-105 transition-all duration-300"
                  style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
                >
                  <span>💬</span> Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">Full Name *</label>
                  <input required name="name" value={form.name} onChange={handleChange} placeholder="Rajesh Kumar" className={inputClass} />
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">Email Address *</label>
                  <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="rajesh@company.com" className={inputClass} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">Phone Number</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className={inputClass} />
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">Company Name</label>
                  <input name="company" value={form.company} onChange={handleChange} placeholder="Your Company" className={inputClass} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">Service Required *</label>
                  <select required name="service" value={form.service} onChange={handleChange} className={inputClass + ' cursor-pointer'}>
                    <option value="" className="bg-[#050816]">Select Service</option>
                    {services.map((s) => <option key={s} value={s} className="bg-[#050816]">{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">Budget Range</label>
                  <select name="budget" value={form.budget} onChange={handleChange} className={inputClass + ' cursor-pointer'}>
                    <option value="" className="bg-[#050816]">Select Budget</option>
                    {budgets.map((b) => <option key={b} value={b} className="bg-[#050816]">{b}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">Project Details *</label>
                <textarea required name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Describe your project requirements, timeline, and any specific features you need..." className={inputClass + ' resize-none'} />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl font-bold text-white text-base flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #00E5FF, #7C3AED)' }}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend size={18} />
                    Send Message — Get Free Consultation
                  </>
                )}
              </button>
              <p className="text-center text-white/30 text-xs">
                📧 New Lead From Brythiq Solution Website · Subject line auto-set
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {success && <SuccessModal onClose={() => setSuccess(false)} />}
      </AnimatePresence>
    </section>
  )
}

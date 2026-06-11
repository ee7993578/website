import React from 'react'
import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail, FiPhone, FiMapPin, FiArrowRight } from 'react-icons/fi'
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa'

const footerServices = [
  'Custom Software Development', 'ERP Development', 'School ERP',
  'Mobile App Development', 'Website Development', 'E-Commerce Solutions',
  'UI/UX Design', 'API Development', 'Cloud Deployment',
]

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Process', href: '#process' },
  { name: 'Contact', href: '#contact' },
]

const techStack = ['React JS', 'Java', 'Spring Boot', 'SQL Server', 'MySQL', 'ASP.NET', 'Hibernate', 'REST API']

const socials = [
  { icon: FaInstagram, href: 'https://instagram.com', color: '#E1306C' },
  { icon: FaFacebook, href: 'https://facebook.com', color: '#1877F2' },
  { icon: FiLinkedin, href: 'https://linkedin.com', color: '#0077B5' },
  { icon: FiGithub, href: 'https://github.com/mohd-mustaqeem', color: '#ffffff' },
  { icon: FaWhatsapp, href: 'https://wa.me/917830402482', color: '#25D366' },
  { icon: FiMail, href: 'mailto:mustakimraza38@gmail.com', color: '#00E5FF' },
]

export default function Footer() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, #050816, #030510)' }} />

      <div className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-black text-xl">B</span>
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-tight">Brythiq Solution</div>
                <div className="text-primary text-xs font-medium tracking-widest">PRIVATE LIMITED</div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              Transforming ideas into powerful digital solutions. Premium software development for businesses that demand excellence.
            </p>
            {/* Social icons */}
            <div className="flex flex-wrap gap-2">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center hover:scale-110 transition-all duration-300"
                  style={{ borderColor: `${s.color}25` }}
                >
                  <s.icon size={14} style={{ color: s.color }} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Services</h4>
            <ul className="space-y-2.5">
              {footerServices.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="text-white/40 text-sm hover:text-primary transition-colors flex items-center gap-1.5 group"
                  >
                    <FiArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + Tech */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-2.5 mb-8">
              {quickLinks.map((l) => (
                <li key={l.name}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-white/40 text-sm hover:text-primary transition-colors flex items-center gap-1.5 group"
                  >
                    <FiArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {l.name}
                  </button>
                </li>
              ))}
            </ul>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Technologies</h4>
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((t) => (
                <span key={t} className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-white/40">{t}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Contact</h4>
            <div className="space-y-4">
              <a href="tel:+917830402482" className="flex items-start gap-3 group">
                <FiPhone size={14} className="text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-white/50 text-sm group-hover:text-white/80 transition-colors">+91 7830402482</span>
              </a>
              <a href="mailto:mustakimraza38@gmail.com" className="flex items-start gap-3 group">
                <FiMail size={14} className="text-secondary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-white/50 text-sm group-hover:text-white/80 transition-colors break-all">mustakimraza38@gmail.com</span>
              </a>
              <div className="flex items-start gap-3">
                <FiMapPin size={14} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="text-white/50 text-sm">Brythiq Solution Private Limited</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => scrollTo('#contact')}
                className="w-full py-3 rounded-xl font-bold text-white text-sm bg-gradient-to-r from-primary to-secondary hover:opacity-90 hover:scale-105 transition-all duration-300"
              >
                Get Free Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-sm text-center">
            © 2026 Brythiq Solution Private Limited. All Rights Reserved.
          </p>
          <p className="text-white/20 text-xs text-center">
            Built with ❤️ using React · Spring Boot · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

import React from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping" />
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 animate-ping" style={{ animationDelay: '0.5s' }} />

      <motion.a
        href="https://wa.me/917830402482"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg shadow-green-500/30"
        style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
        title="Chat on WhatsApp"
      >
        <FaWhatsapp size={28} className="text-white" />
      </motion.a>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface BirthdayRevealProps {
  onOpenSurprise: () => void
}

export default function BirthdayReveal({ onOpenSurprise }: BirthdayRevealProps) {
  const [showSparkles, setShowSparkles] = useState(false)
  const [showMessage, setShowMessage] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setShowSparkles(true), 500)
    const timer2 = setTimeout(() => setShowMessage(true), 1500)
    const timer3 = setTimeout(() => setShowButton(true), 2500)
    
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  const Sparkle = ({ delay }: { delay: number }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
      transition={{ 
        duration: 2, 
        delay, 
        repeat: Infinity 
      }}
      className="absolute text-2xl"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
    >
      ✨
    </motion.div>
  )

  return (
    <div className="relative text-center">
      {/* Sparkles background */}
      {showSparkles && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <Sparkle key={i} delay={i * 0.1} />
          ))}
        </div>
      )}

      {/* Birthday message */}
      {showMessage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            duration: 1.5,
            type: "spring",
            stiffness: 100
          }}
          className="relative z-10"
        >
          <div className="bg-gradient-to-r from-pink-200 via-purple-200 to-lavender-200 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
            <h1 
              className="text-4xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-700 mb-4"
              style={{ fontFamily: 'Dancing Script, cursive' }}
            >
              Happy Birthday, Baccha! 🎂💐
            </h1>
            <p className="text-lg md:text-xl text-gray-700">
              Today is all about you, my love!
            </p>
          </div>
        </motion.div>
      )}

      {/* Surprise button */}
      {showButton && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenSurprise}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg md:text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Click to open your heart surprise 💌</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ x: '-100%' }}
              whileHover={{ x: '0%' }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      )}
    </div>
  )
}
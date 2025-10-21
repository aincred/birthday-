'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CountdownTimer from '@/components/CountdownTimer'
import BirthdayReveal from '@/components/BirthdayReveal'
import PoetryDiary from '@/components/PoetryDiary'
import FloatingParticles from '@/components/FloatingParticles'
import BackgroundMusic from '@/components/BackgroundMusic'

export default function Home() {
  const [currentView, setCurrentView] = useState<'countdown' | 'reveal' | 'poetry'>('countdown')
  const [isBirthday, setIsBirthday] = useState(false)

  useEffect(() => {
    const checkBirthday = () => {
      const now = new Date()
      const oct31 = new Date(now.getFullYear(), 9, 31) // Month is 0-indexed
      if (now.getMonth() === 9 && now.getDate() === 31) {
        setIsBirthday(true)
      }
    }
    
    checkBirthday()
    const interval = setInterval(checkBirthday, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleCountdownComplete = () => {
    setCurrentView('reveal')
    setIsBirthday(true)
  }

  const handleOpenSurprise = () => {
    setCurrentView('poetry')
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-pink-100 via-purple-50 to-lavender-100" />
      
      {/* Floating particles */}
      <FloatingParticles />
      
      {/* Background music */}
      <BackgroundMusic />
      
      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {currentView === 'countdown' && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-4xl"
            >
              <CountdownTimer 
                targetDate={new Date(new Date().getFullYear(), 9, 31)} // October 31st
                onComplete={handleCountdownComplete}
                isBirthday={isBirthday}
              />
            </motion.div>
          )}

          {currentView === 'reveal' && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 1 }}
              className="w-full max-w-4xl"
            >
              <BirthdayReveal onOpenSurprise={handleOpenSurprise} />
            </motion.div>
          )}

          {currentView === 'poetry' && (
            <motion.div
              key="poetry"
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2 }}
              className="w-full max-w-6xl"
            >
              <PoetryDiary />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Particle {
  id: number
  x: number
  y: number
  type: 'heart' | 'petal' | 'sparkle'
  delay: number
  duration: number
}

export default function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = []
      
      for (let i = 0; i < 30; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          type: ['heart', 'petal', 'sparkle'][Math.floor(Math.random() * 3)] as 'heart' | 'petal' | 'sparkle',
          delay: Math.random() * 5,
          duration: 10 + Math.random() * 20
        })
      }
      
      setParticles(newParticles)
    }

    generateParticles()
  }, [])

  const ParticleComponent = ({ particle }: { particle: Particle }) => {
    const getEmoji = () => {
      switch (particle.type) {
        case 'heart': return '❤️'
        case 'petal': return '🌸'
        case 'sparkle': return '✨'
        default: return '💖'
      }
    }

    return (
      <motion.div
        initial={{ 
          opacity: 0,
          y: '100vh',
          x: `${particle.x}vw`,
          rotate: 0
        }}
        animate={{ 
          opacity: [0, 1, 1, 0],
          y: ['-10vh', '100vh'],
          x: [`${particle.x}vw`, `${particle.x + (Math.random() - 0.5) * 20}vw`],
          rotate: [0, 360],
          scale: [0, 1, 1, 0]
        }}
        transition={{ 
          duration: particle.duration,
          delay: particle.delay,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute text-2xl md:text-3xl pointer-events-none z-0"
        style={{
          left: `${particle.x}%`,
          top: `${particle.y}%`,
        }}
      >
        {getEmoji()}
      </motion.div>
    )
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <ParticleComponent key={particle.id} particle={particle} />
      ))}
    </div>
  )
}
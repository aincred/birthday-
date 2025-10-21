'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Music, Music2, Volume2, VolumeX } from 'lucide-react'

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Create a simple audio context for background music
    // In a real implementation, you would have an actual audio file
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.3
      audio.loop = true
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (audio) {
      if (isPlaying) {
        audio.pause()
      } else {
        // Note: In production, you'd need an actual audio file
        // audio.play().catch(e => console.log('Audio play failed:', e))
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (audio) {
      audio.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <>
      {/* Hidden audio element */}
      <audio ref={audioRef} preload="auto">
        {/* In production, add actual audio source */}
        {/* <source src="/birthday-music.mp3" type="audio/mpeg" /> */}
      </audio>

      {/* Music control button */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <div className="bg-white/80 backdrop-blur-sm rounded-full p-3 shadow-lg">
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlay}
              className="p-2 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-md hover:shadow-lg transition-shadow"
            >
              {isPlaying ? (
                <Music2 className="w-4 h-4" />
              ) : (
                <Music className="w-4 h-4" />
              )}
            </motion.button>

            {isPlaying && (
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleMute}
                className="p-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 text-white shadow-md hover:shadow-lg transition-shadow"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </motion.button>
            )}
          </div>
        </div>

        {/* Music note animation when playing */}
        {isPlaying && !isMuted && (
          <div className="absolute -top-2 -right-2">
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                opacity: [1, 0.5, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity
              }}
              className="text-pink-500"
            >
              🎵
            </motion.div>
          </div>
        )}
      </motion.div>

      {/* Initial music prompt */}
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-6 z-40"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs">
            <p className="text-sm text-gray-700 flex items-center gap-2">
              <Music className="w-4 h-4 text-purple-500" />
              Click the music button for ambiance 🎶
            </p>
          </div>
        </motion.div>
      )}
    </>
  )
}
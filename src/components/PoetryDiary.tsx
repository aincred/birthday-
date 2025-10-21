'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart, RotateCcw } from 'lucide-react'

interface PoetryCard {
  id: number
  image: string
  poem: string
  author: string
}

const poetryCards: PoetryCard[] = [
  {
    id: 1,
    image: "https://z-cdn-media.chatglm.cn/files/638a2480-4080-47f6-b9e5-46d43cf0b0cd_WhatsApp%20Image%202025-10-21%20at%2012.42.03%20PM%20%282%29.jpeg?auth_key=1792572565-2afbb4bc34db4207a36f9f7c9f9ae2f3-0-0d65d938a1581bbf69f8d11550c6176f",
    poem: "Every sunrise feels softer when I think of your smile. You paint my world with colors I never knew existed, making each moment a masterpiece of love and light.",
    author: "Your Forever Love"
  },
  {
    id: 2,
    image: "https://z-cdn-media.chatglm.cn/files/a64f7a26-d425-4ee8-a475-a10701903f2e_WhatsApp%20Image%202025-10-21%20at%2012.42.05%20PM%20%281%29.jpeg?auth_key=1792572565-5b5737cf562d44e595c24be69009d4a9-0-39a1cf336fbcbe09a777550a6ff764c9",
    poem: "You're the poem my heart never stops writing. Each beat of my heart writes another line of our beautiful story, a tale of endless love and devotion.",
    author: "Your Poetic Heart"
  },
  {
    id: 3,
    image: "https://z-cdn-media.chatglm.cn/files/f46a29a9-fd76-49be-aba4-ce070c7b1370_WhatsApp%20Image%202025-10-21%20at%2012.42.05%20PM.jpeg?auth_key=1792572565-c106d5be272c45f7881bed4755f3dc67-0-52513bc06fb0600bd99708850a805fe1",
    poem: "Your laughter paints color into my world. Like fireworks lighting up the night sky, your joy illuminates my life and makes everything brighter.",
    author: "Your Devoted One"
  },
  {
    id: 4,
    image: "https://z-cdn-media.chatglm.cn/files/fc618f46-eb34-4ef5-b85d-144157e1e9f1_WhatsApp%20Image%202025-10-21%20at%2012.42.04%20PM%20%282%29.jpeg?auth_key=1792572565-4606f9555a45405a9801573e2419f16a-0-4d44ee9f08ee7569fe4260282c82a5cb",
    poem: "In your eyes, I found the peace I'd been searching for. You are my sanctuary, my calm in the storm, my forever home.",
    author: "Your Loving Soul"
  },
  {
    id: 5,
    image: "https://z-cdn-media.chatglm.cn/files/e2e86bc3-6185-4220-8d72-1e498c67ae30_WhatsApp%20Image%202025-10-21%20at%2012.42.03%20PM%20%281%29.jpeg?auth_key=1792572565-1b7c031683aa403ea01c54a007a54ba4-0-ab8ca50e4ddb0c7f103e481b9701a52a",
    poem: "You're not just my love, you're my forever favorite person. Every day with you is a gift, every moment a treasure, every memory a blessing.",
    author: "Your Eternal Love"
  }
]

export default function PoetryDiary() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % poetryCards.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [isPlaying])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + poetryCards.length) % poetryCards.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % poetryCards.length)
  }

  const replay = () => {
    setCurrentIndex(0)
    setIsPlaying(true)
  }

  const DiaryCard = ({ card, isActive }: { card: PoetryCard; isActive: boolean }) => (
    <motion.div
      initial={{ rotateY: -90, opacity: 0 }}
      animate={{ 
        rotateY: isActive ? 0 : 90, 
        opacity: isActive ? 1 : 0,
        scale: isActive ? 1 : 0.8
      }}
      transition={{ duration: 0.8, type: "spring" }}
      className="relative w-full h-full"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Diary page design */}
      <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg shadow-2xl border-4 border-amber-200 overflow-hidden">
        {/* Spiral binding effect */}
        <div className="absolute left-4 top-0 bottom-0 w-2 bg-gradient-to-r from-amber-300 to-amber-400 rounded-full" />
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-r from-amber-200 to-transparent" />
        
        {/* Page lines */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="w-full h-px bg-amber-400"
              style={{ top: `${(i + 1) * 5}%` }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
          {/* Photo section */}
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: isActive ? 1 : 0.8 }}
            transition={{ delay: 0.3 }}
            className="w-full md:w-1/2"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300" />
              <img 
                src={card.image} 
                alt={`Memory ${card.id}`}
                className="relative w-full h-64 md:h-80 object-cover rounded-lg shadow-xl"
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-2">
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              </div>
            </div>
          </motion.div>

          {/* Poetry section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : 20 }}
            transition={{ delay: 0.5 }}
            className="w-full md:w-1/2 text-center md:text-left"
          >
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-6 border border-amber-200">
              <p 
                className="text-lg md:text-xl text-gray-800 leading-relaxed mb-4 italic"
                style={{ fontFamily: 'Dancing Script, cursive' }}
              >
                {card.poem}
              </p>
              <p className="text-sm text-amber-700 font-medium">
                — {card.author}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Page number */}
        <div className="absolute bottom-4 right-4 text-amber-600 font-bold">
          {card.id}
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-12"
        style={{ fontFamily: 'Dancing Script, cursive' }}
      >
        Our Love Story 🌹
      </motion.h2>

      {/* Diary container */}
      <div className="relative h-96 md:h-[500px] mb-8">
        <AnimatePresence mode="wait">
          <DiaryCard 
            key={currentIndex} 
            card={poetryCards[currentIndex]} 
            isActive={true}
          />
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToPrevious}
          className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
          <ChevronLeft className="w-6 h-6 text-purple-600" />
        </motion.button>

        {/* Progress indicators */}
        <div className="flex gap-2">
          {poetryCards.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex 
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 w-8' 
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToNext}
          className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
          <ChevronRight className="w-6 h-6 text-purple-600" />
        </motion.button>
      </div>

      {/* Final message and replay */}
      {currentIndex === poetryCards.length - 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-8 mb-6">
            <h3 
              className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-700 mb-4"
              style={{ fontFamily: 'Dancing Script, cursive' }}
            >
              I love you endlessly, Baccha ❤️
            </h3>
            <p className="text-lg text-gray-700">
              Happy Birthday once again, my love!
            </p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={replay}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-4 h-4" />
            Replay Our Story
          </motion.button>
        </motion.div>
      )}
    </div>
  )
}
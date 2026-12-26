'use client'

import { useEffect, useState } from 'react'

const HERO_IMAGES = [
  '/images/hero-section1.png',
  '/images/hero-section2.jpg',
  '/images/hero-section3.jpg',
]

const ROTATION_INTERVAL = 5000 // 5 seconds

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length)
    }, ROTATION_INTERVAL)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 md:inset-y-0 md:left-[42%] md:right-0">
      {HERO_IMAGES.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#5ccbf8] to-transparent md:to-60%" />
        </div>
      ))}
    </div>
  )
}

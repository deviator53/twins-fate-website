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
    <div className="hero-carousel">
      {HERO_IMAGES.map((image, index) => (
        <div
          key={image}
          className={`hero-photo ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}
    </div>
  )
}

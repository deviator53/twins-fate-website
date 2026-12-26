'use client'

import { useEffect } from 'react'

export function ScrollHeader() {
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('.site-header')
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('bg-white/85', 'backdrop-blur-md', 'py-4', 'shadow-lg')
          header.classList.remove('py-10')
        } else {
          header.classList.remove('bg-white/85', 'backdrop-blur-md', 'py-4', 'shadow-lg')
          header.classList.add('py-10')
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return null
}

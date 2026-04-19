import React, { useEffect } from 'react'
import gsap from 'gsap'
import ScrollToPlugin from 'gsap/ScrollToPlugin'
import HeroSection from './components/HeroSection'
import ParallaxSection from './components/ParallaxSection'
import RevealSection from './components/RevealSection'
import HorizontalScrollSection from './components/HorizontalScrollSection'
import InteractiveCardsSection from './components/InteractiveCardsSection'
import TimelineSection from './components/TimelineSection'
import BonusSection from './components/BonusSection'
import CTAFooterSection from './components/CTAFooterSection'

gsap.registerPlugin(ScrollToPlugin)

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth'

    // Log when page loads
    console.log('🚀 Immersive Homepage Loaded')
  }, [])

  return (
    <div className="app">
      <HeroSection />
      <ParallaxSection />
      <RevealSection />
      <HorizontalScrollSection />
      <InteractiveCardsSection />
      <TimelineSection />
      <BonusSection />
      <CTAFooterSection />
    </div>
  )
}

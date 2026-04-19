import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import '../styles/hero.css'

export default function HeroSection() {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // Animate background gradient
      gsap.to(containerRef.current, {
        backgroundPosition: '200% 0',
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'none',
      })

      // Sequential animations
      tl.from(titleRef.current, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'cubic-bezier(0.23, 1, 0.320, 1)',
      })
        .from(
          subtitleRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'cubic-bezier(0.23, 1, 0.320, 1)',
          },
          '-=0.5'
        )
        .from(
          ctaRef.current,
          {
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            ease: 'back.out(1.7)',
          },
          '-=0.4'
        )

      // Scroll indicator animation
      gsap.to(scrollIndicatorRef.current, {
        y: 12,
        opacity: 0.3,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="hero-container">
      <div className="hero-gradient" />
      
      {/* Navigation */}
      <nav className="hero-nav">
        <motion.div 
          className="nav-brand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span>Ziguratts</span>
        </motion.div>
        <motion.ul 
          className="nav-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <li><a href="#home">Home</a></li>
          <li><a href="#artwork">Artwork</a></li>
          <li><a href="#painting">Painting</a></li>
          <li><a href="#style">Style</a></li>
          <li><a href="#more">More Artworks</a></li>
        </motion.ul>
      </nav>
      
      <div className="hero-content">
        <motion.h1
          ref={titleRef}
          className="hero-title text-glow"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Your Destination for
          <br />
          <span className="text-accent">Exclusive Artwork & Original Paintings</span>
        </motion.h1>

        <motion.p
          ref={subtitleRef}
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Original paintings, sculptures, and digital artworks by India's finest artists. Discover authentic masterpieces for your home or collection.
        </motion.p>

        <motion.button
          ref={ctaRef}
          className="btn-glowing"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          Explore Gallery
        </motion.button>
      </div>

      <div className="scroll-indicator" ref={scrollIndicatorRef}>
        <div className="indicator-dot" />
        <span>Scroll to explore</span>
      </div>

      {/* Animated floating elements */}
      <div className="floating-elements">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-shape"
            style={{
              width: `${50 + i * 30}px`,
              height: `${50 + i * 30}px`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </section>
  )
}

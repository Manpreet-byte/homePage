import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import '../styles/reveal.css'

gsap.registerPlugin(ScrollTrigger)

const RevealItem = ({ children, delay = 0, direction = 'left' }) => {
  const itemRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(itemRef.current, {
        scrollTrigger: {
          trigger: itemRef.current,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 0.5,
          markers: false,
        },
        opacity: 0,
        x: direction === 'left' ? -100 : 100,
        scale: 0.8,
      })
    }, itemRef)

    return () => ctx.revert()
  }, [direction])

  return (
    <div ref={itemRef} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function RevealSection() {
  return (
    <section className="reveal-container">
      <div className="container">
        <div className="reveal-grid">
          {/* Left Column - Text */}
          <div className="reveal-col reveal-col-left">
            <RevealItem direction="left" delay={0}>
              <h2 className="reveal-heading">Today's Featured Artworks</h2>
            </RevealItem>

            <RevealItem direction="left" delay={100}>
              <p className="reveal-text">
                Elevate Your Home or Office with Stunning & Beautiful Paintings.
                Check out featured artworks created by talented artists.
              </p>
            </RevealItem>

            <RevealItem direction="left" delay={200}>
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon">✨</div>
                  <div>
                    <h4>Beloved</h4>
                    <p>Contemporary masterpiece</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🦋</div>
                  <div>
                    <h4>Butterfly's Gift</h4>
                    <p>Nature inspired art</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🐎</div>
                  <div>
                    <h4>Rider of Dreams</h4>
                    <p>Dynamic composition</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🧘</div>
                  <div>
                    <h4>Tranquil Awakening</h4>
                    <p>Spiritual digital art</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">💭</div>
                  <div>
                    <h4>Dreamscape Reflections</h4>
                    <p>Abstract vision</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">👥</div>
                  <div>
                    <h4>Middle Class 10</h4>
                    <p>Figurative drawing</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🎉</div>
                  <div>
                    <h4>Festival Of Colours</h4>
                    <p>Vibrant celebration</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">👨‍🌾</div>
                  <div>
                    <h4>Shepherd</h4>
                    <p>Fine art photography</p>
                  </div>
                </div>
              </div>
            </RevealItem>
          </div>

          {/* Right Column - Images/Cards */}
          <div className="reveal-col reveal-col-right">
            <RevealItem direction="right" delay={0}>
              <motion.div
                className="reveal-image reveal-image-1"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img src="https://zigguratss.com/assets/upload/art/zigguratss_fe8d4b0a9c9e2f7510bd8a2fff11e74b.jpg" alt="Harmony In Silence" />
                <div className="image-content">
                  <h3>Harmony In Silence</h3>
                  <p>Anupam Pal</p>
                </div>
              </motion.div>
            </RevealItem>

            <RevealItem direction="right" delay={150}>
              <motion.div
                className="reveal-image reveal-image-2"
                whileHover={{ scale: 1.05, rotate: -2 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img src="https://zigguratss.com/assets/upload/art/zigguratss_4f2b17e31b7ce445781c8d08c7d4290b.jpg" alt="Vermillion Dreams 2" />
                <div className="image-content">
                  <h3>Vermillion Dreams 2</h3>
                  <p>Uttam Bhattacharya</p>
                </div>
              </motion.div>
            </RevealItem>

            <RevealItem direction="right" delay={300}>
              <motion.div
                className="reveal-image reveal-image-3"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img src="https://zigguratss.com/assets/upload/art/zigguratss_4dd3aad03c9508190bcd1057f67cd8e8.jpg" alt="Vermillion Dreams 1" />
                <div className="image-content">
                  <h3>Vermillion Dreams 1</h3>
                  <p>Uttam Bhattacharya</p>
                </div>
              </motion.div>
            </RevealItem>
          </div>
        </div>
      </div>
    </section>
  )
}

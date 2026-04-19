import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import '../styles/interactive-cards.css'

gsap.registerPlugin(ScrollTrigger)

const cards = [
  {
    id: 1,
    title: 'Fine Art Paintings',
    description: 'Premium artwork for collectors seeking excellence',
    image: 'https://zigguratss.com/assets/upload/art-361.jpg',
    features: ['High quality', 'Artist signed', 'Certified'],
  },
  {
    id: 2,
    title: 'Figurative Paintings',
    description: 'Human and expressive figure artwork',
    image: 'https://zigguratss.com/assets/upload/art-340.jpg',
    features: ['Portrait art', 'Emotional depth', 'Diverse subjects'],
  },
  {
    id: 3,
    title: 'Religious Paintings',
    description: 'Spiritual and devotional masterpieces',
    image: 'https://zigguratss.com/assets/upload/art-1159.jpg',
    features: ['Traditional', 'Cultural', 'Sacred themes'],
  },
  {
    id: 4,
    title: 'Contemporary Art',
    description: 'Modern interpretations and cutting-edge styles',
    image: 'https://zigguratss.com/assets/upload/art-1192.jpg',
    features: ['Innovative', 'Bold vision', 'Current trends'],
  },
  {
    id: 5,
    title: 'Abstract Art',
    description: 'Non-representational creative expressions',
    image: 'https://zigguratss.com/assets/upload/art-523.jpg',
    features: ['Minimalist', 'Expressive', 'Geometric'],
  },
  {
    id: 6,
    title: 'Canvas Wall Art',
    description: 'Ready-to-hang beautiful artwork for any space',
    image: 'https://zigguratss.com/assets/upload/art-381.jpg',
    features: ['Perfect sizing', 'Premium canvas', 'Instant decor'],
  },
]

export default function InteractiveCardsSection() {
  const containerRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.interactive-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 50%',
          end: 'bottom 50%',
          scrub: 0.5,
          markers: false,
        },
        y: 0,
        opacity: 1,
        stagger: 0.1,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="interactive-cards-container">
      <div className="container">
        <motion.div
          className="cards-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Our Artwork Collections</h2>
          <p>Curated collections designed to suit homes, offices, hotels, and galleries</p>
        </motion.div>

        <div className="cards-grid">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className="interactive-card"
              ref={(el) => (cardsRef.current[index] = el)}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -15 }}
            >
              <div className="card-number">{String(index + 1).padStart(2, '0')}</div>

              <motion.div
                className="card-background"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              <div className="card-content">
                <div className="collection-image-wrap">
                  <img src={card.image} alt={card.title} className="collection-image" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>

                <motion.div
                  className="card-features"
                  initial={{ opacity: 0, height: 0 }}
                  whileHover={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  {card.features.map((feature) => (
                    <div key={feature} className="feature-badge">
                      {feature}
                    </div>
                  ))}
                </motion.div>
              </div>

              <motion.div
                className="card-accent-line"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

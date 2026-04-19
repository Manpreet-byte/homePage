import React from 'react'
import { motion } from 'framer-motion'
import '../styles/horizontal-scroll.css'

const features = [
  {
    id: 1,
    title: 'Aboriginal',
    description: 'Ancient artistic traditions and indigenous expressions',
    icon: '🎨',
    image: 'https://zigguratss.com/assets/upload/art-891.jpg',
    gradient: 'from-accent to-accent-blue',
  },
  {
    id: 2,
    title: 'Abstract',
    description: 'Modern abstraction pushing creative boundaries',
    icon: '✨',
    image: 'https://zigguratss.com/assets/upload/art-987.jpg',
    gradient: 'from-accent-purple to-accent',
  },
  {
    id: 3,
    title: 'Figurative',
    description: 'Human and animal figures in artistic form',
    icon: '👥',
    image: 'https://zigguratss.com/assets/upload/art-342.jpg',
    gradient: 'from-accent-blue to-accent-purple',
  },
  {
    id: 4,
    title: 'Fine Art',
    description: 'Premium artistic creations and masterpieces',
    icon: '💎',
    image: 'https://zigguratss.com/assets/upload/art-381.jpg',
    gradient: 'from-accent to-accent-blue',
  },
  {
    id: 5,
    title: 'Religious',
    description: 'Spiritual and devotional artwork',
    icon: '🕉️',
    image: 'https://zigguratss.com/assets/upload/art-1159.jpg',
    gradient: 'from-accent-purple to-accent',
  },
  {
    id: 6,
    title: 'Contemporary',
    description: 'Modern interpretations and current artistic voices',
    icon: '🌟',
    image: 'https://zigguratss.com/assets/upload/art-1166.jpg',
    gradient: 'from-accent-blue to-accent-purple',
  },
]

export default function HorizontalScrollSection() {
  return (
    <section className="horizontal-scroll-container">
      <div className="horizontal-header">
        <h2>Artworks as per Style</h2>
        <p>Browse artworks categorized by artistic style to match your taste and interior aesthetics</p>
      </div>

      <div className="horizontal-scroll-wrapper">
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            className="horizontal-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              y: -20,
              transition: { type: 'spring', stiffness: 300 },
            }}
          >
            <div className="card-inner">
              <div className="style-image-wrap">
                <img src={feature.image} alt={feature.title} className="style-image" />
              </div>
              <div className="card-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <motion.div
                className="card-border"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              />
            </div>

            <div className="card-glow" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

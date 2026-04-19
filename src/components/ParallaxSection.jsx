import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import '../styles/parallax.css'

gsap.registerPlugin(ScrollTrigger)

const topCategories = [
  { name: 'Painting', count: 1234, image: 'https://zigguratss.com/assets/upload/art-1192.jpg' },
  { name: 'Abstraction', count: 892, image: 'https://zigguratss.com/assets/upload/art-987.jpg' },
  { name: 'Animal', count: 756, image: 'https://zigguratss.com/assets/upload/art-523.jpg' },
  { name: 'Conceptual', count: 645, image: 'https://zigguratss.com/assets/upload/art-1166.jpg' },
  { name: 'Digital Age', count: 534, image: 'https://zigguratss.com/assets/upload/art-381.jpg' },
  { name: 'Everyday Life', count: 478, image: 'https://zigguratss.com/assets/upload/art-342.jpg' },
  { name: 'Fashion', count: 423, image: 'https://zigguratss.com/assets/upload/art-340.jpg' },
  { name: 'Historical & Political', count: 389, image: 'https://zigguratss.com/assets/upload/art-891.jpg' },
  { name: 'Landscape', count: 512, image: 'https://zigguratss.com/assets/upload/art-361.jpg' },
  { name: 'Marine', count: 401, image: 'https://zigguratss.com/assets/upload/art-1159.jpg' },
  { name: 'Figurative', count: 463, image: 'https://zigguratss.com/assets/upload/art/zigguratss_4f2b17e31b7ce445781c8d08c7d4290b.jpg' },
  { name: 'Contemporary', count: 438, image: 'https://zigguratss.com/assets/upload/art/zigguratss_4dd3aad03c9508190bcd1057f67cd8e8.jpg' },
]

export default function ParallaxStorySection() {
  const containerRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax (slowest)
      gsap.to(bgRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          markers: false,
        },
        y: -150,
        opacity: 0.8,
      })

      const cards = document.querySelectorAll('.category-art-card')
      cards.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          opacity: 0,
          y: 32,
          duration: 0.6,
          delay: index * 0.03,
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="parallax-container">
      {/* Background Layer */}
      <div ref={bgRef} className="parallax-layer bg-layer">
        <div className="gradient-bg-1" />
        <div className="gradient-bg-2" />
      </div>

      {/* Content Overlay */}
      <div className="parallax-content">
        <div className="container">
          <motion.div
            className="story-text"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Top Selling Artwork Categories</h2>
            <p>
              Explore collector-favorite categories from the Ziguratts catalog, each
              curated with original artwork and timeless visual stories.
            </p>
            <div className="category-art-grid">
              {topCategories.map((category) => (
                <motion.div
                  key={category.name}
                  className="category-art-card"
                  whileHover={{ y: -6 }}
                >
                  <div className="category-art-image-wrap">
                    <img src={category.image} alt={category.name} className="category-art-image" />
                  </div>
                  <div className="category-art-meta">
                    <span>{category.name}</span>
                    <small>{category.count}+</small>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

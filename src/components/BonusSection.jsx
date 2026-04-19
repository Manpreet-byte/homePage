import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import '../styles/bonus.css'

gsap.registerPlugin(ScrollTrigger)

export default function BonusSection() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bonus-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 50%',
          end: 'bottom 50%',
          scrub: 0.5,
        },
        opacity: 0,
        y: 50,
        stagger: 0.1,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const contestWinner = {
    title: 'Milano E Le Storie Sulla Darsena',
    artist: 'Enrica Teclablu Cuccarese',
    category: 'Landscape Photography',
    image: 'https://zigguratss.com/assets/upload/art-361.jpg',
    description: 'This stunning landscape photograph captured the essence of contemporary urban beauty.',
  }

  const mostVisited = [
    { id: 1, title: 'Harmony In Silence', artist: 'Anupam Pal', views: '12.5K' },
    { id: 2, title: 'Vermillion Dreams 2', artist: 'Uttam Bhattacharya', views: '9.8K' },
    { id: 3, title: 'Lord Ganesha-12', artist: 'Dr Ram Bali Prajapati', views: '8.3K' },
    { id: 4, title: 'Tranquil Awakening', artist: 'Sonaly Gandhi', views: '7.6K' },
  ]

  const mostVisitedArtworks = [
    { id: 1, image: 'https://zigguratss.com/assets/upload/art-1192.jpg', title: 'Harmony In Silence' },
    { id: 2, image: 'https://zigguratss.com/assets/upload/art-987.jpg', title: 'Vermillion Dreams' },
    { id: 3, image: 'https://zigguratss.com/assets/upload/art-1159.jpg', title: 'Contemporary Art' },
    { id: 4, image: 'https://zigguratss.com/assets/upload/art-381.jpg', title: 'Fine Art' },
    { id: 5, image: 'https://zigguratss.com/assets/upload/art-1166.jpg', title: 'Artistic Collection' },
    { id: 6, image: 'https://zigguratss.com/assets/upload/art-523.jpg', title: 'Creative Vision' },
    { id: 7, image: 'https://zigguratss.com/assets/upload/art-342.jpg', title: 'Expressive Work' },
    { id: 8, image: 'https://zigguratss.com/assets/upload/art-340.jpg', title: 'Modern Masterpiece' },
    { id: 9, image: 'https://zigguratss.com/assets/upload/art/zigguratss_7ebf248fa24687bc8f6ebf0be5f4f1f4.jpg', title: 'Festival Of Colours' },
    { id: 10, image: 'https://zigguratss.com/assets/upload/art/zigguratss_89f473f6ff301544f73d5ec2e7ea0f43.jpg', title: 'Shepherd' },
  ]

  const priceRanges = [
    { range: 'Under ₹ 50,000', items: '245 artworks', icon: '💎' },
    { range: '₹ 50,000 - ₹ 1,50,000', items: '487 artworks', icon: '⭐' },
    { range: '₹ 1,50,000 - ₹ 2,50,000', items: '189 artworks', icon: '✨' },
    { range: 'Above ₹ 2,50,000', items: '156 artworks', icon: '👑' },
  ]

  return (
    <section ref={containerRef} className="bonus-container">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="bonus-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Explore & Discover</h2>
          <p>Featured contests, trending artworks, and collections at every price point</p>
        </motion.div>

        {/* Main Grid */}
        <div className="bonus-grid">
          {/* Contest Winner */}
          <motion.div
            className="bonus-card contest-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -10 }}
          >
            <div className="contest-badge">🏆 Contest Winner</div>
            <div className="contest-image-wrap">
              <img src={contestWinner.image} alt={contestWinner.title} className="contest-image" />
            </div>
            <h3>{contestWinner.title}</h3>
            <p className="artist">by {contestWinner.artist}</p>
            <p className="category">{contestWinner.category}</p>
            <p className="description">{contestWinner.description}</p>
            <motion.button
              className="bonus-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Artwork
            </motion.button>
          </motion.div>

          {/* Most Visited Artworks */}
          <motion.div
            className="bonus-card trending-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="section-header">
              <h3>🔥 Most Visited Artworks</h3>
            </div>
            <div className="trending-list">
              {mostVisited.map((art, idx) => (
                <motion.div
                  key={art.id}
                  className="trending-item"
                  whileHover={{ x: 5 }}
                >
                  <div className="trend-rank">#{idx + 1}</div>
                  <div className="trend-info">
                    <p className="trend-title">{art.title}</p>
                    <p className="trend-artist">{art.artist}</p>
                  </div>
                  <div className="trend-views">{art.views} views</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Browse by Price */}
          <motion.div
            className="bonus-card price-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="section-header">
              <h3>💰 Browse by Price</h3>
            </div>
            <div className="price-ranges">
              {priceRanges.map((price, idx) => (
                <motion.div
                  key={idx}
                  className="price-item"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="price-icon">{price.icon}</div>
                  <div className="price-info">
                    <p className="price-range">{price.range}</p>
                    <p className="price-count">{price.items}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Artwork Gallery Grid */}
        <motion.div
          className="artwork-gallery"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="gallery-header">
            <h2>🎨 Most Visited Artworks Gallery</h2>
            <p>Explore the artworks loved by our community</p>
          </div>
          <div className="artwork-grid">
            {mostVisitedArtworks.map((art) => (
              <motion.div
                key={art.id}
                className="artwork-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -8 }}
              >
                <div className="artwork-image-container">
                  <img src={art.image} alt={art.title} className="artwork-image" />
                  <div className="artwork-overlay">
                    <motion.button
                      className="view-btn"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Artwork
                    </motion.button>
                  </div>
                </div>
                <div className="artwork-info">
                  <p className="artwork-title">{art.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

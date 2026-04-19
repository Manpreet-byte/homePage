import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import '../styles/timeline.css'

gsap.registerPlugin(ScrollTrigger)

const artists = [
  {
    id: 1,
    name: 'Sangita agarwal',
    location: 'Howrah , India',
    category: 'Painting',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_83c3b422adf2f31766d3f171c6af966f.jpg',
  },
  {
    id: 2,
    name: 'yashowar verma',
    location: 'Udaipur, India',
    category: 'Painting',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_2fb67bc2b1b227621eadc7d29d6bfebe.jpeg',
  },
  {
    id: 3,
    name: 'BHAWANA RAJPUT',
    location: 'AHMEDABAD, India',
    category: 'Painting,Sculpture',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_cead2dc0529640c7804c6133068a8548.jpg',
  },
  {
    id: 4,
    name: 'Priyanka Bardhan',
    location: 'Newdelhi, India',
    category: 'Painting',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_6ca65eccfa604a95f3bff20f64e5fbd8.jpg',
  },
  {
    id: 5,
    name: 'Madhushree Pawar',
    location: 'Ahemdabad , India',
    category: 'Painting',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_7cb4901b38fa7a380ae9dbafc8eb2b42.jpg',
  },
  {
    id: 6,
    name: 'Vivek Kisan Vadkar',
    location: 'Karjat, India',
    category: 'Painting',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_fbcb02ffe4f2ed72538c4e24054f74e3.png',
  },
  {
    id: 7,
    name: 'PANCHU GHARAMI',
    location: 'KOLKATA, India',
    category: 'Painting',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_bc6b2b722eb5f6f13e40a325fa017aac.jpg',
  },
  {
    id: 8,
    name: 'Deepakk',
    location: 'Delhi, India',
    category: 'Sculpture',
    image: 'https://zigguratss.com/assets/images/no-data-found.png',
  },
  {
    id: 9,
    name: 'Navjot Sohal',
    location: 'Vadodara, India',
    category: 'Sculpture',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_be0f4a5fdcc856efcae06e0109c896ed.jpeg',
  },
  {
    id: 10,
    name: 'Dr Ram Bali Prajapati',
    location: 'Ghaziabad, India',
    category: 'Painting,Sculpture',
    image: 'https://zigguratss.com/assets/upload/artist/zigguratss_1ce9628239a06a288bc658d2173d3cba.jpg',
  },
]

export default function TimelineSection() {
  const containerRef = useRef(null)
  const timelineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.artist-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        y: 40,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="timeline-container">
      <div className="container">
        <motion.div
          className="timeline-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="artists-kicker">New Artists available now!</p>
          <h2>OUR NEW ARTISTS</h2>
        </motion.div>

        <div ref={timelineRef} className="artists-row">
          {artists.map((artist, index) => (
            <motion.article
              key={artist.id}
              className="artist-card"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="artist-photo-wrap">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="artist-image"
                  onError={(e) => {
                    e.currentTarget.src = 'https://zigguratss.com/assets/images/no-data-found.png'
                  }}
                />
              </div>
              <h3>{artist.name}</h3>
              <p className="artist-location">{artist.location}</p>
              <p className="artist-category">{artist.category}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

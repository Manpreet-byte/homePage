import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import '../styles/cta-footer.css'

gsap.registerPlugin(ScrollTrigger)

export default function CTAFooterSection() {
  const ctaRef = useRef(null)
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animated background
      gsap.to('.cta-background', {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
        x: -100,
      })

      // Floating particles
      gsap.to('.particle', {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 0.5,
        },
        y: -200,
        opacity: 0.2,
        stagger: 0.05,
      })
    }, ctaRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* CTA Section */}
      <section ref={ctaRef} className="cta-section">
        <div className="cta-background" />

        <motion.div
          className="cta-particles"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              initial={{ y: -50, opacity: 0 }}
              animate={{
                y: [0, -200],
                opacity: [0.3, 0],
              }}
              transition={{
                duration: 8 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </motion.div>

        <div className="container cta-content">
          <motion.h2
            className="cta-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Ready to Discover
            <br />
            <span className="text-accent">Your Next Masterpiece?</span>
          </motion.h2>

          <motion.p
            className="cta-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Join our community of art collectors and enthusiasts
          </motion.p>

          <motion.div
            className="cta-buttons"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <motion.button
              className="btn-glowing"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Browse Gallery
            </motion.button>
            <motion.button
              className="btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer Section */}
      <footer ref={footerRef} className="footer-section">
        <div className="footer-overlay" />

        <div className="container footer-content">
          <div className="footer-grid">
            {/* Brand Column */}
            <motion.div
              className="footer-col footer-brand"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>Ziguratts</h3>
              <p>
                Curating contemporary art and global masterpieces for collectors
                and enthusiasts worldwide.
              </p>
              <div className="social-links">
                <a href="#" className="social-link">
                  →
                </a>
                <a href="#" className="social-link">
                  →
                </a>
                <a href="#" className="social-link">
                  →
                </a>
              </div>
            </motion.div>

            {/* Gallery Links */}
            <motion.div
              className="footer-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4>Gallery</h4>
              <ul>
                <li>
                  <a href="#">Collections</a>
                </li>
                <li>
                  <a href="#">Artists</a>
                </li>
                <li>
                  <a href="#">Exhibitions</a>
                </li>
                <li>
                  <a href="#">Acquisitions</a>
                </li>
              </ul>
            </motion.div>

            {/* About Links */}
            <motion.div
              className="footer-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4>About</h4>
              <ul>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Magazine</a>
                </li>
                <li>
                  <a href="#">Events</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </motion.div>

            {/* Legal Links */}
            <motion.div
              className="footer-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4>Legal</h4>
              <ul>
                <li>
                  <a href="#">Privacy</a>
                </li>
                <li>
                  <a href="#">Terms</a>
                </li>
                <li>
                  <a href="#">Security</a>
                </li>
                <li>
                  <a href="#">Cookies</a>
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            className="footer-bottom"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <p className="copyright">
              © 2026 Ziguratts. All rights reserved. Curating contemporary art
              with passion and precision.
            </p>
            <div className="footer-line" />
          </motion.div>
        </div>
      </footer>
    </>
  )
}

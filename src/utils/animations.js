import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Create a fade-in up animation on scroll
 */
export const fadeInUp = (element, options = {}) => {
  return gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      end: 'top 50%',
      scrub: 1,
      markers: false,
      ...options.scrollTrigger,
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'cubic-bezier(0.23, 1, 0.320, 1)',
    ...options,
  })
}

/**
 * Create a fade-in down animation on scroll
 */
export const fadeInDown = (element, options = {}) => {
  return gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      end: 'top 50%',
      scrub: 1,
      markers: false,
      ...options.scrollTrigger,
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'cubic-bezier(0.23, 1, 0.320, 1)',
    ...options,
  })
}

/**
 * Create a parallax effect with different speeds
 */
export const parallax = (layer, speed = 0.5, options = {}) => {
  return gsap.to(layer, {
    scrollTrigger: {
      trigger: layer.parentElement,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      markers: false,
      ...options.scrollTrigger,
    },
    y: -speed * 300,
    ease: 'none',
    ...options,
  })
}

/**
 * Create a scale and fade reveal effect
 */
export const revealScale = (element, options = {}) => {
  return gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      end: 'top 40%',
      scrub: 0.5,
      markers: false,
      ...options.scrollTrigger,
    },
    opacity: 1,
    scale: 1,
    duration: 0.8,
    ease: 'back.out(1.7)',
    ...options,
  })
}

/**
 * Create a staggered animation sequence
 */
export const staggerAnimation = (elements, options = {}) => {
  const defaults = {
    opacity: 1,
    y: 0,
    x: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'cubic-bezier(0.23, 1, 0.320, 1)',
  }

  return gsap.to(elements, { ...defaults, ...options })
}

/**
 * Create a horizontal scroll reveal effect
 */
export const horizontalScroll = (container, options = {}) => {
  const scrollWidth = container.scrollWidth - container.clientWidth

  return gsap.to(container, {
    scrollLeft: scrollWidth,
    scrollTrigger: {
      trigger: container,
      start: 'top top',
      end: `bottom bottom`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      markers: false,
      ...options.scrollTrigger,
    },
    ease: 'none',
    ...options,
  })
}

/**
 * Create a progress bar animation based on scroll
 */
export const progressBar = (bar, trigger, options = {}) => {
  return gsap.to(bar, {
    scrollTrigger: {
      trigger,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        bar.style.scaleX = self.getVelocity() / -300
      },
      ...options.scrollTrigger,
    },
    ...options,
  })
}

/**
 * Create a text reveal effect (letter by letter)
 */
export const textReveal = (element, options = {}) => {
  const text = element.textContent
  element.textContent = ''

  return gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      end: 'top 50%',
      scrub: 1,
      markers: false,
      ...options.scrollTrigger,
    },
    duration: 1,
    ease: 'power2.inOut',
    onUpdate(self) {
      const progress = self.progress
      const chars = Math.floor(text.length * progress)
      element.textContent = text.substring(0, chars)
    },
    ...options,
  })
}

/**
 * Create a clip-path reveal animation
 */
export const clipPathReveal = (element, options = {}) => {
  gsap.set(element, {
    clipPath: 'inset(0% 100% 0% 0%)',
  })

  return gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      end: 'top 50%',
      scrub: 0.5,
      markers: false,
      ...options.scrollTrigger,
    },
    clipPath: 'inset(0% 0% 0% 0%)',
    duration: 1,
    ease: 'power2.inOut',
    ...options,
  })
}

/**
 * Create a morphing SVG animation
 */
export const morphShape = (element, options = {}) => {
  return gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top center',
      end: 'bottom center',
      scrub: 1,
      markers: false,
      ...options.scrollTrigger,
    },
    duration: 1,
    rotate: 360,
    ...options,
  })
}

/**
 * Cleanup all ScrollTrigger instances
 */
export const cleanupTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
}

/**
 * Refresh all ScrollTrigger instances after layout changes
 */
export const refreshTriggers = () => {
  ScrollTrigger.refresh()
}

export default {
  fadeInUp,
  fadeInDown,
  parallax,
  revealScale,
  staggerAnimation,
  horizontalScroll,
  progressBar,
  textReveal,
  clipPathReveal,
  morphShape,
  cleanupTriggers,
  refreshTriggers,
}

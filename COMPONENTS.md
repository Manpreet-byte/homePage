# Component API Reference

## HeroSection

**Location**: `src/components/HeroSection.jsx`

The hero section is the first impression - a fullscreen immersive experience with animations.

### Features

- **Fullscreen display** with animated gradient background
- **Large bold typography** (H1 tags)
- **Fade-in animations** for headline and subtext
- **CTA button** with glowing effect
- **Smooth scroll indicator** with pulsing animation
- **Floating animated elements** for visual depth

### Customization

Edit directly in component:

```jsx
// Change headline
<h1>Your Custom Headline</h1>

// Change subtext
<p>Your custom subtext here</p>

// Change CTA button text
<button className="btn-glowing">Your Button Text</button>
```

### Styling Variables

Controlled by `src/styles/hero.css`:

```css
.hero-title { /* Main headline */ }
.hero-subtitle { /* Subtext */ }
.hero-container { /* Background */ }
```

---

## ParallaxSection

**Location**: `src/components/ParallaxSection.jsx`

Multi-layer parallax scrolling with depth effects.

### Features

- **Multi-layer parallax** (background/midground/foreground)
- **Floating UI cards** with hover interactions
- **Dynamic text floating** elements
- **Different scroll speeds** per layer
- **Smooth GSAP scroll triggers**

### How It Works

Three layers scroll at different speeds:

1. **Background layer** (slowest, y: -150)
2. **Midground layer** (medium, y: -300)
3. **Foreground layer** (fastest, y: -400)

### Customization

Adjust parallax speeds in component:

```javascript
// In gsap.to() calls, modify the y value
gsap.to(bgRef.current, {
  y: -150, // Change this value for different speed
})
```

### Adding Content

Add new floating elements:

```jsx
<motion.div className="floating-text">
  Your content here
</motion.div>
```

---

## RevealSection

**Location**: `src/components/RevealSection.jsx`

Progressive content reveal as user scrolls through page.

### Features

- **Slide-in from sides** (left/right)
- **Fade and scale effects** on images
- **Sequential reveals** with staggered timing
- **GSAP scroll trigger** integration
- **Hover animations** on content

### Props/Configuration

The `RevealItem` component accepts props:

```jsx
<RevealItem direction="left" delay={0}>
  Content appears from left
</RevealItem>

<RevealItem direction="right" delay={100}>
  Content appears from right
</RevealItem>
```

### Customization

Adjust animation direction and timing:

```javascript
// Change direction
direction="left"  // or "right"

// Change delay in milliseconds
delay={0}    // 0ms
delay={100}  // 100ms
delay={200}  // 200ms
delay={300}  // 300ms
```

### Adding Reveal Items

Add more content sections:

```jsx
<RevealItem direction="left" delay={400}>
  <h3>Your Section Title</h3>
  <p>Your content goes here</p>
</RevealItem>
```

---

## HorizontalScrollSection

**Location**: `src/components/HorizontalScrollSection.jsx`

Vertical scroll transforms into horizontal sticky scroll through featured cards.

### Features

- **Sticky pin during scroll** via ScrollTrigger
- **Horizontal scroll container** with gap spacing
- **Card hover lift effect** with scale animation
- **Glow effects** on interaction
- **Smooth scroll binding** (scrub: 1)
- **Performance optimized** for smooth 60fps

### How to Use

The component automatically handles horizontal scrolling. To add more feature cards:

1. Add to `features` array at top:

```javascript
const features = [
  {
    id: 5,  // or next ID
    title: 'Your Feature',
    description: 'Feature description',
    icon: '📱',  // Use emoji or icon
    gradient: 'from-accent to-accent-blue',
  },
  // ... more features
]
```

### Customization

Adjust card width in CSS (`src/styles/horizontal-scroll.css`):

```css
.horizontal-card {
  width: 350px;  /* Change card width */
  height: 400px; /* Change card height */
}
```

---

## InteractiveCardsSection

**Location**: `src/components/InteractiveCardsSection.jsx`

Grid of interactive cards with hover states and feature reveals.

### Features

- **Responsive grid layout** (auto-fit)
- **Glassmorphism design** with backdrop blur
- **Hover animations** lift cards up
- **Reveal feature badges** on hover
- **Numbered cards** with visual hierarchy
- **Glowing border effects**

### How to Add Cards

Modify `cards` array in component:

```javascript
const cards = [
  {
    id: 5,
    title: 'Your Card Title',
    description: 'Card description',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
  },
  // ... more cards
]
```

### Customization

The component uses 4 cards by default. To add more:
- Cards automatically grid (max 4 per row on desktop)
- Stack on mobile (1 per row)

---

## TimelineSection

**Location**: `src/components/TimelineSection.jsx`

Scroll-triggered timeline animation with alternating card layout.

### Features

- **Animated vertical timeline** line that draws on scroll
- **Alternating left/right** card layout
- **Glowing markers** at each point
- **Scroll-triggered animations** for each event
- **Staggered reveals** (0.2s delay between items)

### How to Add Timeline Events

Modify `timelineEvents` array:

```javascript
const timelineEvents = [
  {
    id: 5,
    year: '2025',
    title: 'Your Milestone',
    description: 'What happened in this year',
  },
  // ... more events
]
```

### Timeline Behavior

- Events with **even ID** appear on the left
- Events with **odd ID** appear on the right
- Timeline line draws automatically
- Markers pulse on hover

### Customization

Adjust timing in component:

```javascript
// Change stagger delay (adjust 0.1)
stagger: 0.1,  // Delay between animations

// Change scroll trigger position
start: 'top 80%',  // When to start
end: 'top 50%',    // When to end
```

---

## CTAFooterSection

**Location**: `src/components/CTAFooterSection.jsx`

Call-to-action with animated particles and comprehensive footer.

### Features

**CTA Section:**
- **Animated particles** floating upward
- **Bold centered headline** with gradient text
- **Dual CTA buttons** (primary + outline)
- **Scroll-triggered animations**

**Footer Section:**
- **Multi-column layout** (Brand, Product, Company, Legal)
- **Social media links** ready to use
- **Footer line** separator
- **Copyright notice**

### Customization

Update CTA text:

```jsx
<h2 className="cta-title">
  Your Custom Message
</h2>

<p className="cta-subtitle">
  Supporting text here
</p>
```

Update footer links:

```jsx
<h4>Your Category</h4>
<ul>
  <li><a href="#your-link">Your Link</a></li>
  <li><a href="#your-link">Your Link</a></li>
</ul>
```

Update social links:

```jsx
<div className="social-links">
  <a href="#twitter" className="social-link">→</a>
  <a href="#linkedin" className="social-link">→</a>
  <a href="#github" className="social-link">→</a>
</div>
```

---

## Animation Utilities

**Location**: `src/utils/animations.js`

Reusable animation patterns using GSAP and ScrollTrigger.

### Available Functions

#### `fadeInUp(element, options)`

Fade in and slide up on scroll:

```javascript
import { fadeInUp } from '@/utils/animations'

useEffect(() => {
  fadeInUp(elementRef.current, {
    duration: 0.8,
  })
}, [])
```

**Default options:**
- `duration`: 0.8s
- `ease`: cubic-bezier (smooth easing)
- `scrub`: 1 (smooth scroll binding)

#### `parallax(layer, speed, options)`

Create parallax scrolling effect:

```javascript
import { parallax } from '@/utils/animations'

useEffect(() => {
  parallax(layerRef.current, 0.5, {
    // speed: 0.5 = 50% slower than page scroll
  })
}, [])
```

#### `revealScale(element, options)`

Scale and fade reveal animation:

```javascript
import { revealScale } from '@/utils/animations'

useEffect(() => {
  revealScale(cardRef.current, {
    duration: 1,
  })
}, [])
```

#### `horizontalScroll(container, options)`

Transform vertical scroll to horizontal:

```javascript
import { horizontalScroll } from '@/utils/animations'

useEffect(() => {
  horizontalScroll(scrollContainerRef.current)
}, [])
```

#### `staggerAnimation(elements, options)`

Staggered animation sequence:

```javascript
import { staggerAnimation } from '@/utils/animations'

useEffect(() => {
  const elements = document.querySelectorAll('.item')
  staggerAnimation(elements, {
    stagger: 0.1,
    y: 0,
    opacity: 1,
  })
}, [])
```

#### `cleanupTriggers()`

Remove all ScrollTrigger instances:

```javascript
useEffect(() => {
  const ctx = gsap.context(() => {
    // animations
  })

  return () => {
    ctx.revert()  // Cleanup
  }
}, [])
```

---

## Common Patterns

### Adding GSAP Animations

```javascript
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.to(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      },
      // animation properties
    })
  }, containerRef)

  return () => ctx.revert()
}, [])
```

### Adding Framer Motion Animations

```javascript
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  Content
</motion.div>
```

### Combining GSAP and Framer Motion

```javascript
// Use GSAP for scroll-triggered animations
// Use Framer Motion for component-level animations

useEffect(() => {
  // GSAP for scroll
  gsap.to(element, {
    scrollTrigger: { /* ... */ },
    y: -100,
  })
}, [])

return (
  <motion.div
    whileHover={{ scale: 1.05 }}  // Framer for hover
    whileTap={{ scale: 0.95 }}    // Framer for tap
  >
    Content
  </motion.div>
)
```

---

## Component Structure Template

Use this template for creating new components:

```jsx
import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import '../styles/my-component.css'

gsap.registerPlugin(ScrollTrigger)

export default function MyComponent() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // GSAP animations here
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="my-component">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Your content here
      </motion.div>
    </section>
  )
}
```

---

**Reference this guide when building or modifying components!**

# Immersive Homepage

A modern, cinematic scroll-based storytelling homepage inspired by interactive museum-style websites. Features parallax scrolling, layered visuals, and motion-driven transitions.

## ✨ Features

### 🎬 Hero Section
- **Fullscreen immersive design** with animated gradient background
- **Large bold typography** with glowing text effects
- **Fade-in animations** for text elements
- **Smooth scroll indicator** with pulsing animation
- **Floating animated elements** for visual depth

### 📐 Parallax Story Section
- **Multi-layer parallax scrolling** with varying speeds
- **Background/midground/foreground** depth effects
- **Floating UI cards** with hover interactions
- **Dynamic floating text** elements

### 📖 Reveal on Scroll Section
- **Progressive content reveal** as user scrolls
- **Slide-in animations** from left and right
- **Scale and fade effects** for images/cards
- **Feature list** with hover states

### 📱 Horizontal Scroll Section (Sticky)
- **Transforms vertical scroll to horizontal** movement
- **Showcase cards** with hover lift effects
- **Smooth scroll pinning** using GSAP ScrollTrigger
- **Optimized for performance** (60fps maintained)

### 💎 Interactive Cards Section
- **Glassmorphism design** with backdrop blur
- **Neumorphism soft shadows** and depth
- **Hover reveal animations** for feature badges
- **Smooth transitions** and state changes

### 📍 Timeline Section
- **Scroll-triggered animations** for timeline events
- **Alternating card layout** (left/right)
- **Animated timeline line** that draws on scroll
- **Glowing markers** with interactive states

### 🚀 Call-To-Action Section
- **Animated particle background** with parallax
- **Bold centered messaging** with gradient text
- **Dual CTA buttons** (primary + outline)
- **Scroll-triggered animations**

### 🏁 Footer
- **Links organized by category** (Product, Company, Legal)
- **Social media integration** ready
- **Subtle animation effects**
- **Responsive grid layout**

## 🛠️ Tech Stack

- **React 18** - Modern UI framework
- **Vite** - Lightning-fast build tool
- **GSAP 3** - Professional animation library
- **ScrollTrigger** - Advanced scroll animations
- **Framer Motion** - React animation primitives
- **Tailwind CSS** - Utility-first styling

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Setup Steps

```bash
# Navigate to project directory
cd homePage

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will start at `http://localhost:3000`

## 🎨 Design System

### Color Palette
```
Primary Background: #0a0a0a
Secondary: #1a1a1a
Accent Green: #00ff88
Accent Blue: #00d4ff
Accent Purple: #a855f7
Text Primary: #ffffff
Text Secondary: #b0b0b0
```

### Typography
- **Font Family**: Inter (with system font fallbacks)
- **Headlines**: Bold (700-800 weight)
- **Body**: Regular weight with letter-spacing
- **Scale**: Responsive using clamp()

### Animation Timing
- **Duration**: 0.6s - 1.2s (optimized for smoothness)
- **Easing**: cubic-bezier(0.23, 1, 0.320, 1) primary
- **ScrollTrigger**: scrub: 0.5-1 for smooth scroll binding
- **FPS Target**: 60fps maintained throughout

## 📁 Project Structure

```
src/
├── components/
│   ├── HeroSection.jsx
│   ├── ParallaxSection.jsx
│   ├── RevealSection.jsx
│   ├── HorizontalScrollSection.jsx
│   ├── InteractiveCardsSection.jsx
│   ├── TimelineSection.jsx
│   └── CTAFooterSection.jsx
├── styles/
│   ├── globals.css
│   ├── hero.css
│   ├── parallax.css
│   ├── reveal.css
│   ├── horizontal-scroll.css
│   ├── interactive-cards.css
│   ├── timeline.css
│   └── cta-footer.css
├── App.jsx
└── main.jsx
```

## 🎯 Performance Optimization

- **Image optimization**: Use optimized formats (WebP)
- **Lazy loading**: Implemented for off-screen content
- **GPU acceleration**: Transform and opacity for animations
- **Debounced scroll events**: GSAP ScrollTrigger handles this
- **Code splitting**: Vite handles automatic splitting

### Performance Metrics
- **Lighthouse Target**: 90+ score
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Animation Performance**: 60fps throughout

## 🔮 Customization

### Changing Colors
Edit `:root` variables in `src/styles/globals.css`:

```css
:root {
  --primary: #0f0f0f;
  --accent: #00ff88;
  /* ... other variables ... */
}
```

### Adjusting Animation Timing
Modify animation durations in component files (default 0.8s) or GSAP ScrollTrigger scrub values:

```javascript
scrub: 1, // Adjust smoothness (0-1+)
duration: 0.8, // Adjust animation speed
```

### Modifying Text Content
Each section component contains text content that can be easily modified. Replace placeholder text directly in the JSX.

## 📱 Responsive Design

- **Mobile-first approach** with breakpoints at 768px, 1024px
- **Optimized touch interactions** on all devices
- **Flexible layouts** using CSS Grid and Flexbox
- **Responsive typography** using clamp()

## ♿ Accessibility

- **Semantic HTML** structure throughout
- **ARIA labels** for interactive elements
- **Keyboard navigation** support
- **Color contrast** meets WCAG standards
- **Focus states** clearly visible
- **prefers-reduced-motion** consideration

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder
```

### Traditional Hosting
```bash
npm run build
# Upload dist/ folder to your server
```

## 📊 Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- REQUIRES: ES2020+ support (no IE11)

## 🔧 Troubleshooting

### Animations not smooth?
- Check GPU acceleration in browser DevTools
- Reduce particle count in animated sections
- Verify GSAP ScrollTrigger is properly registered

### Scroll Jank?
- Optimize background images (use WebP)
- Reduce number of active animations
- Check for CPU-intensive tasks in console

### Mobile performance issues?
- Disable parallax on mobile for better performance
- Use `prefers-reduced-motion` media query
- Test on actual devices (not just DevTools simulation)

## 📚 Resources

- [GSAP Documentation](https://greensock.com/docs)
- [Framer Motion](https://www.framer.com/motion)
- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev)

## 📄 License

MIT License - Feel free to use for personal and commercial projects

## 🤝 Support

For issues, questions, or suggestions, please check:
1. Browser console for error messages
2. Network tab for loading issues
3. Lighthouse audit for performance guidance

---

**Built with ❤️ for immersive web experiences**

Last updated: 2026

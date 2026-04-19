# Developer Guide

## Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server (auto-opens in browser)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint code
npm run lint
```

## Project Structure Overview

### `/src/components`
Each component represents a major section of the homepage:
- **HeroSection**: Fullscreen intro with animations
- **ParallexSection**: Multi-layer parallax effects
- **RevealSection**: Progressive content reveal
- **HorizontalScrollSection**: Sticky horizontal scrolling
- **InteractiveCardsSection**: Hover-interactive cards
- **TimelineSection**: Timeline with scroll triggers
- **CTAFooterSection**: CTA and footer sections

### `/src/styles`
CSS files are organized by component for better maintainability:
- **globals.css**: Base styles, animations, utilities
- **[component-name].css**: Component-specific styles

### `/src/utils`
- **animations.js**: Reusable GSAP animation patterns

## Animation Libraries Used

### GSAP (GreenSock Animation Platform)
Used for advanced scroll-triggered animations:
```javascript
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

gsap.to(element, {
  scrollTrigger: {
    trigger: element,
    start: 'top center',
    end: 'bottom center',
    scrub: 1,
  },
  // animation properties
})
```

### Framer Motion
Used for component-level animations:
```javascript
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.05 }}
>
  Content
</motion.div>
```

## Common Tasks

### Adding a New Section

1. Create component file: `src/components/MySection.jsx`
2. Create styles: `src/styles/my-section.css`
3. Import in `src/App.jsx`
4. Add to render method

### Customizing Colors

All colors are CSS variables in `src/styles/globals.css`:
```css
:root {
  --primary: #0f0f0f;
  --accent: #00ff88;
  --accent-blue: #00d4ff;
  --accent-purple: #a855f7;
}
```

### Adding Scroll Animations

Use the reusable functions from `src/utils/animations.js`:
```javascript
import { fadeInUp, parallax } from '@/utils/animations'

useEffect(() => {
  fadeInUp(elementRef.current)
}, [])
```

Or create custom animations directly:
```javascript
gsap.to(element, {
  scrollTrigger: {
    trigger: container,
    start: 'top center',
    end: 'bottom center',
  },
  y: -100,
})
```

### Optimizing Performance

1. **Image Optimization**
   - Use WebP format where possible
   - Compress images before importing
   - Consider lazy loading for backgrounds

2. **Animation Optimization**
   - Reduce particle counts on mobile
   - Use `transform` and `opacity` for GPU acceleration
   - Avoid animating expensive properties like `width/height`

3. **Bundle Optimization**
   - Vite handles tree-shaking automatically
   - Check bundle size: `npm run build -- --analyze`

## Debugging Tips

### Check GSAP Status
```javascript
console.log(gsap.globalTimeline)
ScrollTrigger.getAll().forEach(t => console.log(t))
```

### Monitor Performance
1. Open Chrome DevTools
2. Go to Performance tab
3. Record scroll interactions
4. Check FPS and CPU usage

### Debugging Scroll Triggers
Enable ScrollTrigger markers in development:
```javascript
gsap.to(element, {
  scrollTrigger: {
    trigger: element,
    start: 'top center',
    end: 'bottom center',
    markers: true, // Enable markers
  },
})
```

## Browser DevTools Tips

### React DevTools
- Install React DevTools extension
- Inspect component hierarchy
- Check component state and props

### GSAP DevTools
- Available in browser console for GSAP timeline inspection
- Useful for debugging animation timing

## Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Check console for errors/warnings
- [ ] Test on mobile devices
- [ ] Verify animations perform at 60fps
- [ ] Test keyboard navigation
- [ ] Check prefers-reduced-motion
- [ ] Optimize images
- [ ] Set up analytics if needed
- [ ] Configure environment variables

## Environment Variables

Create `.env.local` file (copy from `.env.example`):
```
VITE_API_URL=https://api.example.com
VITE_GA_ID=your-tracking-id
VITE_ENABLE_ANIMATIONS=true
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

## Common Issues & Solutions

### Scrollbar Styling Not Working
- Different browsers support scrollbar styling differently
- Firefox uses `scrollbar-width` and `scrollbar-color`
- Chrome/Safari use `::-webkit-scrollbar` pseudo-elements

### Animations Stuttering on Mobile
- Reduce particle counts
- Disable parallax on small screens
- Test on actual device (not just DevTools)

### GSAP Warnings About Animation Conflicts
- Ensure ScrollTrigger is only registered once
- Clean up animations in useEffect cleanup
- Use `context.revert()` to prevent conflicts

## Performance Targets

- **Lighthouse Score**: 90+
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Animation FPS**: 60fps

## Resources for Developers

- [GSAP Docs](https://greensock.com/docs)
- [ScrollTrigger Guide](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Framer Motion Docs](https://www.framer.com/motion)
- [React Hooks Doc](https://react.dev/reference/react/hooks)
- [Vite Guide](https://vitejs.dev)

## Getting Help

1. Check the project README for general info
2. Review component comments for specific implementation details
3. Check GSAP/Framer Motion documentation
4. Test in isolated component file first
5. Use browser DevTools to debug

---

Happy coding! 🚀

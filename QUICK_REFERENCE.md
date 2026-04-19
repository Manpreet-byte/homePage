# 🎬 Quick Command Reference Card

## Essential Commands

```bash
# Get started (one-time setup)
cd /home/sama/holidays/homePage
npm install
npm run dev                    # 🚀 Start: http://localhost:3000

# Daily development
npm run dev                    # Dev server with hot reload
npm run build                  # Production build
npm run preview               # Preview production build
npm run lint                  # Check code style
```

## Project Layout at a Glance

```
src/
├── components/               # 7 major sections
│   ├── HeroSection           ← First impression
│   ├── ParallaxSection       ← Layered depth
│   ├── RevealSection         ← Progressive reveal
│   ├── HorizontalScrollSection ← Sticky scroll
│   ├── InteractiveCardsSection ← Hover interactions
│   ├── TimelineSection       ← Story timeline
│   └── CTAFooterSection      ← Call-to-action
├── styles/                   # Component styles
└── utils/                    # Reusable animations
```

## CSS Variables to Customize

```css
/* Edit src/styles/globals.css :root */
--primary: #0f0f0f;          /* Background */
--accent: #00ff88;           /* Green accent */
--accent-blue: #00d4ff;      /* Cyan accent */
--accent-purple: #a855f7;    /* Purple accent */

/* Use in any CSS file */
color: var(--accent);
background: var(--primary);
box-shadow: var(--glow-md);
```

## Common Customizations

| What | Where | How |
|------|-------|-----|
| **Text Content** | Component JSX files | Edit directly in the component |
| **Colors** | `src/styles/globals.css` | Change :root CSS variables |
| **Animation Speed** | Component files | Increase/decrease duration value |
| **Font Size** | `src/styles/globals.css` | Modify h1, h2, p sizes |
| **Spacing** | Component CSS | Change padding/margin values |
| **Images** | index.html or CSS | Replace background URLs |

## Folder Quick-Find

```
📁 homePage/
├── 📄 Configuration Files (package.json, vite.config.js, etc)
├── 📚 Docs (README, SETUP, DEVELOPER, etc)
├── 🌐 index.html (entry point)
└── 📂 src/
    ├── App.jsx (main component)
    ├── components/ (7 sections)
    ├── styles/ (8 CSS files)
    └── utils/ (animations.js)
```

## Animation Libraries Cheat Sheet

### GSAP (Scroll-triggered animations)
```javascript
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

gsap.to(element, {
  scrollTrigger: {
    trigger: container,
    start: 'top center',
    end: 'bottom center',
    scrub: 1,
  },
  y: -100,
})
```

### Framer Motion (Component animations)
```jsx
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.05 }}
>
  Content
</motion.div>
```

## Git Commands (optional)

```bash
# Initialize git (if not already)
git init

# Track all changes
git add .

# Create first commit
git commit -m "Initial immersive homepage"

# Deploy to Vercel (if account linked)
vercel
```

## File Editing Quick Access

### To modify content:
1. **Hero headline** → `src/components/HeroSection.jsx` (line ~30)
2. **Feature cards** → `src/components/HorizontalScrollSection.jsx` (line ~20)
3. **Timeline events** → `src/components/TimelineSection.jsx` (line ~15)
4. **Footer links** → `src/components/CTAFooterSection.jsx` (line ~60)

### To customize styling:
1. **All colors** → `src/styles/globals.css` (top)
2. **Hero styles** → `src/styles/hero.css`
3. **Any section** → `src/styles/[section-name].css`

## Browser DevTools Tips

```javascript
// In browser console while npm run dev is running:

// Check scroll triggers
ScrollTrigger.getAll().forEach(t => console.log(t))

// Monitor performance
console.time('animation')
// ... perform animation ...
console.timeEnd('animation')

// Test reduced motion
document.documentElement.style.setProperty('--reduce-motion', '1')
```

## Performance Checklist Before Deploy

- [ ] `npm run build` completes without errors
- [ ] Zero console errors in dev tools
- [ ] Animations smooth at 60fps (DevTools Performance tab)
- [ ] Test on mobile device (not just DevTools)
- [ ] Images optimized (< 100KB each)
- [ ] All links updated to real URLs
- [ ] Brand colors customized
- [ ] Text content updated

## Deployment Checklist

- [ ] Build succeeds: `npm run build`
- [ ] dist/ folder created
- [ ] Test build locally: `npm run preview`
- [ ] Push to GitHub (optional)
- [ ] Deploy via Vercel/Netlify
- [ ] Test live site
- [ ] Set up analytics (optional)

## Component Anatomy

Every major section follows this pattern:

```jsx
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

export default function SectionName() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animations here
    }, containerRef)
    
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="section-name">
      {/* Content */}
    </section>
  )
}
```

## Troubleshooting Quick Map

| Issue | Check | Fix |
|-------|-------|-----|
| Port 3000 in use | SETUP.md | Kill process or use different port |
| Animations choppy | DEVELOPER.md | Reduce particles, optimize images |
| Module not found | package.json | Run `npm install` |
| CSS not applying | components/*.jsx | Import CSS file at top |
| Build fails | Console errors | Check SETUP.md for solutions |
| Git won't initialize | Terminal location | Run `cd homePage` first |

## Color Preview

```
🟢 Accent Green:    #00ff88
🔵 Accent Blue:     #00d4ff
🟣 Accent Purple:   #a855f7
⬛ Primary BG:      #0a0a0a
⬜ Text Primary:    #ffffff
```

## Resources Quick Links

- 📖 GSAP: https://greensock.com/docs
- 🎬 Framer Motion: https://www.framer.com/motion
- ⚛️ React: https://react.dev
- 🏗️ Vite: https://vitejs.dev
- 🎨 Tailwind: https://tailwindcss.com

---

## 🎯 Start Here

```bash
# Step 1: Navigate to folder
cd /home/sama/holidays/homePage

# Step 2: Install (first time only)
npm install

# Step 3: Start development server
npm run dev

# 🎉 Done! Your browser opens automatically
```

---

**Print this page for quick reference during development!**

Last updated: April 19, 2026

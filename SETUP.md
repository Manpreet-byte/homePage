# 🚀 Setup & Installation Guide

## Prerequisites

Before starting, make sure you have:
- **Node.js** version 16 or higher ([Download](https://nodejs.org))
- **npm** version 7 or higher (comes with Node.js)
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A code editor (VS Code recommended)

## Step-by-Step Setup

### 1. Navigate to Project Directory

```bash
cd /home/sama/holidays/homePage
```

### 2. Install Dependencies

Install all required packages:

```bash
npm install
```

This will install:
- React 18
- Vite (build tool)
- GSAP (animation library)
- Framer Motion (React animations)
- Tailwind CSS
- Lucide React (icons)
- And development dependencies

**Time**: Usually takes 2-5 minutes depending on your internet connection

### 3. Start Development Server

```bash
npm run dev
```

This will:
- Start a local development server
- Automatically open your browser to `http://localhost:3000`
- Enable hot module reloading (HMR) for instant code updates

**What you should see**:
- A modern immersive homepage with smooth animations
- Multiple scroll sections with parallax effects
- Interactive hover states on cards

### 4. Development Workflow

While the dev server is running:
- **Edit files** in `src/` directory
- **Changes automatically update** in your browser
- **Console shows** any errors or warnings
- **CSS changes** are instantly reflected

### 5. Build for Production

When ready to deploy:

```bash
npm run build
```

This creates:
- Optimized production build in `dist/` folder
- Minimized CSS and JavaScript
- Source maps for debugging

### 6. Preview Production Build

Test your production build locally:

```bash
npm run preview
```

## Project Structure

```
homePage/
├── src/
│   ├── components/              # React components
│   │   ├── HeroSection.jsx
│   │   ├── ParallaxSection.jsx
│   │   ├── RevealSection.jsx
│   │   ├── HorizontalScrollSection.jsx
│   │   ├── InteractiveCardsSection.jsx
│   │   ├── TimelineSection.jsx
│   │   └── CTAFooterSection.jsx
│   ├── styles/                 # Component CSS files
│   │   ├── globals.css         # Base styles
│   │   ├── hero.css
│   │   ├── parallax.css
│   │   ├── reveal.css
│   │   ├── horizontal-scroll.css
│   │   ├── interactive-cards.css
│   │   ├── timeline.css
│   │   └── cta-footer.css
│   ├── utils/                  # Utility functions
│   │   └── animations.js       # Reusable animations
│   ├── App.jsx                 # Main App component
│   └── main.jsx                # React entry point
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite config
├── tailwind.config.js          # Tailwind config
├── postcss.config.js           # PostCSS config
├── .eslintrc.json              # ESLint config
├── .gitignore                  # Git ignore rules
├── README.md                   # Main documentation
├── DEVELOPER.md                # Developer guide
└── SETUP.md                    # This file
```

## Quick Reference Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Customization Guide

### Change Accent Colors

Edit `src/styles/globals.css`:

```css
:root {
  --accent: #00ff88;           /* Change primary accent */
  --accent-blue: #00d4ff;      /* Change secondary accent */
  --accent-purple: #a855f7;    /* Change tertiary accent */
}
```

### Modify Animation Speed

In component files, adjust duration values:

```javascript
// Slower animations (more dramatic)
duration: 1.2,
scrub: 1,

// Faster animations (snappier)
duration: 0.6,
scrub: 0.5
```

### Update Typography

Edit font sizes in `src/styles/globals.css`:

```css
h1 {
  font-size: clamp(2.5rem, 8vw, 5rem);
}
```

### Change Background Color

Modify gradient backgrounds in CSS files:

```css
background: linear-gradient(
  135deg,
  #0a0a0a,      /* Change starting color */
  #1a0a2a,       /* Change middle color */
  #0a0a0a        /* Change ending color */
);
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

```bash
# Kill the process on port 3000
# On Mac/Linux:
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Node Modules Issues

Clear and reinstall dependencies:

```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Vite Not Starting

Try clearing Vite cache:

```bash
# Remove .vite cache
rm -rf .vite

# Restart dev server
npm run dev
```

### Animations Not Working

1. Check console for JavaScript errors
2. Verify GSAP is registered: `gsap.registerPlugin(ScrollTrigger)`
3. Ensure useEffect cleanup is proper
4. Check ScrollTrigger markers to debug position

### High CPU Usage

1. Reduce particle counts in animated sections
2. Disable parallax on mobile devices
3. Optimize images to smaller file sizes
4. Check for infinite loops in animations

## Performance Optimization Tips

### Image Optimization

Use optimized image formats:

```bash
# Convert to WebP (requires webp tool)
# Or use online tools like TinyPNG, ImageOptim
```

### Lazy Loading Images

Add `loading="lazy"` to img tags for off-screen images

### Reduce Animation Complexity

On mobile, simplify animations:

```javascript
const isMobile = window.innerWidth < 768
if (!isMobile) {
  // Complex parallax animations
}
```

## Browser Support

✅ **Fully Supported**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

⚠️ **Limited Support**
- Mobile browsers (animations optimized)
- Older browsers (ES2020 required)

❌ **Not Supported**
- Internet Explorer 11
- Very old mobile browsers

## Next Steps

1. **Customize Content**: Update text and images in components
2. **Add Your Branding**: Modify colors and fonts
3. **Add Real Links**: Update navigation and CTA buttons
4. **Deploy**: Push to Vercel, Netlify, or your hosting
5. **Analytics**: Add tracking code if needed

## Deployment Options

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Option 2: Netlify

```bash
npm run build
# Upload dist/ folder through Netlify UI
```

### Option 3: Traditional Hosting

```bash
npm run build
# Upload dist/ folder via FTP/SFTP to your server
```

## Getting Help

1. **Check README.md** for feature documentation
2. **See DEVELOPER.md** for development tips
3. **Review component files** for inline comments
4. **Check browser console** for error messages
5. **Run in incognito mode** to clear cache

## Additional Resources

- [GSAP Documentation](https://greensock.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [React Official Docs](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)

## Ready to Start?

```bash
# In the project directory, run:
npm run dev

# Your browser will open automatically!
```

---

**Enjoy building your immersive experience! 🚀✨**

Questions? Check the inline comments in the component files or review DEVELOPER.md for more tips.

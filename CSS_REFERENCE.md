# CSS & Utility Classes Reference

## Global CSS Classes

### Text & Glow Effects

```html
<!-- Add glow text effect -->
<h1 class="text-glow">Glowing Text</h1>

<!-- Add glow box shadow -->
<div class="glow-accent">Content</div>

<!-- Add glow on hover -->
<button class="glow-accent-hover">Hover Me</button>
```

### Animations

```html
<!-- Fade in up animation -->
<div class="animate-fade-in-up">Fades in and slides up</div>

<!-- Fade in down animation -->
<div class="animate-fade-in-down">Fades in and slides down</div>

<!-- Float animation -->
<div class="animate-float">Floats up and down</div>

<!-- Pulse glow animation -->
<div class="animate-pulse-glow">Pulses with glow</div>
```

### Gradients & Overlays

```html
<!-- Gradient overlay -->
<div class="gradient-overlay">Content with gradient</div>

<!-- Dark overlay -->
<div class="dark-overlay">Content with dark gradient</div>
```

### Buttons

```html
<!-- Glowing button with hover effect -->
<button class="btn-glowing">Click Me</button>

<!-- Outline button variant -->
<button class="btn-outline">Click Me</button>
```

### Layout

```html
<!-- Max-width container with centered content -->
<div class="container">Content</div>
```

## Design System Tokens

### Color Variables (CSS Custom Properties)

```css
/* Access colors in your CSS */
--primary: #0f0f0f;              /* Background */
--secondary: #1a1a1a;             /* Secondary bg */
--accent: #00ff88;                /* Primary accent (green) */
--accent-blue: #00d4ff;           /* Secondary accent (cyan) */
--accent-purple: #a855f7;         /* Tertiary accent (purple) */
--text-primary: #ffffff;          /* Main text color */
--text-secondary: #b0b0b0;        /* Muted text color */
--glow-sm: 0 0 20px rgba(0, 255, 136, 0.3);   /* Small glow */
--glow-md: 0 0 40px rgba(0, 255, 136, 0.5);   /* Medium glow */
--glow-lg: 0 0 60px rgba(0, 255, 136, 0.7);   /* Large glow */
```

### Usage Example

```css
.my-element {
  background: var(--secondary);
  color: var(--text-primary);
  box-shadow: var(--glow-md);
}

.my-element:hover {
  border-color: var(--accent);
  box-shadow: var(--glow-lg);
}
```

## Responsive Breakpoints

### Mobile-First Approach

```css
/* Base styles (mobile) */
.heading {
  font-size: 1.5rem;
}

/* Tablet (768px and up) */
@media (min-width: 768px) {
  .heading {
    font-size: 2rem;
  }
}

/* Desktop (1024px and up) */
@media (min-width: 1024px) {
  .heading {
    font-size: 2.5rem;
  }
}

/* Large desktop (1280px and up) */
@media (min-width: 1280px) {
  .heading {
    font-size: 3rem;
  }
}
```

## Font Sizing Scale

Using responsive `clamp()` function:

```css
/* Large headings */
h1 {
  font-size: clamp(2.5rem, 8vw, 5rem);
  /* min: 2.5rem, preferred: 8vw, max: 5rem */
}

/* Medium headings */
h2 {
  font-size: clamp(2rem, 6vw, 3.5rem);
}

/* Body text */
p {
  font-size: clamp(1rem, 2vw, 1.25rem);
}
```

## Common Patterns

### Glass Morphism Card

```css
.glass-card {
  background: rgba(15, 15, 15, 0.8);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(0, 255, 136, 0.2);
  border-radius: 20px;
  padding: 2rem;
}

.glass-card:hover {
  border-color: var(--accent);
  box-shadow: var(--glow-md);
}
```

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(135deg, var(--accent), var(--accent-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Smooth Gradient Background

```css
.gradient-bg {
  background: linear-gradient(
    135deg,
    #0a0a0a 0%,
    #1a0a2a 50%,
    #0a0a0a 100%
  );
  background-size: 200% 200%;
  animation: gradient 15s ease infinite;
}

@keyframes gradient {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
```

### Floating Animation

```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.floating {
  animation: float 3s ease-in-out infinite;
}
```

### Smooth Transition

```css
.smooth {
  transition: all 0.6s cubic-bezier(0.23, 1, 0.320, 1);
}
```

### Focus States (Accessibility)

```css
button:focus {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

a:focus {
  outline: 2px dashed var(--accent);
}
```

## Real-World Component Examples

### Interactive Button

```html
<button class="btn-glowing">
  Get Started
</button>

<style>
  .btn-glowing {
    padding: 1rem 2.5rem;
    background: transparent;
    border: 2px solid var(--accent);
    color: var(--accent);
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.6s cubic-bezier(0.23, 1, 0.320, 1);
    box-shadow: inset 0 0 20px rgba(0, 255, 136, 0.2), var(--glow-md);
  }
  
  .btn-glowing:hover {
    box-shadow: var(--glow-lg);
    transform: scale(1.05);
  }
</style>
```

### Feature Card

```html
<div class="feature-card">
  <h3>Feature Name</h3>
  <p>Description goes here</p>
</div>

<style>
  .feature-card {
    background: rgba(15, 15, 15, 0.6);
    border: 2px solid rgba(0, 255, 136, 0.15);
    border-radius: 16px;
    padding: 2rem;
    backdrop-filter: blur(20px);
    transition: all 0.6s cubic-bezier(0.23, 1, 0.320, 1);
  }
  
  .feature-card:hover {
    background: rgba(15, 15, 15, 0.8);
    border-color: var(--accent);
    box-shadow: 0 0 40px rgba(0, 255, 136, 0.2);
    transform: translateY(-15px);
  }
  
  .feature-card h3 {
    color: var(--accent);
    text-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
  }
</style>
```

### Timeline Item

```html
<div class="timeline-item">
  <div class="timeline-marker"></div>
  <div class="timeline-card">
    <h3>Milestone</h3>
    <p>Description</p>
  </div>
</div>

<style>
  .timeline-marker {
    width: 16px;
    height: 16px;
    background: var(--accent);
    border: 3px solid #0a0a0a;
    border-radius: 50%;
    box-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
  }
  
  .timeline-card {
    background: rgba(15, 15, 15, 0.7);
    border: 2px solid rgba(0, 255, 136, 0.2);
    border-radius: 16px;
    padding: 2rem;
    transition: all 0.6s cubic-bezier(0.23, 1, 0.320, 1);
  }
  
  .timeline-item:hover .timeline-card {
    border-color: var(--accent);
    box-shadow: 0 0 40px rgba(0, 255, 136, 0.2);
  }
</style>
```

## Accessibility Classes

### Visually Hide but Keep Accessible

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

### Respect User's Motion Preferences

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Performance Tips

### Use GPU-Accelerated Properties

```css
/* ✅ Good - GPU accelerated */
.box {
  transform: translateX(100px);
  opacity: 0.5;
}

/* ❌ Bad - CPU intensive */
.box {
  left: 100px;
  display: none;
}
```

### Enable Hardware Acceleration

```css
.animated {
  will-change: transform, opacity;
  transform: translate3d(0, 0, 0);
}
```

### Avoid Expensive Animations

```css
/* ✅ Good */
@keyframes slide {
  from { transform: translateX(0); }
  to { transform: translateX(100px); }
}

/* ❌ Bad - causes layout thrashing */
@keyframes slide {
  from { width: 0; }
  to { width: 100%; }
}
```

## Quick Copy-Paste Snippets

### Full-Height Hero Section

```css
section.hero {
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0a0a0a, #1a0a2a);
  position: relative;
  overflow: hidden;
}
```

### Centered Container

```css
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }
}
```

### Responsive Grid

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

---

**Reference this guide when building custom components!**

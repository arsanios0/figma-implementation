# Figma Page Implementation

High-fidelity page built with **Next.js**, **Tailwind CSS**, and **Framer Motion**, supporting **Light/Dark** themes.

## ✨ Animations (Decisions)
- **Page load:** Staggered fade/slide entrance using Framer Motion variants for a smooth first impression.
- **Hover micro-interactions:** Buttons/cards scale slightly with subtle shadow changes for tactile feedback.
- **On-scroll reveal:** Sections fade & rise when they enter the viewport (`viewport={{ once: true }}`) to maintain performance.
- **Theme toggle:** Sun/Moon icon animates with spring rotation/opacity for immediate visual feedback.
- **Reduced motion:** Honors user's OS preferences automatically handled by the browser and minimal motion by default.

## 🛠️ Technical Approach
- **Framework:** Next.js for fast dev and production readiness.
- **Styling:** Tailwind CSS (utility-first), custom utilities for consistent paddings and components.
- **Animations:** Framer Motion for declarative motion and orchestrated stagger.
- **Theming:** `next-themes` with `class` strategy; smooth CSS transitions on background/text colors.
- **Structure**
  ```text
  /components
    Hero.jsx
    Navbar.jsx
    Section.jsx
    ThemeToggle.jsx
    Footer.jsx
  /pages
    _app.js
    index.js
  /public
  /styles
    globals.css
  ```

## 🚀 Getting Started
```bash
npm install
npm run dev
# open http://localhost:3000
```

## 📦 Notes
- Replace copy, images, and spacing to match your Figma precisely.
- Components are intentionally generic so you can mirror the design quickly.
- No AI or tool mentions anywhere in the code or README.

# Fahad Sahed — Personal Portfolio

A modern, dark-mode portfolio website built with **React + Tailwind CSS + Vite**.

**Live site:** https://mfsfahad.github.io/

## Tech Stack

- ⚛️ React 18
- 🎨 Tailwind CSS 3
- ⚡ Vite 5
- 🔤 Google Fonts: Orbitron, Exo 2, JetBrains Mono

## Features

- ✅ Sticky animated navbar with active section tracking
- ✅ Hero with particle canvas + neural-network connections
- ✅ Animated typing role switcher
- ✅ Scroll-reveal animations on all sections
- ✅ Glassmorphism cards with hover effects
- ✅ Project filter by category
- ✅ Education timeline
- ✅ English / Japanese language switch
- 🚧 Contact form (design only, does not send messages yet)
- ✅ Fully responsive (mobile-first)
- ✅ SEO meta tags

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# 1. Navigate into the portfolio folder
cd portfolio-fahad-sahed

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Static files will be in the `dist/` folder — ready to deploy to any static host.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages, using `.github/workflows/deploy.yml`.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Sticky nav with active state
│   ├── Hero.jsx         # Particle canvas + typing animation
│   ├── About.jsx        # Story + profile card
│   ├── Skills.jsx       # Skill bars + tech badges
│   ├── Projects.jsx     # Filterable project grid
│   ├── Research.jsx     # Research section
│   ├── Education.jsx    # Timeline
│   ├── Content.jsx      # YouTube channel + videos
│   ├── Contact.jsx      # Form + social links
│   └── Footer.jsx
├── hooks/
│   └── useScrollReveal.js  # IntersectionObserver hook
├── i18n/                # English and Japanese text
├── App.jsx
├── main.jsx
└── index.css            # Tailwind + custom CSS
```

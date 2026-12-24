# Fahad Sahed — Personal Portfolio

A modern, dark-mode portfolio website built with **React + Tailwind CSS + Vite**.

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
- ✅ Contact form (wire up to EmailJS or Formspree)
- ✅ Fully responsive (mobile-first)
- ✅ SEO meta tags

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# 1. Navigate into the portfolio folder
cd fahad-portfolio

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

Static files will be in the `dist/` folder — ready to deploy to Vercel, Netlify, or GitHub Pages.

## Customization Checklist

- [ ] Replace `your.email@example.com` in `Contact.jsx` and `Footer.jsx`
- [ ] Replace LinkedIn URL in `Contact.jsx` and `Footer.jsx`
- [ ] Replace GitHub URL in `Contact.jsx` and `Footer.jsx`
- [ ] Add your CV PDF to `public/cv.pdf` and update the download link in `Navbar.jsx`
- [ ] Add a real profile photo — replace the `FS` initials in `About.jsx`
- [ ] Update GitHub links in `Projects.jsx` when repos are ready
- [ ] Wire up the contact form to [EmailJS](https://www.emailjs.com/) or [Formspree](https://formspree.io/)

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm run build
# Push the dist/ folder to gh-pages branch
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Sticky nav with active state
│   ├── Hero.jsx         # Particle canvas + typing animation
│   ├── About.jsx        # Story + profile card
│   ├── Skills.jsx       # Skill bars + tech badges
│   ├── Projects.jsx     # Filterable project grid
│   ├── Education.jsx    # Timeline
│   ├── Contact.jsx      # Form + social links
│   └── Footer.jsx
├── hooks/
│   └── useScrollReveal.js  # IntersectionObserver hook
├── App.jsx
├── main.jsx
└── index.css            # Tailwind + custom CSS
```

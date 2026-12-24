# Fahad Sahed — Personal Portfolio

A modern, dark-mode portfolio website built with **React + Tailwind CSS + Vite**.

**Live site:** https://mfsfahad.github.io/

## Tech Stack

- ⚛️ React 18
- 🎨 Tailwind CSS 3
- ⚡ Vite 5
- 🧭 React Router 7
- 🔤 Google Fonts: Orbitron, Exo 2, JetBrains Mono

## Features

- ✅ Short home page, with a separate page for each section
- ✅ Sticky navbar that highlights the current page
- ✅ Hero with particle canvas + neural-network connections
- ✅ Animated typing role switcher
- ✅ Scroll-reveal animations on all sections
- ✅ Glassmorphism cards with hover effects
- ✅ Project filter by category
- ✅ Education timeline
- ✅ English / Japanese language switch
- ✅ Contact form that sends messages through Formspree
- ✅ Publication list with links to the papers
- ✅ Fully responsive (mobile-first)
- ✅ SEO meta tags

## Getting Started

### Prerequisites
- Node.js 20+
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
│   ├── SelectedWork.jsx # Three highlights on the home page
│   ├── Publications.jsx # Paper list on the Research page
│   ├── Projects.jsx     # Filterable project grid
│   ├── Research.jsx     # Research section
│   ├── Education.jsx    # Timeline
│   ├── BeyondResearch.jsx # Diecast cars, YouTube and mentoring
│   ├── Contact.jsx      # Form + social links
│   └── Footer.jsx
├── hooks/
│   └── useScrollReveal.js  # IntersectionObserver hook
├── i18n/                # English and Japanese text
├── routes.js            # List of pages
├── publications.js      # Papers and citation numbers
├── App.jsx
├── main.jsx
└── index.css            # Tailwind + custom CSS
```

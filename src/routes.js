// Every page except Home. Used by the menu, the router and the build (vite.config.js).
export const PAGES = [
  { key: 'about', path: '/about', title: 'About' },
  { key: 'skills', path: '/skills', title: 'Skills' },
  { key: 'projects', path: '/projects', title: 'Projects' },
  { key: 'research', path: '/research', title: 'Research' },
  { key: 'education', path: '/education', title: 'Education' },
  { key: 'beyond', path: '/beyond-research', title: 'Beyond Research' },
  { key: 'contact', path: '/contact', title: 'Contact' },
]

export const HOME_TITLE = 'Md Fahad Sahed | Robotics & Mechatronics Researcher'
export const pageTitle = title => `${title} | Md Fahad Sahed`

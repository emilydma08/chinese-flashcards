import { NavLink } from 'react-router'

const PAGES = [
  { to: '/', label: 'Home' },
  { to: '/practice', label: 'Practice' },
  { to: '/sets', label: 'Sets' },
  { to: '/settings', label: 'Settings' },
]

export default function Nav() {
  return (
    <nav className="nav" aria-label="Pages">
      <span className="stamp" aria-hidden="true">字</span>
      {PAGES.map((page) => (
        <NavLink key={page.to} to={page.to}>
          {page.label}
        </NavLink>
      ))}
    </nav>
  )
}

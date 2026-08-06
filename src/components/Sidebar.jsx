import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio', icon: '🏠', end: true },
  { to: '/locations', label: 'Ubicaciones', icon: '📍', end: false },
]

function Sidebar() {
  return (
    <nav className="sidebar">
      <ul className="sidebar__list">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                'sidebar__link' + (isActive ? ' sidebar__link--active' : '')
              }
            >
              <span className="sidebar__icon">{link.icon}</span>
              <span className="sidebar__label">{link.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Sidebar

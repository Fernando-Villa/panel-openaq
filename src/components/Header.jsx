import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="app-header">
      <Link to="/" className="app-header__brand">
        <span className="app-header__logo">🌎</span>
        <span>
          Panel<strong>OpenAQ</strong>
        </span>
      </Link>
      <p className="app-header__tagline">
        Monitoreo de calidad del aire en tiempo real
      </p>
    </header>
  )
}

export default Header

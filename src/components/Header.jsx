import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo-link">
        <h1 className="logo">Mondial Échange</h1>
      </Link>
      <nav>
        <a href="/#services">Services</a>
        <a href="/#pourquoi">Pourquoi nous choisir</a>
        <a href="/#contact">Contact</a>
        <Link to="/connexion">Connexion</Link>
        <Link to="/inscription">Inscription</Link>
      </nav>
    </header>
  )
}

export default Header
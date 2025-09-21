import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="bg-kolam-nightMaroon/90 backdrop-blur-md shadow-sm border-b border-kolam-purple/40 sticky top-0 z-50 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-kolam-gold to-kolam-turmeric rounded-full flex items-center justify-center shadow">
              <span className="text-kolam-nightMaroon font-bold text-sm">K</span>
            </div>
            <span className="font-serif text-xl font-semibold text-kolam-gold">
              Kolam Design Analyzer
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              Home
            </Link>
            <Link
              to="/upload"
              className={`nav-link ${isActive('/upload') ? 'active' : ''}`}
            >
              Upload
            </Link>
            <Link
              to="/canvas"
              className={`nav-link ${isActive('/canvas') ? 'active' : ''}`}
            >
              Canvas
            </Link>
            <Link
              to="/analyze"
              className={`nav-link ${isActive('/analyze') ? 'active' : ''}`}
            >
              Analyze
            </Link>
            <Link
              to="/learn"
              className={`nav-link ${isActive('/learn') ? 'active' : ''}`}
            >
              Learn Mode
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-kolam-dark hover:text-kolam-primary">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

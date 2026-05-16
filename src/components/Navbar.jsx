import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/useCart.js'

function navClass({ isActive }) {
  return `nav-link rounded-pill px-3 ${isActive ? 'active fw-semibold' : ''}`
}

export default function Navbar() {
  const { cartCount } = useCart()

  return (
    <header className="sticky-top lb-navbar shadow-sm">
      <nav className="navbar navbar-expand-lg navbar-dark lb-nav-surface py-3">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2 fw-semibold" to="/">
            <span className="lb-logo-mark d-inline-flex align-items-center justify-content-center rounded-3">
              <i className="bi bi-book-half" aria-hidden />
            </span>
            <span>Lumina Books</span>
          </Link>
          <button
            className="navbar-toggler rounded-pill"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#lbNav"
            aria-controls="lbNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="lbNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-1">
              <li className="nav-item">
                <NavLink className={navClass} to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navClass} to="/books">
                  Books
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navClass} to="/dashboard">
                  Dashboard
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navClass} to="/orders">
                  Orders
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navClass} to="/contact">
                  Contact
                </NavLink>
              </li>
              <li className="nav-item ms-lg-2">
                <NavLink
                  className={navClass}
                  to="/cart"
                  aria-label={`Shopping cart, ${cartCount} items`}
                >
                  <span className="d-inline-flex align-items-center gap-2">
                    <i className="bi bi-cart3" aria-hidden />
                    <span className="d-lg-none">Cart</span>
                    {cartCount > 0 ? (
                      <span className="badge text-bg-warning text-dark rounded-pill">{cartCount}</span>
                    ) : null}
                  </span>
                </NavLink>
              </li>
            </ul>
            <div className="d-flex flex-column flex-sm-row gap-2 ms-lg-3 mt-3 mt-lg-0">
              <Link className="btn btn-outline-light rounded-pill px-4" to="/login">
                Login
              </Link>
              <Link className="btn btn-warning text-dark rounded-pill px-4 fw-semibold" to="/register">
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

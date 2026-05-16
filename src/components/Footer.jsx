import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="lb-footer mt-auto border-top">
      <div className="container py-5">
        <div className="row g-4 g-lg-5">
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="lb-logo-mark d-inline-flex align-items-center justify-content-center rounded-3 text-white">
                <i className="bi bi-book-half" aria-hidden />
              </span>
              <span className="h5 mb-0 text-white">Lumina Books</span>
            </div>
            <p className="text-secondary mb-4 small lh-lg">
              A modern storefront prototype for SEN418: curated catalogs, responsive commerce UI, and
              clean information architecture—no backend required.
            </p>
            <div className="d-flex gap-2">
              <a
                className="btn btn-sm btn-outline-light rounded-pill"
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
              >
                <i className="bi bi-twitter-x" />
              </a>
              <a
                className="btn btn-sm btn-outline-light rounded-pill"
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram" />
              </a>
              <a
                className="btn btn-sm btn-outline-light rounded-pill"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin" />
              </a>
            </div>
          </div>
          <div className="col-6 col-md-4">
            <div className="text-uppercase small text-secondary fw-semibold mb-3">Explore</div>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              <li>
                <Link className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" to="/books">
                  Catalog
                </Link>
              </li>
              <li>
                <Link className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" to="/dashboard">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" to="/orders">
                  Orders
                </Link>
              </li>
              <li>
                <Link className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-md-4">
            <div className="text-uppercase small text-secondary fw-semibold mb-3">Account</div>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              <li>
                <Link className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" to="/login">
                  Login
                </Link>
              </li>
              <li>
                <Link className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" to="/register">
                  Register
                </Link>
              </li>
              <li>
                <Link className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" to="/cart">
                  Cart
                </Link>
              </li>
              <li>
                <Link className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" to="/admin">
                  Admin data
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 pt-4 mt-4 border-top border-secondary-subtle">
          <div className="text-secondary small">
            © {new Date().getFullYear()} Lumina Books — SEN418 mini project (frontend prototype).
          </div>
          <div className="text-secondary small">Istanbul • Remote-friendly • Mock data only</div>
        </div>
      </div>
    </footer>
  )
}

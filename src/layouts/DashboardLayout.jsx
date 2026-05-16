import { NavLink } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Overview', icon: 'bi-speedometer2' },
  { to: '/books', label: 'Browse books', icon: 'bi-book' },
  { to: '/cart', label: 'Shopping cart', icon: 'bi-cart3' },
  { to: '/orders', label: 'My orders', icon: 'bi-receipt' },
  { to: '/contact', label: 'Support', icon: 'bi-life-preserver' },
  { to: '/admin', label: 'Admin data (demo)', icon: 'bi-database' },
]

/**
 * Sidebar navigation for the business dashboard experience.
 */
export default function DashboardLayout({ children }) {
  return (
    <div className="container py-4 py-lg-5">
      <div className="row g-4">
        <div className="col-lg-3">
          <aside className="lb-sidebar card border-0 shadow-sm rounded-4 p-3 h-100">
            <div className="px-2 py-2 mb-2">
              <div className="text-uppercase small text-secondary fw-semibold ls-1">
                Workspace
              </div>
              <div className="h5 mb-0 mt-1">Dashboard</div>
            </div>
            <nav className="nav flex-column gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/dashboard'}
                  className={({ isActive }) =>
                    `lb-side-link nav-link rounded-3 d-flex align-items-center gap-2 ${
                      isActive ? 'active' : ''
                    }`
                  }
                >
                  <i className={`bi ${l.icon}`} aria-hidden />
                  <span>{l.label}</span>
                </NavLink>
              ))}
            </nav>
          </aside>
        </div>
        <div className="col-lg-9">{children}</div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const initial = { email: '', password: '' }

/**
 * Authentication UI (frontend-only): client-side validation + demo success path.
 */
export default function LoginPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  function validate(next = values) {
    const e = {}
    if (!next.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) e.email = 'Enter a valid email address.'
    if (!next.password) e.password = 'Password is required.'
    else if (next.password.length < 6) e.password = 'Use at least 6 characters (demo rule).'
    return e
  }

  function onSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    setTouched({ email: true, password: true })
    if (Object.keys(e).length) return
    navigate('/dashboard')
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-5">
          <div className="card border-0 shadow rounded-4 overflow-hidden">
            <div className="row g-0">
              <div className="col-md-5 d-none d-md-block lb-auth-panel p-4 text-white">
                <div className="h4 mt-2">Welcome back</div>
                <p className="text-white-50 small lh-lg mt-3">
                  Sign in to access your dashboard, orders, and personalized picks.
                </p>
                <div className="mt-4 small text-white-50">
                  <i className="bi bi-shield-check me-2" aria-hidden />
                  Demo only — no real authentication.
                </div>
              </div>
              <div className="col-md-7 p-4 p-lg-5">
                <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                  <div>
                    <h1 className="h3 mb-1">Login</h1>
                    <div className="text-secondary small">Use any valid-format credentials.</div>
                  </div>
                  <Link className="btn btn-sm btn-outline-secondary rounded-pill" to="/">
                    Home
                  </Link>
                </div>

                <form onSubmit={onSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={`form-control form-control-lg rounded-3 ${touched.email && errors.email ? 'is-invalid' : ''}`}
                      value={values.email}
                      onChange={(e) => setValues((s) => ({ ...s, email: e.target.value }))}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    />
                    <div className="invalid-feedback">{errors.email}</div>
                  </div>

                  <div className="mb-2">
                    <label className="form-label" htmlFor="password">
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      className={`form-control form-control-lg rounded-3 ${touched.password && errors.password ? 'is-invalid' : ''}`}
                      value={values.password}
                      onChange={(e) => setValues((s) => ({ ...s, password: e.target.value }))}
                      onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                    />
                    <div className="invalid-feedback">{errors.password}</div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-4">
                    <Link className="small" to="/register">
                      Create an account
                    </Link>
                    <button className="btn btn-primary btn-lg rounded-pill px-4" type="submit">
                      Continue
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

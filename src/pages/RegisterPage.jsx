import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const initial = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirm: '',
  address: '',
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  function validate(next = values) {
    const e = {}
    if (next.name.trim().length < 2) e.name = 'Please enter your full name.'
    if (!next.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) e.email = 'Enter a valid email address.'
    if (next.phone.trim().length < 8) e.phone = 'Enter a realistic phone number.'
    if (next.password.length < 8) e.password = 'Use at least 8 characters.'
    if (next.password !== next.confirm) e.confirm = 'Passwords must match.'
    if (next.address.trim().length < 8) e.address = 'Enter a complete shipping address.'
    return e
  }

  function onSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    setTouched({ name: true, email: true, phone: true, password: true, confirm: true, address: true })
    if (Object.keys(e).length) return
    navigate('/login')
  }

  const field = (key) => ({
    invalid: touched[key] && errors[key],
    feedback: errors[key],
  })

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-xl-9">
          <div className="card border-0 shadow rounded-4 overflow-hidden">
            <div className="row g-0">
              <div className="col-lg-4 d-none d-lg-block lb-auth-panel p-4 text-white">
                <div className="h4 mt-2">Join Lumina</div>
                <p className="text-white-50 small lh-lg mt-3">
                  Create a profile to track orders, save favorites, and speed through checkout in future
                  iterations.
                </p>
                <ul className="list-unstyled mt-4 small text-white-50 d-grid gap-2 mb-0">
                  <li>
                    <i className="bi bi-check2-circle me-2" aria-hidden />
                    Curated recommendations
                  </li>
                  <li>
                    <i className="bi bi-check2-circle me-2" aria-hidden />
                    Order history & invoices
                  </li>
                  <li>
                    <i className="bi bi-check2-circle me-2" aria-hidden />
                    Responsive dashboard widgets
                  </li>
                </ul>
              </div>
              <div className="col-lg-8 p-4 p-lg-5">
                <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                  <div>
                    <h1 className="h3 mb-1">Register</h1>
                    <div className="text-secondary small">All fields are validated locally for the prototype.</div>
                  </div>
                  <Link className="btn btn-sm btn-outline-secondary rounded-pill" to="/login">
                    Login
                  </Link>
                </div>

                <form onSubmit={onSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="name">
                        Full name
                      </label>
                      <input
                        id="name"
                        className={`form-control rounded-3 ${field('name').invalid ? 'is-invalid' : ''}`}
                        value={values.name}
                        onChange={(e) => setValues((s) => ({ ...s, name: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                      />
                      <div className="invalid-feedback">{field('name').feedback}</div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        className={`form-control rounded-3 ${field('email').invalid ? 'is-invalid' : ''}`}
                        value={values.email}
                        onChange={(e) => setValues((s) => ({ ...s, email: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      />
                      <div className="invalid-feedback">{field('email').feedback}</div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" htmlFor="phone">
                        Phone
                      </label>
                      <input
                        id="phone"
                        className={`form-control rounded-3 ${field('phone').invalid ? 'is-invalid' : ''}`}
                        value={values.phone}
                        onChange={(e) => setValues((s) => ({ ...s, phone: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                      />
                      <div className="invalid-feedback">{field('phone').feedback}</div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="address">
                        Address
                      </label>
                      <input
                        id="address"
                        className={`form-control rounded-3 ${field('address').invalid ? 'is-invalid' : ''}`}
                        value={values.address}
                        onChange={(e) => setValues((s) => ({ ...s, address: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, address: true }))}
                      />
                      <div className="invalid-feedback">{field('address').feedback}</div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" htmlFor="password">
                        Password
                      </label>
                      <input
                        id="password"
                        type="password"
                        className={`form-control rounded-3 ${field('password').invalid ? 'is-invalid' : ''}`}
                        value={values.password}
                        onChange={(e) => setValues((s) => ({ ...s, password: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                      />
                      <div className="invalid-feedback">{field('password').feedback}</div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="confirm">
                        Confirm password
                      </label>
                      <input
                        id="confirm"
                        type="password"
                        className={`form-control rounded-3 ${field('confirm').invalid ? 'is-invalid' : ''}`}
                        value={values.confirm}
                        onChange={(e) => setValues((s) => ({ ...s, confirm: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
                      />
                      <div className="invalid-feedback">{field('confirm').feedback}</div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-4">
                    <Link className="small" to="/">
                      Back to storefront
                    </Link>
                    <button className="btn btn-primary btn-lg rounded-pill px-4" type="submit">
                      Create account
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

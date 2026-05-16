import { useState } from 'react'
import { Link } from 'react-router-dom'

const initial = { name: '', email: '', topic: 'orders', message: '' }

export default function ContactPage() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [sent, setSent] = useState(false)

  function validate(next = values) {
    const e = {}
    if (next.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!next.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) e.email = 'Enter a valid email address.'
    if (next.message.trim().length < 12) e.message = 'Please write at least 12 characters.'
    return e
  }

  function onSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    setTouched({ name: true, email: true, topic: true, message: true })
    if (Object.keys(e).length) return
    setSent(true)
  }

  const field = (key) => ({
    invalid: touched[key] && errors[key],
    feedback: errors[key],
  })

  return (
    <div className="container py-4 py-lg-5">
      <div className="row g-4 g-lg-5 align-items-start">
        <div className="col-lg-5">
          <div className="text-uppercase small text-secondary fw-semibold">Support</div>
          <h1 className="h2 mt-1">Contact</h1>
          <p className="text-secondary lh-lg">
            This page demonstrates a business-style inquiry form with validation states, accessible labels, and a calm
            layout suitable for corporate storefronts.
          </p>

          <div className="card border-0 shadow-sm rounded-4 p-4 mt-4">
            <div className="d-flex gap-3">
              <div className="lb-icon-bubble text-bg-primary">
                <i className="bi bi-headset" aria-hidden />
              </div>
              <div>
                <div className="fw-semibold">Student-friendly hours</div>
                <div className="text-secondary small">Mon–Fri, 09:00–17:00 (mock)</div>
              </div>
            </div>
            <hr />
            <div className="d-grid gap-2 small text-secondary">
              <div>
                <span className="text-body fw-semibold">Email:</span> support@luminabooks.example
              </div>
              <div>
                <span className="text-body fw-semibold">Phone:</span> +90 (212) 555 0142
              </div>
              <div>
                <span className="text-body fw-semibold">HQ:</span> Karaköy, Istanbul
              </div>
            </div>
            <Link className="btn btn-outline-primary rounded-pill mt-3" to="/admin">
              View admin tables
            </Link>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card border-0 shadow rounded-4">
            <div className="card-body p-4 p-lg-5">
              {sent ? (
                <div className="text-center py-4">
                  <div className="display-6 text-success">
                    <i className="bi bi-check-circle" aria-hidden />
                  </div>
                  <div className="h4 mt-3">Message recorded (demo)</div>
                  <p className="text-secondary mb-0">
                    In a real system this would POST to an API. Here, validation passed and the UI confirms receipt.
                  </p>
                  <button type="button" className="btn btn-primary rounded-pill mt-4" onClick={() => {
                    setSent(false)
                    setValues(initial)
                    setTouched({})
                    setErrors({})
                  }}>
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="cname">
                        Name
                      </label>
                      <input
                        id="cname"
                        className={`form-control form-control-lg rounded-4 ${field('name').invalid ? 'is-invalid' : ''}`}
                        value={values.name}
                        onChange={(e) => setValues((s) => ({ ...s, name: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                      />
                      <div className="invalid-feedback">{field('name').feedback}</div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="cemail">
                        Email
                      </label>
                      <input
                        id="cemail"
                        type="email"
                        className={`form-control form-control-lg rounded-4 ${field('email').invalid ? 'is-invalid' : ''}`}
                        value={values.email}
                        onChange={(e) => setValues((s) => ({ ...s, email: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      />
                      <div className="invalid-feedback">{field('email').feedback}</div>
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="topic">
                        Topic
                      </label>
                      <select
                        id="topic"
                        className="form-select form-select-lg rounded-4"
                        value={values.topic}
                        onChange={(e) => setValues((s) => ({ ...s, topic: e.target.value }))}
                      >
                        <option value="orders">Orders & shipping</option>
                        <option value="returns">Returns</option>
                        <option value="bulk">Bulk / institutional sales</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="cmsg">
                        Message
                      </label>
                      <textarea
                        id="cmsg"
                        rows={6}
                        className={`form-control rounded-4 ${field('message').invalid ? 'is-invalid' : ''}`}
                        value={values.message}
                        onChange={(e) => setValues((s) => ({ ...s, message: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                      />
                      <div className="invalid-feedback">{field('message').feedback}</div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-end mt-4">
                    <button className="btn btn-primary btn-lg rounded-pill px-4" type="submit">
                      Submit inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

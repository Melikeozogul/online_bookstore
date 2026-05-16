import { Link } from 'react-router-dom'
import {
  bestSellerBookIds,
  books,
  categories,
  featuredBookIds,
  testimonials,
} from '../data/mockData.js'
import { getAverageRating } from '../data/helpers.js'
import BookCard from '../components/BookCard.jsx'
import StarRating from '../components/StarRating.jsx'

function bookByIds(ids) {
  return ids.map((id) => books.find((b) => b.book_id === id)).filter(Boolean)
}

export default function HomePage() {
  const featured = bookByIds(featuredBookIds)
  const best = bookByIds(bestSellerBookIds)

  return (
    <div>
      {/* Hero */}
      <section className="lb-hero text-white">
        <div className="container py-5">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-lg-6">
              <div className="lb-kicker text-warning mb-2">SEN418 • Business web prototype</div>
              <h1 className="display-5 fw-semibold lh-sm">
                A bookstore experience designed for clarity, trust, and calm commerce.
              </h1>
              <p className="lead text-white-50 mt-3 mb-4">
                Browse a realistic catalog, explore dashboards, and walk through checkout flows — all powered by
                structured mock data and responsive UI patterns.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-2">
                <Link className="btn btn-warning text-dark btn-lg rounded-pill px-4 fw-semibold" to="/books">
                  Shop books
                </Link>
                <Link className="btn btn-outline-light btn-lg rounded-pill px-4" to="/dashboard">
                  Open dashboard
                </Link>
              </div>
              <div className="d-flex flex-wrap gap-3 mt-4 text-white-50 small">
                <span>
                  <i className="bi bi-truck me-1" aria-hidden />
                  Fast shipping UI
                </span>
                <span>
                  <i className="bi bi-stars me-1" aria-hidden />
                  Curated lists
                </span>
                <span>
                  <i className="bi bi-phone me-1" aria-hidden />
                  Mobile-first layout
                </span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="lb-hero-card card border-0 shadow-lg rounded-4 overflow-hidden">
                <div className="row g-0">
                  <div className="col-sm-6">
                    <div className="ratio ratio-3x4">
                      <img
                        src="https://picsum.photos/seed/luminahero/900/1200"
                        alt=""
                        className="object-fit-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="col-sm-6 bg-body text-body p-4 d-flex flex-column">
                    <div className="text-secondary small">Spotlight</div>
                    <div className="h4 mt-2">This week’s read</div>
                    <div className="mt-2 fw-semibold">{books[0]?.title}</div>
                    <div className="text-secondary small">{books[0]?.author}</div>
                    <div className="mt-3">
                      <StarRating value={getAverageRating(books[0].book_id) ?? 4.8} />
                    </div>
                    <div className="mt-auto pt-4 d-grid gap-2">
                      <Link className="btn btn-primary rounded-pill" to={`/books/${books[0]?.book_id}`}>
                        View details
                      </Link>
                      <Link className="btn btn-outline-secondary rounded-pill" to="/cart">
                        Go to cart
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-5 bg-body-secondary border-bottom border-top">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end gap-3 mb-4">
            <div>
              <div className="text-uppercase small text-secondary fw-semibold">Featured</div>
              <h2 className="h3 mb-0 mt-1">Hand-picked titles for deep work weekends</h2>
            </div>
            <Link className="btn btn-outline-primary rounded-pill" to="/books">
              View all
            </Link>
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
            {featured.map((b) => (
              <div key={b.book_id} className="col">
                <BookCard book={b} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-5">
        <div className="container">
          <div className="text-uppercase small text-secondary fw-semibold">Categories</div>
          <h2 className="h3 mb-4 mt-1">Shop by department</h2>
          <div className="row g-3 g-lg-4">
            {categories.map((c) => (
              <div key={c.category_id} className="col-md-6 col-xl-4">
                <Link
                  to={`/books?category=${c.category_id}`}
                  className="text-decoration-none text-body lb-tile card border-0 shadow-sm rounded-4 p-4 h-100"
                >
                  <div className="d-flex justify-content-between align-items-start gap-3">
                    <div>
                      <div className="h5 mb-2">{c.category_name}</div>
                      <div className="text-secondary small lh-lg">{c.description}</div>
                    </div>
                    <span className="lb-icon-bubble">
                      <i className="bi bi-arrow-up-right" aria-hidden />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="py-5 bg-body-secondary border-top">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end gap-3 mb-4">
            <div>
              <div className="text-uppercase small text-secondary fw-semibold">Best sellers</div>
              <h2 className="h3 mb-0 mt-1">Titles teams and readers keep reordering</h2>
            </div>
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
            {best.map((b) => (
              <div key={b.book_id} className="col">
                <BookCard book={b} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5">
        <div className="container">
          <div className="text-uppercase small text-secondary fw-semibold">Testimonials</div>
          <h2 className="h3 mb-4 mt-1">Trusted by readers and organizers</h2>
          <div className="row g-4">
            {testimonials.map((t) => (
              <div key={t.id} className="col-lg-4">
                <figure className="card border-0 shadow-sm rounded-4 h-100 p-4">
                  <blockquote className="blockquote mb-3">“{t.quote}”</blockquote>
                  <figcaption className="blockquote-footer mb-0">
                    <span className="fw-semibold text-body">{t.name}</span>
                    <span className="text-secondary"> — {t.role}</span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  getAverageRating,
  getBookById,
  getCategoryById,
  getReviewsForBook,
  getUserById,
} from '../data/helpers.js'
import { useCart } from '../context/useCart.js'
import { formatMoney } from '../utils/format.js'
import StarRating from '../components/StarRating.jsx'

export default function BookDetailsPage() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const book = getBookById(bookId)
  const [qty, setQty] = useState(1)

  const category = book ? getCategoryById(book.category_id) : null
  const rating = book ? getAverageRating(book.book_id) : null

  const reviewRows = useMemo(() => {
    if (!book) return []
    const revs = getReviewsForBook(book.book_id)
    return revs
      .slice()
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .map((r) => ({ ...r, user: getUserById(r.user_id) }))
  }, [book])

  if (!book) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning rounded-4 border-0 shadow-sm">
          Book not found. <Link to="/books">Return to catalog</Link>.
        </div>
      </div>
    )
  }

  return (
    <div className="container py-4 py-lg-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/books">Books</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {book.title}
          </li>
        </ol>
      </nav>

      <div className="row g-4 g-lg-5 align-items-start">
        <div className="col-lg-5">
          <div className="card border-0 shadow rounded-4 overflow-hidden">
            <div className="ratio ratio-2x3 bg-body-secondary">
              <img src={book.cover_image} alt="" className="object-fit-cover" />
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <span className="badge rounded-pill text-bg-light border">{category?.category_name}</span>
            <span className="text-secondary small">ISBN {book.isbn}</span>
          </div>
          <h1 className="display-6 fw-semibold mt-3">{book.title}</h1>
          <div className="text-secondary lead">{book.author}</div>
          <div className="d-flex flex-wrap align-items-center gap-3 mt-3">
            {rating != null ? <StarRating value={rating} size="lg" /> : <span className="text-secondary">No reviews yet</span>}
            <span className="text-secondary small">{book.published_year} • {book.publisher}</span>
          </div>

          <div className="display-6 fw-semibold mt-4">{formatMoney(book.price)}</div>
          <div className="text-secondary small mt-2">
            Stock on hand: <span className="text-body fw-semibold">{book.stock}</span> units (mock inventory)
          </div>

          <p className="mt-4 mb-0 lh-lg text-secondary">{book.description}</p>

          <div className="card border-0 shadow-sm rounded-4 p-4 mt-4">
            <div className="row g-3 align-items-end">
              <div className="col-sm-4">
                <label className="form-label" htmlFor="qty">
                  Quantity
                </label>
                <input
                  id="qty"
                  type="number"
                  min={1}
                  max={Math.max(1, book.stock)}
                  className="form-control form-control-lg rounded-4"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Math.min(book.stock, Number(e.target.value) || 1)))}
                />
              </div>
              <div className="col-sm-8 d-grid gap-2 d-sm-flex">
                <button
                  type="button"
                  className="btn btn-primary btn-lg rounded-pill px-4 flex-grow-1"
                  onClick={() => addToCart(book.book_id, qty)}
                >
                  <i className="bi bi-cart-plus me-2" aria-hidden />
                  Add to cart
                </button>
                <button type="button" className="btn btn-outline-secondary btn-lg rounded-pill px-4" onClick={() => navigate('/cart')}>
                  View cart
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h4 mb-0">Reviews</h2>
              <span className="text-secondary small">{reviewRows.length} total</span>
            </div>
            {reviewRows.length ? (
              <div className="vstack gap-3">
                {reviewRows.map((r) => (
                  <div key={r.review_id} className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between gap-3 flex-wrap">
                        <div className="fw-semibold">{r.user?.name ?? 'Reader'}</div>
                        <StarRating value={r.rating} showNumber={false} size="sm" />
                      </div>
                      <div className="text-secondary mt-2">{r.comment}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-secondary">No reviews for this title yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

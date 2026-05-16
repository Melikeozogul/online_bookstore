import { Link } from 'react-router-dom'
import { getAverageRating, getCategoryById } from '../data/helpers.js'
import { useCart } from '../context/useCart.js'
import { formatMoney } from '../utils/format.js'
import StarRating from './StarRating.jsx'

export default function BookCard({ book }) {
  const { addToCart } = useCart()
  const category = getCategoryById(book.category_id)
  const rating = getAverageRating(book.book_id)

  return (
    <div className="card h-100 border-0 shadow-sm lb-card-hover rounded-4 overflow-hidden">
      <Link to={`/books/${book.book_id}`} className="ratio ratio-2x3 lb-cover-link bg-body-secondary">
        <img
          src={book.cover_image}
          alt=""
          className="object-fit-cover"
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <span className="badge rounded-pill text-bg-light border">{category?.category_name ?? 'Book'}</span>
          <span className="small text-secondary">{book.published_year}</span>
        </div>
        <Link className="stretched-link text-decoration-none text-body" to={`/books/${book.book_id}`}>
          <h3 className="h5 card-title mb-1">{book.title}</h3>
        </Link>
        <div className="text-secondary small mb-2">{book.author}</div>
        <div className="mb-3">
          {rating != null ? (
            <StarRating value={rating} size="sm" />
          ) : (
            <span className="text-secondary small">No reviews yet</span>
          )}
        </div>
        <div className="mt-auto d-flex align-items-center justify-content-between gap-2">
          <div className="fw-semibold">{formatMoney(book.price)}</div>
          <button
            type="button"
            className="btn btn-primary rounded-pill btn-sm px-3 position-relative z-2"
            onClick={(e) => {
              e.preventDefault()
              addToCart(book.book_id, 1)
            }}
          >
            <i className="bi bi-cart-plus me-1" aria-hidden />
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

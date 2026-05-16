import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { books, categories } from '../data/mockData.js'
import BookCard from '../components/BookCard.jsx'

export default function BooksPage() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')

  const categoryId = useMemo(() => {
    const raw = params.get('category')
    if (!raw) return 0
    const n = Number(raw)
    return Number.isFinite(n) && n > 0 ? n : 0
  }, [params])

  function setCategoryId(nextId) {
    const next = Number(nextId) || 0
    setParams(
      (prev) => {
        const p = new URLSearchParams(prev)
        if (!next) p.delete('category')
        else p.set('category', String(next))
        return p
      },
      { replace: true },
    )
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return books.filter((b) => {
      const catOk = categoryId ? b.category_id === categoryId : true
      if (!catOk) return false
      if (!q) return true
      const hay = `${b.title} ${b.author} ${b.publisher} ${b.isbn}`.toLowerCase()
      return hay.includes(q)
    })
  }, [query, categoryId])

  return (
    <div className="container py-4 py-lg-5">
      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-start align-items-lg-end gap-3 mb-4">
        <div>
          <div className="text-uppercase small text-secondary fw-semibold">Catalog</div>
          <h1 className="h2 mb-0 mt-1">Books</h1>
          <p className="text-secondary mt-2 mb-0">
            Search across titles and metadata, filter by category, and add items to the cart.
          </p>
        </div>
        <div className="text-secondary small">
          Showing <span className="text-body fw-semibold">{filtered.length}</span> of{' '}
          <span className="text-body fw-semibold">{books.length}</span>
        </div>
      </div>

      <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-lg-6">
            <label className="form-label" htmlFor="q">
              Search
            </label>
            <div className="input-group input-group-lg rounded-4 overflow-hidden border">
              <span className="input-group-text bg-body-secondary border-0">
                <i className="bi bi-search" aria-hidden />
              </span>
              <input
                id="q"
                className="form-control border-0"
                placeholder="Try “strategy”, “quantum”, or an author name…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="col-lg-4">
            <label className="form-label" htmlFor="cat">
              Category
            </label>
            <select
              id="cat"
              className="form-select form-select-lg rounded-4"
              value={categoryId}
              onChange={(e) => setCategoryId(Number(e.target.value))}
            >
              <option value={0}>All categories</option>
              {categories.map((c) => (
                <option key={c.category_id} value={c.category_id}>
                  {c.category_name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-lg-2 d-grid">
            <button type="button" className="btn btn-outline-secondary btn-lg rounded-4" onClick={() => {
              setQuery('')
              setCategoryId(0)
            }}>
              Reset
            </button>
          </div>
        </div>
        <div className="d-flex flex-wrap gap-2 mt-3">
          {categories.map((c) => (
            <button
              key={c.category_id}
              type="button"
              className={`btn btn-sm rounded-pill ${categoryId === c.category_id ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setCategoryId(c.category_id)}
            >
              {c.category_name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length ? (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          {filtered.map((b) => (
            <div key={b.book_id} className="col">
              <BookCard book={b} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <div className="display-6 text-secondary">
            <i className="bi bi-inboxes" aria-hidden />
          </div>
          <div className="h4 mt-3">No matches</div>
          <p className="text-secondary mb-0">Try a broader search term or clear the category filter.</p>
        </div>
      )}

      <div className="alert alert-light border rounded-4 mt-5 mb-0 small text-secondary">
        <span className="fw-semibold text-body">Tip:</span> ratings are derived from the <code>REVIEWS</code> mock
        entity via <code>book_id</code> joins (see <code>src/data/helpers.js</code>).
      </div>
    </div>
  )
}

import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart.js'
import { formatMoney } from '../utils/format.js'

export default function CartPage() {
  const { enriched, setQuantity, removeFromCart, cartTotal, clearCart } = useCart()
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [paymentRecorded, setPaymentRecorded] = useState(false)

  const checkoutComplete = paymentRecorded && enriched.length === 0

  const handleCheckout = useCallback(() => {
    setShowSuccessModal(true)
    setPaymentRecorded(true)
    clearCart()
  }, [clearCart])

  const closeSuccessModal = useCallback(() => {
    setShowSuccessModal(false)
  }, [])

  useEffect(() => {
    if (!showSuccessModal) return undefined

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeSuccessModal()
    }
    document.body.classList.add('lb-modal-open')
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.classList.remove('lb-modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [showSuccessModal, closeSuccessModal])

  const canCheckout = enriched.length > 0 && !checkoutComplete

  return (
    <div className="container py-4 py-lg-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <div className="text-uppercase small text-secondary fw-semibold">Checkout</div>
          <h1 className="h2 mb-0 mt-1">Shopping cart</h1>
          <p className="text-secondary mt-2 mb-0">Update quantities, remove lines, and review totals.</p>
        </div>
        <div className="d-flex gap-2">
          <button type="button" className="btn btn-outline-secondary rounded-pill" onClick={clearCart} disabled={!enriched.length}>
            Clear
          </button>
          <Link className="btn btn-outline-primary rounded-pill" to="/books">
            Continue shopping
          </Link>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-0">
              {enriched.length ? (
                <div className="table-responsive">
                  <table className="table align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Product</th>
                        <th className="text-end" style={{ minWidth: 140 }}>
                          Price
                        </th>
                        <th className="text-end" style={{ minWidth: 160 }}>
                          Qty
                        </th>
                        <th className="text-end">Subtotal</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {enriched.map((row) => (
                        <tr key={row.book_id}>
                          <td>
                            <div className="d-flex gap-3 align-items-center">
                              <div className="ratio ratio-3x4 lb-cart-thumb rounded-3 overflow-hidden bg-body-secondary">
                                <img src={row.book.cover_image} alt="" className="object-fit-cover" loading="lazy" />
                              </div>
                              <div className="min-w-0">
                                <div className="fw-semibold text-truncate">{row.book.title}</div>
                                <div className="text-secondary small text-truncate">{row.book.author}</div>
                                <Link className="small" to={`/books/${row.book_id}`}>
                                  View details
                                </Link>
                              </div>
                            </div>
                          </td>
                          <td className="text-end text-secondary">{formatMoney(row.book.price)}</td>
                          <td className="text-end">
                            <input
                              type="number"
                              min={1}
                              max={Math.max(1, row.book.stock)}
                              className="form-control ms-auto rounded-3 lb-qty-input"
                              value={row.quantity}
                              onChange={(e) => setQuantity(row.book_id, Number(e.target.value))}
                            />
                          </td>
                          <td className="text-end fw-semibold">{formatMoney(row.lineTotal)}</td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger rounded-pill"
                              onClick={() => removeFromCart(row.book_id)}
                              aria-label={`Remove ${row.book.title}`}
                            >
                              <i className="bi bi-trash" aria-hidden />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-5 text-center">
                  <div className="display-6 text-secondary">
                    <i className="bi bi-cart-x" aria-hidden />
                  </div>
                  <div className="h4 mt-3">Your cart is empty</div>
                  <p className="text-secondary mb-4">Add a few titles from the catalog to see this table populate.</p>
                  <Link className="btn btn-primary rounded-pill px-4" to="/books">
                    Browse books
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow rounded-4 p-4 lb-total-card">
            <div className="h5 mb-3">Order summary</div>
            <div className="d-flex justify-content-between text-secondary">
              <span>Subtotal</span>
              <span className="text-body fw-semibold">{formatMoney(cartTotal)}</span>
            </div>
            <div className="d-flex justify-content-between text-secondary mt-2">
              <span>Shipping</span>
              <span className="text-body fw-semibold">Mock</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between align-items-baseline">
              <span className="h5 mb-0">Total</span>
              <span className="display-6 fw-semibold">{formatMoney(cartTotal)}</span>
            </div>
            <button
              type="button"
              className="btn btn-warning text-dark w-100 btn-lg rounded-pill mt-3 fw-semibold"
              disabled={!canCheckout}
              onClick={handleCheckout}
            >
              {checkoutComplete ? (
                <>
                  <i className="bi bi-check2-circle me-2" aria-hidden />
                  Payment complete
                </>
              ) : (
                'Complete Payment'
              )}
            </button>
            <div className="text-secondary small mt-3 mb-0">
              {checkoutComplete
                ? 'Thank you — this was a simulated checkout with no real payment.'
                : 'This prototype stops at the cart — no payment processing is implemented.'}
            </div>
          </div>
        </div>
      </div>

      {showSuccessModal ? (
        <div className="lb-checkout-backdrop" role="presentation" onClick={closeSuccessModal}>
          <div
            className="lb-checkout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-success-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lb-checkout-success-icon" aria-hidden>
              <i className="bi bi-check-lg" />
            </div>
            <h2 id="checkout-success-title" className="h4 mb-2">
              Payment received successfully.
            </h2>
            <p className="text-secondary mb-4">
              Your order has been recorded in this demo. No payment was charged.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
              <Link className="btn btn-primary rounded-pill px-4" to="/books" onClick={closeSuccessModal}>
                Continue shopping
              </Link>
              <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={closeSuccessModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

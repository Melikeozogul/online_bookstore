import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout.jsx'
import {
  CURRENT_USER_ID,
  books,
  favoriteBookIdsForCurrentUser,
  orders as allOrders,
} from '../data/mockData.js'
import { enrichOrderItem, getOrderItemsForOrder, getUserById } from '../data/helpers.js'
import { useCart } from '../context/useCart.js'
import { formatDateTime, formatMoney } from '../utils/format.js'
import OrderStatusBadge from '../components/OrderStatusBadge.jsx'

export default function DashboardPage() {
  const user = getUserById(CURRENT_USER_ID)
  const { cartCount, cartTotal, enriched } = useCart()

  const myOrders = useMemo(
    () => allOrders.filter((o) => o.user_id === CURRENT_USER_ID).sort((a, b) => new Date(b.order_date) - new Date(a.order_date)),
    [],
  )

  const totalSpent = useMemo(() => myOrders.reduce((acc, o) => acc + o.total_price, 0), [myOrders])

  const recent = myOrders.slice(0, 4)

  const favorites = useMemo(
    () => favoriteBookIdsForCurrentUser.map((id) => books.find((b) => b.book_id === id)).filter(Boolean),
    [],
  )

  const stats = [
    {
      title: 'Open orders',
      value: String(myOrders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length),
      hint: 'Processing + shipped',
      icon: 'bi-box-seam',
      tone: 'primary',
    },
    {
      title: 'Lifetime spend',
      value: formatMoney(totalSpent),
      hint: 'Mock order history',
      icon: 'bi-credit-card',
      tone: 'warning',
    },
    {
      title: 'Cart items',
      value: String(cartCount),
      hint: formatMoney(cartTotal),
      icon: 'bi-cart3',
      tone: 'success',
    },
    {
      title: 'Saved picks',
      value: String(favorites.length),
      hint: 'Favorite books widget',
      icon: 'bi-bookmark-heart',
      tone: 'info',
    },
  ]

  return (
    <DashboardLayout>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <div className="text-uppercase small text-secondary fw-semibold">Overview</div>
          <h1 className="h3 mb-0 mt-1">Business dashboard</h1>
          <div className="text-secondary mt-2">
            Snapshot for <span className="text-body fw-semibold">{user?.name ?? 'Customer'}</span> — mock data only.
          </div>
        </div>
        <Link className="btn btn-primary rounded-pill px-4" to="/books">
          <i className="bi bi-plus-lg me-2" aria-hidden />
          Add books
        </Link>
      </div>

      <div className="row g-3 mb-4">
        {stats.map((s) => (
          <div key={s.title} className="col-sm-6 col-xl-3">
            <div className="card border-0 shadow-sm rounded-4 p-4 h-100 lb-stat-card">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="text-secondary small">{s.title}</div>
                  <div className="display-6 fw-semibold mt-2">{s.value}</div>
                  <div className="text-secondary small mt-2">{s.hint}</div>
                </div>
                <div className={`lb-stat-icon text-bg-${s.tone}`}>
                  <i className={`bi ${s.icon}`} aria-hidden />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-xl-8">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="h5 mb-0">Recent orders</div>
                <Link className="btn btn-sm btn-outline-primary rounded-pill" to="/orders">
                  View all
                </Link>
              </div>
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Order</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th className="text-end">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent.map((o) => (
                      <tr key={o.order_id}>
                        <td className="fw-semibold">#{o.order_id}</td>
                        <td className="text-secondary small">{formatDateTime(o.order_date)}</td>
                        <td>
                          <OrderStatusBadge status={o.status} />
                        </td>
                        <td className="text-end fw-semibold">{formatMoney(o.total_price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm rounded-4 mt-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="h5 mb-0">Favorite books</div>
                <Link className="btn btn-sm btn-outline-secondary rounded-pill" to="/books">
                  Browse
                </Link>
              </div>
              <div className="row g-3">
                {favorites.map((b) => (
                  <div key={b.book_id} className="col-md-6">
                    <div className="border rounded-4 p-3 d-flex gap-3 align-items-center lb-mini-book">
                      <div className="ratio ratio-3x4 lb-mini-cover rounded-3 overflow-hidden bg-body-secondary">
                        <img src={b.cover_image} alt="" className="object-fit-cover" loading="lazy" />
                      </div>
                      <div className="min-w-0">
                        <div className="fw-semibold text-truncate">{b.title}</div>
                        <div className="text-secondary small text-truncate">{b.author}</div>
                        <div className="d-flex gap-2 mt-2">
                          <Link className="btn btn-sm btn-primary rounded-pill" to={`/books/${b.book_id}`}>
                            Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3">
                <div className="lb-avatar rounded-circle bg-body-secondary d-grid place-items-center">
                  <i className="bi bi-person-fill fs-3 text-secondary" aria-hidden />
                </div>
                <div className="min-w-0">
                  <div className="h5 mb-1 text-truncate">{user?.name}</div>
                  <div className="text-secondary small text-truncate">{user?.email}</div>
                  <div className="mt-2">
                    <span className="badge rounded-pill text-bg-light border text-capitalize">{user?.role}</span>
                  </div>
                </div>
              </div>
              <hr />
              <dl className="row small mb-0">
                <dt className="col-4 text-secondary">Phone</dt>
                <dd className="col-8">{user?.phone}</dd>
                <dt className="col-4 text-secondary">Address</dt>
                <dd className="col-8">{user?.address}</dd>
                <dt className="col-4 text-secondary">Member since</dt>
                <dd className="col-8">{user?.created_at ? formatDateTime(user.created_at) : '—'}</dd>
              </dl>
              <div className="d-grid gap-2 mt-3">
                <Link className="btn btn-outline-primary rounded-pill" to="/cart">
                  Review cart ({cartCount})
                </Link>
                <Link className="btn btn-outline-secondary rounded-pill" to="/orders">
                  Order history
                </Link>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="h6 mb-3">Cart preview</div>
              {enriched.length ? (
                <ul className="list-unstyled d-grid gap-2 mb-0">
                  {enriched.slice(0, 4).map((row) => (
                    <li key={row.book_id} className="d-flex justify-content-between gap-2 small">
                      <span className="text-truncate">{row.book.title}</span>
                      <span className="text-secondary text-nowrap">×{row.quantity}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-secondary small">Your cart is empty — add a title from the catalog.</div>
              )}
            </div>
          </div>

          <div className="card border-0 shadow-sm rounded-4 mt-4">
            <div className="card-body p-4">
              <div className="h6 mb-2">Latest order lines</div>
              <div className="text-secondary small mb-3">Joined mock entities: ORDERS + ORDER_ITEMS + BOOKS</div>
              <div className="vstack gap-2">
                {recent[0]
                  ? getOrderItemsForOrder(recent[0].order_id).map((it) => {
                      const row = enrichOrderItem(it)
                      return (
                        <div key={it.order_item_id} className="d-flex justify-content-between gap-2 small">
                          <span className="text-truncate">{row.book?.title ?? 'Book'}</span>
                          <span className="text-nowrap text-secondary">{formatMoney(it.subtotal)}</span>
                        </div>
                      )
                    })
                  : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

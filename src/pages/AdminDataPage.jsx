import { books, categories, orderItems, orders, users } from '../data/mockData.js'
import { formatDateTime, formatMoney } from '../utils/format.js'

/**
 * Admin-style read-only data console: demonstrates normalized entities as Bootstrap tables.
 */
export default function AdminDataPage() {
  return (
    <div className="container py-4 py-lg-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <div className="text-uppercase small text-secondary fw-semibold">Operations</div>
          <h1 className="h2 mb-0 mt-1">Admin data display</h1>
          <p className="text-secondary mt-2 mb-0">
            Read-only tables for <code>USERS</code>, <code>ORDERS</code>, and <code>BOOKS</code> (plus reference rows
            for categories and order line items).
          </p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">USERS</h2>
                <span className="badge text-bg-light border rounded-pill">{users.length} rows</span>
              </div>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle mb-0 small">
                  <thead className="table-light">
                    <tr>
                      <th>user_id</th>
                      <th>name</th>
                      <th>email</th>
                      <th>phone</th>
                      <th>role</th>
                      <th>created_at</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.user_id}>
                        <td className="fw-semibold">{u.user_id}</td>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td className="text-secondary">{u.phone}</td>
                        <td className="text-capitalize">{u.role}</td>
                        <td className="text-secondary">{formatDateTime(u.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">ORDERS</h2>
                <span className="badge text-bg-light border rounded-pill">{orders.length} rows</span>
              </div>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle mb-0 small">
                  <thead className="table-light">
                    <tr>
                      <th>order_id</th>
                      <th>user_id</th>
                      <th>order_date</th>
                      <th>status</th>
                      <th className="text-end">total_price</th>
                      <th>payment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.order_id}>
                        <td className="fw-semibold">{o.order_id}</td>
                        <td>{o.user_id}</td>
                        <td className="text-secondary">{formatDateTime(o.order_date)}</td>
                        <td className="text-capitalize">{o.status}</td>
                        <td className="text-end fw-semibold">{formatMoney(o.total_price)}</td>
                        <td className="text-secondary">
                          <span className="text-capitalize">{o.payment_method.replace('_', ' ')}</span>
                          <span className="text-secondary"> / </span>
                          <span className="text-capitalize">{o.payment_status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">ORDER_ITEMS</h2>
                <span className="badge text-bg-light border rounded-pill">{orderItems.length} rows</span>
              </div>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle mb-0 small">
                  <thead className="table-light">
                    <tr>
                      <th>order_item_id</th>
                      <th>order_id</th>
                      <th>book_id</th>
                      <th className="text-end">quantity</th>
                      <th className="text-end">unit_price</th>
                      <th className="text-end">subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderItems.map((i) => (
                      <tr key={i.order_item_id}>
                        <td className="fw-semibold">{i.order_item_id}</td>
                        <td>{i.order_id}</td>
                        <td>{i.book_id}</td>
                        <td className="text-end">{i.quantity}</td>
                        <td className="text-end">{formatMoney(i.unit_price)}</td>
                        <td className="text-end fw-semibold">{formatMoney(i.subtotal)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">BOOKS</h2>
                <span className="badge text-bg-light border rounded-pill">{books.length} rows</span>
              </div>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle mb-0 small">
                  <thead className="table-light">
                    <tr>
                      <th>book_id</th>
                      <th>category_id</th>
                      <th>title</th>
                      <th>author</th>
                      <th className="text-end">price</th>
                      <th className="text-end">stock</th>
                      <th>isbn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((b) => (
                      <tr key={b.book_id}>
                        <td className="fw-semibold">{b.book_id}</td>
                        <td>{b.category_id}</td>
                        <td>{b.title}</td>
                        <td className="text-secondary">{b.author}</td>
                        <td className="text-end">{formatMoney(b.price)}</td>
                        <td className="text-end">{b.stock}</td>
                        <td className="text-secondary">{b.isbn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">CATEGORIES</h2>
                <span className="badge text-bg-light border rounded-pill">{categories.length} rows</span>
              </div>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle mb-0 small">
                  <thead className="table-light">
                    <tr>
                      <th>category_id</th>
                      <th>category_name</th>
                      <th>description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((c) => (
                      <tr key={c.category_id}>
                        <td className="fw-semibold">{c.category_id}</td>
                        <td>{c.category_name}</td>
                        <td className="text-secondary">{c.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

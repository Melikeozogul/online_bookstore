import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { CURRENT_USER_ID } from '../data/mockData.js'
import { enrichOrderItem, getOrderItemsForOrder, getOrdersForUser } from '../data/helpers.js'
import { formatDateTime, formatMoney } from '../utils/format.js'
import OrderStatusBadge from '../components/OrderStatusBadge.jsx'

export default function OrdersPage() {
  const rows = useMemo(() => getOrdersForUser(CURRENT_USER_ID), [])

  return (
    <div className="container py-4 py-lg-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <div className="text-uppercase small text-secondary fw-semibold">Account</div>
          <h1 className="h2 mb-0 mt-1">Orders</h1>
          <p className="text-secondary mt-2 mb-0">
            Order history for the mock user <span className="text-body fw-semibold">user_id = {CURRENT_USER_ID}</span>.
          </p>
        </div>
        <Link className="btn btn-primary rounded-pill px-4" to="/books">
          Place another order
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Order</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th className="text-end">Total</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o) => (
                  <tr key={o.order_id}>
                    <td className="fw-semibold">#{o.order_id}</td>
                    <td className="text-secondary small">{formatDateTime(o.order_date)}</td>
                    <td>
                      <OrderStatusBadge status={o.status} />
                    </td>
                    <td className="small">
                      <div className="text-capitalize">{o.payment_method.replace('_', ' ')}</div>
                      <div className="text-secondary text-capitalize">{o.payment_status}</div>
                    </td>
                    <td className="text-end fw-semibold">{formatMoney(o.total_price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-1">
        {rows.slice(0, 2).map((o) => (
          <div key={`d-${o.order_id}`} className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start gap-3">
                  <div>
                    <div className="text-secondary small">Order detail</div>
                    <div className="h5 mb-0">#{o.order_id}</div>
                  </div>
                  <OrderStatusBadge status={o.status} />
                </div>
                <div className="text-secondary small mt-3">{o.shipping_address}</div>
                <hr />
                <div className="table-responsive">
                  <table className="table table-sm mb-0">
                    <thead>
                      <tr className="text-secondary small">
                        <th>Item</th>
                        <th className="text-end">Qty</th>
                        <th className="text-end">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getOrderItemsForOrder(o.order_id).map((it) => {
                        const row = enrichOrderItem(it)
                        return (
                          <tr key={it.order_item_id}>
                            <td className="text-truncate" style={{ maxWidth: 220 }}>
                              {row.book?.title ?? 'Book'}
                            </td>
                            <td className="text-end">{it.quantity}</td>
                            <td className="text-end">{formatMoney(it.subtotal)}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

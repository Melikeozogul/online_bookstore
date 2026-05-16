const map = {
  delivered: 'success',
  shipped: 'info',
  processing: 'warning',
  pending: 'secondary',
  cancelled: 'danger',
}

export default function OrderStatusBadge({ status }) {
  const tone = map[status] ?? 'secondary'
  return <span className={`badge text-bg-${tone} rounded-pill text-capitalize`}>{status}</span>
}

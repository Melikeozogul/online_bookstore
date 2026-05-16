import {
  books,
  categories,
  orderItems,
  orders,
  reviews,
  users,
} from './mockData.js'

export function getCategoryById(categoryId) {
  return categories.find((c) => c.category_id === categoryId)
}

export function getBookById(bookId) {
  const id = Number(bookId)
  return books.find((b) => b.book_id === id)
}

export function getUserById(userId) {
  return users.find((u) => u.user_id === userId)
}

export function getReviewsForBook(bookId) {
  const id = Number(bookId)
  return reviews.filter((r) => r.book_id === id)
}

export function getAverageRating(bookId) {
  const list = getReviewsForBook(bookId)
  if (!list.length) return null
  const sum = list.reduce((acc, r) => acc + r.rating, 0)
  return Math.round((sum / list.length) * 10) / 10
}

export function getOrdersForUser(userId) {
  return orders
    .filter((o) => o.user_id === userId)
    .sort((a, b) => new Date(b.order_date) - new Date(a.order_date))
}

export function getOrderItemsForOrder(orderId) {
  return orderItems.filter((i) => i.order_id === orderId)
}

export function enrichOrderItem(item) {
  const book = getBookById(item.book_id)
  return { ...item, book }
}

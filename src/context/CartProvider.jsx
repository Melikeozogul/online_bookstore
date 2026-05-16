import { useCallback, useEffect, useMemo, useState } from 'react'
import { getBookById } from '../data/helpers.js'
import { CartContext } from './cartContext.js'

const STORAGE_KEY = 'lumina-bookstore-cart-v1'

function readStoredCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/**
 * Lightweight cart model: { book_id, quantity }[]
 * Keeps persistence small; book details resolved from mock data at render time.
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStoredCart())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addToCart = useCallback((bookId, quantity = 1) => {
    const id = Number(bookId)
    const q = Math.max(1, Number(quantity) || 1)
    setItems((prev) => {
      const idx = prev.findIndex((row) => row.book_id === id)
      if (idx === -1) return [...prev, { book_id: id, quantity: q }]
      const next = [...prev]
      next[idx] = { ...next[idx], quantity: next[idx].quantity + q }
      return next
    })
  }, [])

  const setQuantity = useCallback((bookId, quantity) => {
    const id = Number(bookId)
    const q = Math.max(1, Number(quantity) || 1)
    setItems((prev) =>
      prev.map((row) => (row.book_id === id ? { ...row, quantity: q } : row)),
    )
  }, [])

  const removeFromCart = useCallback((bookId) => {
    const id = Number(bookId)
    setItems((prev) => prev.filter((row) => row.book_id !== id))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const enriched = useMemo(() => {
    return items
      .map((row) => {
        const book = getBookById(row.book_id)
        if (!book) return null
        const lineTotal = book.price * row.quantity
        return { ...row, book, lineTotal }
      })
      .filter(Boolean)
  }, [items])

  const cartCount = useMemo(
    () => enriched.reduce((acc, row) => acc + row.quantity, 0),
    [enriched],
  )

  const cartTotal = useMemo(
    () => enriched.reduce((acc, row) => acc + row.lineTotal, 0),
    [enriched],
  )

  const value = useMemo(
    () => ({
      items,
      enriched,
      cartCount,
      cartTotal,
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, enriched, cartCount, cartTotal, addToCart, setQuantity, removeFromCart, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

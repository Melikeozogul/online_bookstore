/**
 * Mock static data aligned with the SEN418 ER model:
 * USERS, CATEGORIES, BOOKS, ORDERS, ORDER_ITEMS, REVIEWS
 * Relationships are expressed via foreign-key style fields on each record.
 */

export const CURRENT_USER_ID = 1

export const categories = [
  {
    category_id: 1,
    category_name: 'Fiction',
    description: 'Novels, short stories, and literary fiction.',
  },
  {
    category_id: 2,
    category_name: 'Science & Technology',
    description: 'STEM, computing, and popular science.',
  },
  {
    category_id: 3,
    category_name: 'Business',
    description: 'Leadership, strategy, and entrepreneurship.',
  },
  {
    category_id: 4,
    category_name: 'History',
    description: 'World history, culture, and civilizations.',
  },
  {
    category_id: 5,
    category_name: 'Biography',
    description: 'Memoirs and lives of remarkable people.',
  },
]

export const users = [
  {
    user_id: 1,
    name: 'Elif Demir',
    email: 'elif.demir@example.com',
    password: '••••••••',
    phone: '+90 532 000 11 22',
    address: 'Bağdat Ave. 120, Kadıköy, Istanbul',
    role: 'customer',
    created_at: '2024-01-12T09:15:00Z',
  },
  {
    user_id: 2,
    name: 'Marcus Chen',
    email: 'marcus.chen@example.com',
    password: '••••••••',
    phone: '+1 415 555 0198',
    address: '450 Sutter St, San Francisco, CA',
    role: 'customer',
    created_at: '2024-02-03T14:22:00Z',
  },
  {
    user_id: 3,
    name: 'Ayşe Kaya',
    email: 'ayse.kaya@example.com',
    password: '••••••••',
    phone: '+90 533 444 55 66',
    address: 'Cumhuriyet Bulvarı 45, Çankaya, Ankara',
    role: 'admin',
    created_at: '2023-11-20T11:05:00Z',
  },
  {
    user_id: 4,
    name: 'James O’Neill',
    email: 'j.oneill@example.com',
    password: '••••••••',
    phone: '+44 20 7946 0958',
    address: '221B Baker Street, London',
    role: 'customer',
    created_at: '2024-04-01T08:40:00Z',
  },
  {
    user_id: 5,
    name: 'Zara Ahmed',
    email: 'zara.ahmed@example.com',
    password: '••••••••',
    phone: '+971 4 555 7788',
    address: 'Sheikh Zayed Road, Dubai',
    role: 'customer',
    created_at: '2024-05-18T16:10:00Z',
  },
]

/** @type {Array<{ book_id: number, category_id: number, title: string, author: string, publisher: string, price: number, stock: number, isbn: string, description: string, cover_image: string, published_year: number }>} */
export const books = [
  {
    book_id: 1,
    category_id: 1,
    title: 'The Night Harbor',
    author: 'Sofia Arslan',
    publisher: 'Marmara Press',
    price: 289.9,
    stock: 42,
    isbn: '978-605-12-1001-1',
    description:
      'A lyrical novel about family secrets along the Bosphorus, where old letters surface after a summer storm.',
    cover_image: 'https://picsum.photos/seed/nightharbor/480/720',
    published_year: 2023,
  },
  {
    book_id: 2,
    category_id: 3,
    title: 'Strategy in Motion',
    author: 'Daniel Voss',
    publisher: 'Northline Business',
    price: 349.5,
    stock: 28,
    isbn: '978-1-4028-9922-0',
    description:
      'A practical playbook for aligning teams around outcomes, metrics, and adaptive planning cycles.',
    cover_image: 'https://picsum.photos/seed/strategyinmotion/480/720',
    published_year: 2022,
  },
  {
    book_id: 3,
    category_id: 2,
    title: 'Quantum Curiosities',
    author: 'Dr. Lena Petrova',
    publisher: 'Helix Academic',
    price: 399.0,
    stock: 15,
    isbn: '978-0-19-881234-5',
    description:
      'Accessible essays on quantum phenomena, illustrated with thought experiments and classroom demos.',
    cover_image: 'https://picsum.photos/seed/quantumcurios/480/720',
    published_year: 2021,
  },
  {
    book_id: 4,
    category_id: 1,
    title: 'Paper Lanterns',
    author: 'Kenji Morita',
    publisher: 'Sakura Editions',
    price: 259.0,
    stock: 55,
    isbn: '978-4-12-908812-3',
    description:
      'Interwoven short stories set in a seaside town where festivals mark the rhythm of everyday life.',
    cover_image: 'https://picsum.photos/seed/paperlanterns/480/720',
    published_year: 2020,
  },
  {
    book_id: 5,
    category_id: 4,
    title: 'Empires of the Silk Road',
    author: 'Amira Haddad',
    publisher: 'Atlas Histories',
    price: 329.75,
    stock: 33,
    isbn: '978-1-7890-2211-4',
    description:
      'A vivid chronicle of trade, faith, and migration across Central Asia from antiquity to modernity.',
    cover_image: 'https://picsum.photos/seed/silkroadhist/480/720',
    published_year: 2019,
  },
  {
    book_id: 6,
    category_id: 5,
    title: 'Letters from the Workshop',
    author: 'Isaac Feldman',
    publisher: 'Artisan Memoirs',
    price: 279.0,
    stock: 21,
    isbn: '978-0-553-29112-8',
    description:
      'The autobiography of a master furniture maker reflecting on craft, failure, and lifelong learning.',
    cover_image: 'https://picsum.photos/seed/workshopletters/480/720',
    published_year: 2018,
  },
  {
    book_id: 7,
    category_id: 2,
    title: 'Clean Code Patterns',
    author: 'Priya Natarajan',
    publisher: 'DevHouse',
    price: 449.0,
    stock: 60,
    isbn: '978-0-13-468599-1',
    description:
      'Patterns and heuristics for readable, maintainable software in modern teams and codebases.',
    cover_image: 'https://picsum.photos/seed/cleancodepat/480/720',
    published_year: 2024,
  },
  {
    book_id: 8,
    category_id: 3,
    title: 'The Compassionate Manager',
    author: 'Olivia Grant',
    publisher: 'Harbor Leadership',
    price: 299.5,
    stock: 47,
    isbn: '978-0-06-265359-9',
    description:
      'Research-backed practices for psychological safety, feedback, and inclusive decision-making.',
    cover_image: 'https://picsum.photos/seed/compassionmgr/480/720',
    published_year: 2023,
  },
  {
    book_id: 9,
    category_id: 1,
    title: 'Midnight in the Archives',
    author: 'Clara Weiss',
    publisher: 'Velvetline',
    price: 269.9,
    stock: 18,
    isbn: '978-3-16-148410-0',
    description:
      'A literary mystery unfolding in a university archive where marginalia hides a century-old puzzle.',
    cover_image: 'https://picsum.photos/seed/midnightarch/480/720',
    published_year: 2022,
  },
  {
    book_id: 10,
    category_id: 4,
    title: 'Harbor Cities',
    author: 'Noah Brooks',
    publisher: 'Urban Horizons',
    price: 319.0,
    stock: 26,
    isbn: '978-0-452-28423-4',
    description:
      'How port cities shaped economies, architecture, and culture from the Age of Sail to containerization.',
    cover_image: 'https://picsum.photos/seed/harborcities/480/720',
    published_year: 2021,
  },
  {
    book_id: 11,
    category_id: 5,
    title: 'Beyond the Podium',
    author: 'Elena Rossi',
    publisher: 'Arena Biographies',
    price: 289.0,
    stock: 34,
    isbn: '978-88-04-56211-2',
    description:
      'The journey of an Olympic coach balancing public pressure with private sacrifice and resilience.',
    cover_image: 'https://picsum.photos/seed/beyondpodium/480/720',
    published_year: 2020,
  },
  {
    book_id: 12,
    category_id: 2,
    title: 'Designing Data Products',
    author: 'Samir Okonkwo',
    publisher: 'Signal Analytics',
    price: 379.25,
    stock: 22,
    isbn: '978-1-4919-7123-0',
    description:
      'From metrics design to trustworthy dashboards—building data experiences people actually use.',
    cover_image: 'https://picsum.photos/seed/dataproducts/480/720',
    published_year: 2024,
  },
]

export const orders = [
  {
    order_id: 101,
    user_id: 1,
    order_date: '2025-02-14T10:22:00Z',
    status: 'delivered',
    total_price: 619.4,
    payment_method: 'credit_card',
    payment_status: 'paid',
    shipping_address: 'Bağdat Ave. 120, Kadıköy, Istanbul',
  },
  {
    order_id: 102,
    user_id: 1,
    order_date: '2025-03-02T15:05:00Z',
    status: 'shipped',
    total_price: 449.0,
    payment_method: 'credit_card',
    payment_status: 'paid',
    shipping_address: 'Bağdat Ave. 120, Kadıköy, Istanbul',
  },
  {
    order_id: 103,
    user_id: 1,
    order_date: '2025-04-18T09:40:00Z',
    status: 'processing',
    total_price: 329.75,
    payment_method: 'paypal',
    payment_status: 'paid',
    shipping_address: 'Bağdat Ave. 120, Kadıköy, Istanbul',
  },
  {
    order_id: 104,
    user_id: 2,
    order_date: '2025-04-22T12:11:00Z',
    status: 'pending',
    total_price: 259.0,
    payment_method: 'credit_card',
    payment_status: 'pending',
    shipping_address: '450 Sutter St, San Francisco, CA',
  },
]

export const orderItems = [
  { order_item_id: 1001, order_id: 101, book_id: 1, quantity: 1, unit_price: 289.9, subtotal: 289.9 },
  { order_item_id: 1002, order_id: 101, book_id: 4, quantity: 1, unit_price: 259.0, subtotal: 259.0 },
  { order_item_id: 1003, order_id: 101, book_id: 8, quantity: 1, unit_price: 299.5, subtotal: 299.5 },
  { order_item_id: 1004, order_id: 102, book_id: 7, quantity: 1, unit_price: 449.0, subtotal: 449.0 },
  { order_item_id: 1005, order_id: 103, book_id: 5, quantity: 1, unit_price: 329.75, subtotal: 329.75 },
  { order_item_id: 1006, order_id: 104, book_id: 4, quantity: 1, unit_price: 259.0, subtotal: 259.0 },
]

export const reviews = [
  { review_id: 1, user_id: 2, book_id: 1, rating: 5, comment: 'Beautiful prose and a setting you can almost smell.', created_at: '2025-01-08T12:00:00Z' },
  { review_id: 2, user_id: 1, book_id: 1, rating: 4, comment: 'Slow burn but worth every chapter.', created_at: '2025-01-20T18:30:00Z' },
  { review_id: 3, user_id: 4, book_id: 7, rating: 5, comment: 'My team adopted two chapters immediately.', created_at: '2025-03-11T09:10:00Z' },
  { review_id: 4, user_id: 5, book_id: 8, rating: 4, comment: 'Practical and humane—rare combo.', created_at: '2025-02-02T16:45:00Z' },
  { review_id: 5, user_id: 1, book_id: 7, rating: 5, comment: 'Clear examples and sharp editing.', created_at: '2025-03-15T11:22:00Z' },
  { review_id: 6, user_id: 3, book_id: 3, rating: 4, comment: 'Great for curious non-physicists.', created_at: '2024-12-01T08:00:00Z' },
  { review_id: 7, user_id: 2, book_id: 12, rating: 5, comment: 'Exactly what our analytics guild needed.', created_at: '2025-04-01T13:40:00Z' },
  { review_id: 8, user_id: 1, book_id: 9, rating: 4, comment: 'Clever twists without feeling gimmicky.', created_at: '2025-02-28T20:05:00Z' },
]

export const testimonials = [
  {
    id: 't1',
    quote: 'Lumina Books turned my course reading list into a one-click experience. Delivery was flawless.',
    name: 'Prof. Deniz Aydın',
    role: 'Faculty, Istanbul Technical University',
  },
  {
    id: 't2',
    quote: 'Curated recommendations feel personal. The dashboard makes reordering for our book club trivial.',
    name: 'Marco Bellini',
    role: 'Community organizer, Milan',
  },
  {
    id: 't3',
    quote: 'As a small business buyer, I appreciate transparent stock levels and clean invoices.',
    name: 'Hannah Müller',
    role: 'Operations, Leipzig',
  },
]

/** Best-seller list uses stable ordering for the storefront (sales rank mock). */
export const bestSellerBookIds = [7, 1, 8, 12, 5, 4]

/** Featured carousel / grid on home */
export const featuredBookIds = [1, 2, 7, 8, 9, 12]

/** Dashboard “favorite books” widget (mock personalization). */
export const favoriteBookIdsForCurrentUser = [1, 9, 7, 8]

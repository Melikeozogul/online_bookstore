# Lumina Books — Online Bookstore (SEN418)

## Project overview

Lumina Books is a **frontend-only** academic prototype for **SEN418 Business Application Design and Development**. It simulates a realistic online bookstore: responsive marketing pages, a customer dashboard with sidebar navigation, catalog browsing with filters, shopping cart persistence (local storage), order history, contact forms with validation, and an admin-style data console backed by **mock JSON-shaped entities** that mirror a normalized database design (users, categories, books, orders, order items, reviews).

## Technologies used

- **React** (Vite template)
- **Vite** for local development and production builds
- **Bootstrap 5** for layout, components, tables, forms, and utilities
- **Bootstrap Icons** for consistent iconography
- **React Router** for multi-page navigation and deep links (including book detail routes)

## Features

- **Responsive navigation** with collapse behavior on small screens, active route styling, and a cart badge driven by client-side cart state.
- **Homepage** with hero banner, featured books, category tiles, best sellers, testimonials, and a professional footer.
- **Authentication screens (UI only)** for login and registration with accessible validation feedback.
- **Dashboard** with statistic cards, recent orders table, favorite books, profile card, cart preview, and a sticky sidebar on large screens.
- **Books catalog** with search, category filters (including query-string deep links from the homepage), ratings, and add-to-cart actions.
- **Book details** with large cover, metadata, average rating, review list, quantity selector, and add-to-cart.
- **Cart** with line items, quantity updates, removal, and an order summary card.
- **Orders** with status badges and expandable per-order line breakdowns joined from mock entities.
- **Contact** form with validation and a demo “sent” confirmation state.
- **Admin-style data display** page with Bootstrap tables for core entities.
- **404** page for unknown routes.

## Installation and local run

Prerequisites: **Node.js** (LTS recommended) and **npm**.

```bash
cd online-bookstore
npm install
npm run dev
```

Then open the URL printed in the terminal (typically `http://localhost:5173`).

Other scripts:

```bash
npm run build   # production build to dist/
npm run preview # preview the production build locally
```

## Folder structure

```text
online-bookstore/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx                 # App bootstrap, global CSS/JS imports, router + cart provider
    ├── App.jsx                  # Route table
    ├── index.css                # Minimal global resets
    ├── styles/
    │   └── bookstore.css        # Theme, motion, and layout refinements
    ├── assets/                  # Static assets (favicon lives in /public)
    ├── context/
    │   ├── cartContext.js         # createContext export (shared with provider + hook)
    │   ├── CartProvider.jsx       # Cart state + localStorage persistence
    │   └── useCart.js             # Consumer hook
    ├── data/
    │   ├── mockData.js          # Mock entities (books, users, orders, …)
    │   └── helpers.js           # Lightweight “join” helpers for UI
    ├── utils/
    │   └── format.js            # Money/date formatting helpers
    ├── layouts/
    │   ├── MainLayout.jsx       # Navbar + routed content + footer
    │   └── DashboardLayout.jsx  # Sidebar shell used by the dashboard page
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── BookCard.jsx
    │   ├── StarRating.jsx
    │   └── OrderStatusBadge.jsx
    └── pages/
        ├── HomePage.jsx
        ├── LoginPage.jsx
        ├── RegisterPage.jsx
        ├── DashboardPage.jsx
        ├── BooksPage.jsx
        ├── BookDetailsPage.jsx
        ├── CartPage.jsx
        ├── OrdersPage.jsx
        ├── ContactPage.jsx
        ├── AdminDataPage.jsx
        └── NotFoundPage.jsx
```

## Academic notes

- **No backend** is implemented; all persistence beyond the browser session cart is illustrative.
- Mock content is designed to demonstrate **relationships** between entities (for example, orders → order items → books, and reviews → books/users).

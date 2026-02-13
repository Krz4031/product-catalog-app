# 🎨 Product Catalog - Frontend

React-based frontend application for Product Catalog.

Built with:

- React
- React Router
- Tailwind CSS
- Vite

---

## 🚀 Features

- Product List Page
- Product Detail Page
- Search with Debounce
- Loading / Error / Empty State
- Skeleton Loading UI
- Fully Responsive Layout
- REST API integration via Backend Proxy

---

## 📁 Folder Structure

src/
├── api/
│ ├── http.js
│ └── products.js
│
├── assets/
│
├── components/ # Shared reusable components
│ ├── layout/
│ │ ├── Navbar.jsx
│ │ └── CartSidebar.jsx
│ │
│ └── ui/
│ └── ProductCardSkeleton.jsx
│
├── features/ # Feature-based structure
│ ├── product/
│ │ ├── ProductInfo.jsx
│ │ ├── ProductTabs.jsx
│ │ ├── SimilarItems.jsx
│ │ └── WriteReview.jsx
│ │
│ └── cart/
│ ├── CartContext.js
│ ├── CartProvider.jsx
│ └── useCart.js
│
├── hooks/
│ └── useDebounce.js
│
├── layouts/
│ └── MainLayout.jsx
│
├── pages/
│ ├── ProductListPage.jsx
│ └── ProductDetailPage.jsx
│
├── App.jsx
├── main.jsx
└── index.css

---

## 🔌 Environment Variable

Create `.env` file:

---

## 🛠️ Run Frontend

```bash
pnpm install
pnpm dev
```

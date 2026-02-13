# 🚀 Product Catalog - Backend

Express-based API Proxy Server.

Responsible for:

- Connecting to upstream API (DummyJSON)
- Normalizing responses
- Handling errors
- Serving clean REST endpoints to frontend

---

## 🏗️ Architecture Role

Frontend
↓
Backend Proxy (This Project)
↓
DummyJSON API

Backend acts as:

- API Adapter
- Error Handler
- Abstraction Layer

---

## 📁 Folder Structure

src/
├── controllers/
│ └── product.controller.js
│
├── middlewares/
│ └── error.middleware.js
│  
├── routes/
│ └── product.routes.js
│
├── services/
│ └── product.service.js
│
├── app.js
└── server.js

---

## 🔌 Environment Variable

Create `.env` file:

---

## 🔌 API Endpoints

| Method | Endpoint          | Description        |
| ------ | ----------------- | ------------------ |
| GET    | /api/products     | Get all products   |
| GET    | /api/products/:id | Get product detail |

---

## 🛠️ Run Backend

```bash
pnpm install
pnpm dev
```

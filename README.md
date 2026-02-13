# 🛒 Product Catalog App

Fullstack Product Catalog Web Application  
พัฒนาด้วย React (Frontend) + Express (Backend API Proxy)

โปรเจกต์นี้ออกแบบเพื่อแสดงทักษะด้าน:

- Frontend Architecture
- REST API Integration
- Backend API Proxy Design
- Performance Concepts (Caching / SSR / ISR)
- Clean Project Structure

---

## 🏗️ Architecture Overview

Client (React)
↓
Backend API Proxy (Express)
↓
Upstream API (DummyJSON)

- Frontend ไม่เรียก API ภายนอกโดยตรง
- Backend ทำหน้าที่เป็น API Adapter / Proxy
- มีการจัดการ Error Handling และ Response Normalization

---

## 📁 Project Structure

product-catalog/
├── client/ # React Frontend
├── server/ # Express Backend API
└── README.md

---

## 🚀 How To Run (Development)

### 1️⃣ Run Backend

```bash
cd server
pnpm install
pnpm dev
```

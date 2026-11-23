# 🐰 EcommerceBunny — Full-Stack MERN E-Commerce Platform with PayPal & Custom Rate Limiting

<div align="center">

![EcommerceBunny Banner](https://img.shields.io/badge/EcommerceBunny-Full--Stack_MERN_Platform-0070BA?style=for-the-badge&logo=paypal&logoColor=white)

**A production-ready e-commerce ecosystem featuring PayPal checkout integration, Cloudinary media streaming, custom in-memory sliding-window rate limiting (50 requests / 5s per IP), and Redux Toolkit state architecture.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Render_Deployment-10b981?style=flat-square&logo=render)](https://mern-ecommerce-bunny-frontend.onrender.com)
[![React](https://img.shields.io/badge/React-19_/_Vite-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_REST_API-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_ODM-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![PayPal](https://img.shields.io/badge/PayPal-Checkout_SDK-003087?style=flat-square&logo=paypal&logoColor=white)](https://developer.paypal.com/)
[![Rate Limiting](https://img.shields.io/badge/Rate_Limiting-In--Memory_Sliding_Window-00E9A3?style=flat-square&logo=shield)](https://github.com/Khanhbroo/mern_ecommerce_bunny)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Media_CDN_Streaming-3448C5?style=flat-square&logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-State_Management-764ABC?style=flat-square&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4_Engine-06B6D4?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

</div>

---

## 📖 Overview

**EcommerceBunny** (*“Shop smart, hop fast!”*) is an enterprise-grade full-stack e-commerce web application engineered for high-throughput retail workflows. It bridges modern client-side state predictability with a hardened Node.js backend capable of withstanding heavy production traffic.

The platform provides end-to-end shopping workflows: faceted product discovery, persistent cart state synchronization, multi-step checkout with **PayPal SDK** and credit card processing, order fulfillment tracking, admin product inventory management with **Cloudinary stream upload**, and **custom in-memory sliding-window rate limiting** (capped at 50 requests / 5 seconds per client IP) to prevent automated inventory scraping, checkout spam, and brute-force attacks without requiring external Redis dependencies.

---

## 🏗️ Architecture & Data Flow

```mermaid
flowchart TD
    Client["React 19 Frontend<br/>(Redux Toolkit / Tailwind v4 / Sonner)"]
    API["Express REST API<br/>(Router / Auth Middleware / Custom Rate Limiter)"]
    DB[("MongoDB Atlas Database<br/>(Users, Products, Orders)")]
    Cloudinary["Cloudinary CDN<br/>(Multi-Resolution Product Media)"]
    PayPal["PayPal Developer API<br/>(Order Creation & Capture)"]

    Client -->|"Encrypted API Calls (JWT Bearer)"| API
    API -->|"Sliding Window (50 req / 5s per IP)"| API
    API <-->|"Mongoose ODM Queries"| DB
    API -->|"Multer Memory Stream (streamifier)"| Cloudinary
    Client <-->|"@paypal/react-paypal-js"| PayPal
    API <-->|"Server Capture Validation"| PayPal
```

- **In-Memory Sliding-Window Rate Limiting**: Built directly into Express middleware without external Redis dependencies. Tracks request timestamps per client IP (`X-Forwarded-For` / `req.ip`) within a rolling 5-second window, strictly enforcing a 50-request limit per client with automatic cleanup intervals.
- **Normalized Redux Toolkit Architecture**: Client state is separated into isolated slices (`authSlice`, `cartSlice`, `productSlice`, `orderSlice`), ensuring atomic state mutations and synchronized browser persistence.
- **Direct Stream Image Pipeline**: Product images uploaded via the admin dashboard are buffered in-memory using `Multer` and piped directly to Cloudinary via `streamifier`, avoiding disk I/O bottlenecks on serverless or containerized hosts.
- **Cryptographic Security**: Passwords hashed with `bcryptjs` (salt factor 10), stateless session management via JSON Web Tokens (JWT), and sanitized CORS policies.

---

## ✨ Key Features

- 🛍️ **Dynamic Product Catalog**: Faceted filtering by category, brand, price tier, and instant search queries.
- 🛒 **Persistent Shopping Cart**: Real-time quantity steppers, out-of-stock validation, line-item removal, and price calculations (subtotal, shipping, tax).
- 💳 **PayPal & Card Checkout**: Seamless transaction capture with `@paypal/react-paypal-js`, order authorization, and automated transaction receipts.
- 📦 **Order Lifecycle Management**: Customer order tracking dashboard with payment status badges, shipping addresses, and purchase history.
- 👨‍💼 **Admin Inventory Portal**: Protected admin routes for creating, updating, and deleting products with image asset uploads.
- 🛡️ **Defensive API Protection**: Custom rate limiter returning standard `429 Too Many Requests` responses with `RateLimit-*` and `Retry-After` headers, surfaced on the frontend via `Sonner`.

---

## 📂 Project Structure

```text
├── backend/
│   ├── config/
│   │   └── db.js                     # MongoDB connection pool
│   ├── rateLimit/
│   │   ├── limiter.js                # Custom in-memory sliding-window rate limiter (50 reqs / 5s)
│   │   └── connect.js                # Express rate limiter middleware
│   ├── middleware/
│   │   └── authMiddleware.js         # JWT verification & admin role barrier
│   ├── models/
│   │   ├── User.js                   # User schema with bcrypt hashing
│   │   ├── Product.js                # Product schema with inventory tracking
│   │   ├── Cart.js                   # Cart schema
│   │   └── Order.js                  # Order schema with payment details
│   ├── routes/
│   │   ├── userRoutes.js             # User auth & profile endpoints
│   │   ├── productRoutes.js          # Product endpoints
│   │   ├── cartRoutes.js             # Shopping cart endpoints
│   │   ├── checkoutRoutes.js         # Checkout & payment endpoints
│   │   ├── orderRoutes.js            # Order management endpoints
│   │   ├── uploadRoutes.js           # Cloudinary image upload
│   │   └── subscriberRoutes.js       # Newsletter subscription
│   ├── server.js                     # Express bootstrap & middleware
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/               # Navbar, Footer, ProductCard, Cart, Checkout, Admin
    │   ├── pages/                    # Home, Login, Register, Profile, ProductDetail, Orders
    │   ├── redux/                    # Redux store and slices
    │   ├── types/                    # TypeScript interfaces & types
    │   ├── App.tsx                   # Route configuration
    │   └── main.tsx                  # App entry point
    ├── vite.config.ts
    └── package.json
```

---

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ or 20+
- MongoDB URI (Local or Atlas)
- PayPal Developer Account (Client ID)
- Cloudinary Account (Cloud Name, API Key, API Secret)

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Khanhbroo/mern_ecommerce_bunny.git
   cd mern_ecommerce_bunny
   ```

2. **Configure Backend:**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in `backend/`:
   ```env
   PORT=9000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   CLOUDINARY_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   ```

3. **Configure Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```
   Create a `.env` file in `frontend/`:
   ```env
   VITE_BACKEND_URL=http://localhost:9000
   VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
   ```

4. **Launch the Application:**
   - Terminal 1 (Backend): `cd backend && npm start`
   - Terminal 2 (Frontend): `cd frontend && npm run dev`
   - Open [http://localhost:5173](http://localhost:5173).

---

## 👨‍💻 Author

**Nguyen Quoc Khanh (KhanhBro)**  
- GitHub: [@Khanhbroo](https://github.com/Khanhbroo)  
- Email: [khanhmathias532211@gmail.com](mailto:khanhmathias532211@gmail.com)

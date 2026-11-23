# 🐰 EcommerceBunny — Full-Stack MERN E-Commerce Platform with PayPal & Upstash Redis

<div align="center">

![EcommerceBunny Banner](https://img.shields.io/badge/EcommerceBunny-Full--Stack_MERN_Platform-0070BA?style=for-the-badge&logo=paypal&logoColor=white)

**A production-ready e-commerce ecosystem featuring PayPal checkout integration, Cloudinary media streaming, Upstash Redis distributed rate limiting, and Redux Toolkit state architecture.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Render_Deployment-10b981?style=flat-square&logo=render)](https://mern-ecommerce-bunny-frontend.onrender.com)
[![React](https://img.shields.io/badge/React-19_/_Vite-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_REST_API-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_ODM-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![PayPal](https://img.shields.io/badge/PayPal-Checkout_SDK-003087?style=flat-square&logo=paypal&logoColor=white)](https://developer.paypal.com/)
[![Upstash Redis](https://img.shields.io/badge/Upstash-Serverless_Rate_Limiting-00E9A3?style=flat-square&logo=redis&logoColor=black)](https://upstash.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Media_CDN_Streaming-3448C5?style=flat-square&logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-State_Management-764ABC?style=flat-square&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4_Engine-06B6D4?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

</div>

---

## 📖 Overview

**EcommerceBunny** (*“Shop smart, hop fast!”*) is an enterprise-grade full-stack e-commerce web application engineered for high-throughput retail workflows. It bridges modern client-side state predictability with a hardened Node.js backend capable of withstanding heavy production traffic.

The platform provides end-to-end shopping workflows: faceted product discovery, persistent cart state synchronization, multi-step checkout with **PayPal SDK** and credit card processing, order fulfillment tracking, admin product inventory management with **Cloudinary stream upload**, and **Upstash Redis distributed sliding-window rate limiting** to prevent automated inventory scraping and checkout brute-forcing.

---

## 🏗️ Architecture & Data Flow

```mermaid
flowchart TD
    Client["React 19 Frontend<br/>(Redux Toolkit / Tailwind v4 / Sonner)"]
    API["Express REST API<br/>(Router / Auth Middleware / Rate Limiter)"]
    Redis[("Upstash Serverless Redis<br/>(Sliding-Window Rate Limiting)")]
    DB[("MongoDB Atlas Database<br/>(Users, Products, Orders)")]
    Cloudinary["Cloudinary CDN<br/>(Multi-Resolution Product Media)"]
    PayPal["PayPal Developer API<br/>(Order Creation & Capture)"]

    Client -->|"Encrypted API Calls (JWT Bearer)"| API
    API <-->|"IP Rate Check (@upstash/ratelimit)"| Redis
    API <-->|"Mongoose ODM Queries"| DB
    API -->|"Multer Memory Stream (streamifier)"| Cloudinary
    Client <-->|"@paypal/react-paypal-js"| PayPal
    API <-->|"Server Capture Validation"| PayPal
```

- **Distributed Rate Limiting with Upstash Redis**: Gated at the middleware layer using `@upstash/ratelimit`. Incoming requests are evaluated via sliding-window algorithms to defeat bot scraping, automated checkout spam, and brute-force authentication attempts.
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
- 🛡️ **Defensive API Protection**: Automated 429 response handling and Toast notifications via `Sonner`.

---

## 📂 Project Structure

```text
├── backend/
│   ├── config/
│   │   ├── db.js                     # MongoDB connection pool
│   │   └── upstash.js                # Upstash Redis client & ratelimit configuration
│   ├── controllers/
│   │   ├── authController.js         # User registration, login & profile
│   │   ├── productController.js      # Product catalog, filter & CRUD
│   │   └── orderController.js        # Checkout creation, PayPal capture & history
│   ├── middleware/
│   │   ├── authMiddleware.js         # JWT verification & admin role barrier
│   │   ├── rateLimiter.js            # Upstash sliding-window rate limiter
│   │   └── uploadMiddleware.js       # Multer memory storage configuration
│   ├── models/
│   │   ├── User.js                   # User schema with bcrypt pre-save hooks
│   │   ├── Product.js                # Product schema with stock counters
│   │   └── Order.js                  # Order schema with payment transaction IDs
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── utils/
│   │   └── cloudinary.js             # Cloudinary stream upload helper
│   ├── server.js                     # Express bootstrap & error handlers
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/                      # Axios client with interceptors
    │   ├── components/               # Navbar, Footer, ProductCard, Rating, LoadingSpinner
    │   ├── pages/                    # Home, ProductDetail, Cart, Checkout, OrderDetail, Admin
    │   ├── redux/
    │   │   ├── store.ts              # Redux store configuration
    │   │   └── slices/               # authSlice, cartSlice, productSlice, orderSlice
    │   ├── types/                    # Data models (Product, User, Order, CartItem)
    │   ├── App.tsx                   # React Router v7 routes & layout
    │   └── main.tsx                  # Root React 19 mount & Redux Provider
    ├── tailwind.config.js
    └── package.json
```

---

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ or 20+
- MongoDB URI (Local or Atlas)
- PayPal Developer Account (Client ID)
- Cloudinary Account (Cloud Name, API Key, API Secret)
- Upstash Redis Account (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`)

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
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   UPSTASH_REDIS_REST_URL=your_upstash_redis_url
   UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
   PAYPAL_CLIENT_ID=your_paypal_client_id
   CLIENT_URL=http://localhost:5173
   ```

3. **Configure Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```
   Create a `.env` file in `frontend/`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
   ```

4. **Launch the Application:**
   - In terminal 1 (Backend): `cd backend && npm run dev`
   - In terminal 2 (Frontend): `cd frontend && npm run dev`
   - Open [http://localhost:5173](http://localhost:5173).

---

## 👨‍💻 Author

**Nguyen Quoc Khanh (KhanhBro)**  
- GitHub: [@Khanhbroo](https://github.com/Khanhbroo)  
- Email: [khanhmathias532211@gmail.com](mailto:khanhmathias532211@gmail.com)

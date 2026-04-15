# 🛒 MarketHub — Smart Price Comparison Platform

A full-stack web application that helps users **compare product prices** across multiple e-commerce platforms and provides **intelligent insights** including price history charts, heatmaps, AI-powered predictions, and more.

---

## 🖥️ Tech Stack

| Layer      | Technology                                |
|------------|-------------------------------------------|
| Frontend   | React 19 + Vite + Tailwind CSS v4         |
| Charts     | Recharts                                  |
| Backend    | Node.js + Express.js                      |
| Database   | MongoDB (optional — runs offline without) |
| Icons      | Lucide React                              |

---

## ✨ Features

### 🔍 Product Search
- Search by name, brand, or category
- Paste-a-link mode (Amazon / Flipkart URL parsing)
- Browse by category (Smartphones, Laptops, TVs, Headphones, Cameras)

### 📊 Product Dashboard
| Feature | Description |
|---|---|
| 💰 Price Comparison | Cards for each platform with lowest price highlighted |
| 📊 Bar Chart | Side-by-side visual comparison of all platform prices |
| 📈 Price History | Line chart — 6 months of price trends (Amazon vs Flipkart) |
| 🌡️ Heatmap | Color-coded monthly price grid (green=low, red=high) |
| 🔮 Prediction | AI-style price forecast with buy/wait recommendation |
| ⭐ Rating | Combined rating aggregated from all platforms |
| 🤖 AI Summary | Pros, cons, final verdict from review analysis |

### 🔔 Price Alerts
- Set a target price per product
- Alerts stored in browser localStorage
- Manage all alerts from the Alerts page

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (optional — works in mock-data mode without it)

### 1. Install dependencies
```bash
npm run install:all
```

### 2. Start both servers concurrently
```bash
npm run dev
```

This starts:
- **Backend** → http://localhost:5000
- **Frontend** → http://localhost:3000

### 3. Open the app
Visit **http://localhost:3000** in your browser.

---

## 🗄️ MongoDB Setup (Optional)

The app works **without MongoDB** — it automatically serves mock data in-memory.

If you want to use MongoDB:

1. Install [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. Start the MongoDB service
3. Seed the database:
   ```bash
   npm run seed
   ```
4. The server auto-detects MongoDB and switches from mock-data mode.

You can verify which mode is active:
```
GET http://localhost:5000/api/health
→ { "dataMode": "mock-data" }   # MongoDB offline
→ { "dataMode": "mongodb" }     # MongoDB online
```

---

## 📁 Project Structure

```
MarketHub/
├── backend/
│   ├── config/
│   │   └── db.js             # MongoDB connection (non-fatal)
│   ├── data/
│   │   ├── mockData.js       # 10 products across 5 categories
│   │   ├── inMemoryStore.js  # In-memory data service (no MongoDB needed)
│   │   └── seeder.js         # MongoDB seeder script
│   ├── models/
│   │   ├── Product.js
│   │   ├── Price.js
│   │   ├── Review.js
│   │   └── PriceHistory.js
│   ├── routes/
│   │   ├── productRoutes.js  # GET /api/products, GET /api/product/:id
│   │   ├── priceRoutes.js    # GET /api/prices/:id
│   │   ├── historyRoutes.js  # GET /api/history/:id
│   │   └── reviewRoutes.js   # GET /api/reviews/:id
│   └── server.js
│
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── LoadingSpinner.jsx
│       │   ├── PriceComparison.jsx    # Platform price cards
│       │   ├── PlatformBarChart.jsx   # Bar chart comparison ★ NEW
│       │   ├── PriceHistoryChart.jsx  # Line chart (6-month history)
│       │   ├── PriceHeatmap.jsx       # Color-coded heatmap grid
│       │   ├── PricePrediction.jsx    # AI price forecast
│       │   ├── RatingOverview.jsx     # Combined star rating
│       │   ├── AISummary.jsx          # Pros / Cons / Verdict
│       │   └── SetAlertModal.jsx      # Price alert dialog
│       ├── context/
│       │   ├── AlertsContext.jsx      # localStorage-backed alerts
│       │   └── ToastContext.jsx       # Global toast notifications
│       ├── pages/
│       │   ├── HomePage.jsx           # Hero, search, categories
│       │   ├── ProductListPage.jsx    # Search results grid
│       │   ├── ProductDashboard.jsx   # Full product detail
│       │   └── PriceAlertsPage.jsx    # Alerts management
│       └── services/
│           └── api.js                 # Axios API client
│
└── package.json                       # Root: concurrently scripts
```

---

## 🔌 API Reference

| Method | Endpoint              | Description                                 |
|--------|-----------------------|---------------------------------------------|
| GET    | `/api/health`         | Server health + data mode status            |
| GET    | `/api/products`       | All products (supports `?search=&category=`)|
| GET    | `/api/product/:id`    | Single product details                      |
| GET    | `/api/prices/:id`     | Platform price comparison + stats           |
| GET    | `/api/history/:id`    | Price history, heatmap, prediction          |
| GET    | `/api/reviews/:id`    | Reviews + AI summary                        |

---

## 📦 Mock Data Products

| Product | Category | Platforms |
|---|---|---|
| Samsung 32" Smart TV | Television | Amazon, Flipkart, Croma, Reliance Digital |
| LG 43" 4K UHD TV | Television | Amazon, Flipkart, Croma, Reliance Digital |
| Apple iPhone 15 Pro | Smartphone | Amazon, Flipkart, Apple Store, Croma |
| Samsung Galaxy S24 Ultra | Smartphone | Amazon, Flipkart, Samsung Store, Croma |
| OnePlus 12 | Smartphone | Amazon, Flipkart, OnePlus Store, Croma |
| Dell XPS 15 | Laptop | Amazon, Flipkart, Dell Store, Croma |
| Apple MacBook Air M3 | Laptop | Amazon, Flipkart, Apple Store, Vijay Sales |
| Sony WH-1000XM5 | Headphones | Amazon, Flipkart, Croma, Vijay Sales |
| Bose QuietComfort 45 | Headphones | Amazon, Flipkart, Croma, Vijay Sales |
| Sony Alpha A7 IV | Camera | Amazon, Flipkart, Croma, Vijay Sales |

---

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start backend + frontend concurrently |
| `npm run server` | Start backend only |
| `npm run client` | Start frontend only |
| `npm run seed` | Seed MongoDB with mock data |
| `npm run install:all` | Install all dependencies |

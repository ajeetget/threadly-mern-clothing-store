# Threadly — MERN Clothing E-commerce

A full-stack clothing store built with:
- MongoDB + Mongoose
- Express.js
- React + Vite
- Node.js
- JWT authentication
- REST API
- Responsive storefront
- Cart persisted in localStorage

## Run locally

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
# edit .env and set your MongoDB URI + JWT secret
npm run dev
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```

Frontend: http://localhost:5173  
API: http://localhost:5000

## Seed demo products
```bash
cd server
npm run seed
```

The demo products use image URLs from Unsplash. Replace them with your own CDN/storage URLs for production.

# MONO - Minimalist Clothing eCommerce

Modern eCommerce website built with Next.js App Router, Tailwind CSS, MongoDB, and JWT authentication.

## Stack

- Next.js + TypeScript
- Tailwind CSS
- MongoDB + Mongoose
- JWT auth with `jsonwebtoken`
- `swiper` product carousel

## Features

- User auth: register, login, logout with JWT
- Full profile CRUD
- Product model with category support (`kids`, `teens`, `adults`)
- Minimalist homepage with hero, dual male model showcase, and brand section
- Swiper-powered featured products carousel
- Product listing with category/search/price filters
- Add-to-cart flow with persisted user cart
- Reusable components and API routes

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Update values:

- `MONGODB_URI`
- `JWT_SECRET`

4. Run dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/profile`
- `PUT /api/profile`
- `DELETE /api/profile`
- `GET /api/products`
- `POST /api/products`
- `GET /api/products/:id`
- `GET /api/cart`
- `POST /api/cart`
- `PUT /api/cart`
- `DELETE /api/cart`

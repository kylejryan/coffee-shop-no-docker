# Coffee Shop Demo Application

A functional coffee shop demo built with Next.js, PostgreSQL, and TypeScript. This application demonstrates a complete e-commerce workflow with user authentication, product catalog, shopping cart, and admin portal.

## Features

- **User Authentication**: Registration and login system
- **Product Catalog**: Browse coffee and pastry offerings
- **Shopping Cart**: Add items, manage quantities, and checkout
- **Order Management**: Track purchase history
- **Admin Portal**: Manage products and view all orders
- **Database Integration**: PostgreSQL with proper schema design

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Products

- `GET /api/products` - List all products
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/[id]` - Update product (admin only)
- `DELETE /api/products/[id]` - Delete product (admin only)

### Orders

- `GET /api/orders` - List orders (user's orders or all for admin)
- `POST /api/orders` - Create new order

## Database Schema

The application uses PostgreSQL with the following main tables:

- `users` - User accounts and authentication
- `products` - Coffee shop inventory
- `orders` - Purchase orders
- `order_items` - Individual items within orders

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL 15
- **Authentication**: JWT with HTTP-only cookies
- **Password Hashing**: bcrypt

## Notes

This is a demo application designed for demonstration and testing purposes.

For security testing information, see `vulnerabilityinfo.md`.

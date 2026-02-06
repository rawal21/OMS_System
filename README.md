# 🛒 B2B Order Management System (OMS) API

A modular, scalable, and production-grade backend API built for a B2B platform. This system facilitates seamless commerce between Suppliers and Buyers with advanced features like dynamic unit conversion, deferred stock logic, and admin analytics.

## 🚀 Key Features

### 🔐 Authentication & Security
- **JWT Authentication**: Secure stateless authentication using Passport.js.
- **Role-Based Access Control (RBAC)**: Fine-grained permissions for **Buyers**, **Suppliers**, and **Admins**.
- **Rate Limiting**: Protection against brute-force and DDoS attacks.
- **Input Validation**: Robust data santitization and validation using `express-validator`.

### 📦 Product & Inventory
- **Multi-Unit Support**: Native support for weight (KG, GM), volume (LT, ML), and counts (PCS).
- **Dynamic Price/Unit Calculation**: Automatic conversion during procurement (e.g., buying in Grams from a Kilogram-based listing).
- **Inventory Management**: Real-time stock tracking per supplier.

### 📝 Order Management
- **Multi-Item Orders**: Buyers can place orders containing multiple products from different suppliers in a single transaction.
- **Order Lifecycle**: Comprehensive status tracking (`PENDING` → `APPROVED` → `FULFILLED`/`CANCELLED`).
- **Deferred Stock Logic**: **Cascading Operation** where stock is only deducted when an order is transitioned to `APPROVED`.
- **Status History**: Automated audit log for every status change with timestamps.

### 📊 Admin Analytics
- **Business Intelligence**: Real-time revenue tracking per supplier.
- **Operational Insights**: Order distribution analytics by status.

---

## 🛠️ Tech Stack
- **Runtime**: Node.js (TypeScript)
- **Framework**: Express.js
- **ORM**: Prisma (v5.22.0)
- **Database**: MySQL (Relational Design)
- **Security**: Passport.js, JWT, bcrypt
- **Validation**: express-validator

---

## 🏗️ Architecture
The project follows a **Modular Service-Controller Architecture**:
- **Routes Layer**: Standardized REST endpoints.
- **Controller Layer**: Handles HTTP logic and request parsing.
- **Service Layer**: Contains business logic and database interactions.
- **Middlewares**: Centralized Error Handling, Auth, Role Authorization, and Validation.
- **Prisma Transactions**: Ensures atomicity for complex operations (like stock deduction on approval).

---

## 🚦 API Endpoints

### Auth
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Authenticate & get token

### Products
- `GET /api/products` - Browse all products
- `POST /api/products` - Create product (**Supplier/Admin Only**)
- `PATCH /api/products/:id/stock` - Update stock level (**Supplier/Admin Only**)

### Orders
- `POST /api/orders` - Place multi-item order (**Buyer Only**)
- `GET /api/orders` - View order history (Filters by role/supplier)
- `PUT /api/orders/:id/status` - Transition order status (**Supplier/Admin Only**)

### Admin
- `GET /api/admin/analytics` - Revenue and status analytics (**Admin Only**)

---

## ⚙️ Setup & Installation

### 1. Prerequisites
- Node.js (v18+)
- MySQL Database

### 2. Environment Variables
Create a `.env` file in the root:
```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/oms_system"
JWT_SECRET="your-super-secret-key"
PORT=8080
```

### 3. Installation
```bash
npm install
```

### 4. Database Migration
```bash
npx prisma migrate dev --name init
```

### 5. Start Server
```bash
npm run dev
```

---

## 📜 Business Logic Highlights
- **Unit Conversion Factor**: 1 KG = 1000 GM | 1 LT = 1000 ML.
- **Validation**: Prevents ordering out-of-stock items using base-unit comparison.
- **Transactions**: Order creation and status transitions use Prisma's `$transaction` for absolute data integrity.

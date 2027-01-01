# ShopSphere – E-Commerce Product Catalog

## Project Overview
ShopSphere is a full-stack E-Commerce Product Catalog application developed as part of the AICTE Internship Project. It allows users to browse products, search by product name, filter by category and price, sort products, and view product details.

## Technologies Used

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- RESTful APIs

**Database**
- MongoDB
- Mongoose

## Key Features

1. Product listing and product details.
2. Search products by name.
3. Category-based filtering.
4. Minimum and maximum price filtering.
5. Price and name-based sorting.
6. Backend pagination.
7. Product and category CRUD APIs.
8. Input validation and sanitization.
9. Modular architecture using routes, controllers, services and models.
10. MongoDB database integration.

## Project Structure

```text
ShopSphere/
├── frontend/
│   └── src/
│       ├── App.jsx
│       └── index.css
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── .env.example
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Rithika-Gunasekaran/ShopSphere.git
cd ShopSphere
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

### Products

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | Get products |
| GET | /api/products/:id | Get a product |
| POST | /api/products | Create product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |

### Categories

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/categories | Get categories |
| POST | /api/categories | Create category |
| PUT | /api/categories/:id | Update category |
| DELETE | /api/categories/:id | Delete category |

## Backend Filtering and Pagination

The product API supports search, category filtering, price range filtering, sorting and pagination through query parameters.

Example:

```text
/api/products?search=Wireless&sort=priceLow&page=1&limit=8
```

## Security and Validation

- Express Validator for request validation.
- Input trimming and sanitization.
- Helmet security middleware.
- Rate limiting.
- Environment variables for database credentials.
- MongoDB schema validation.

## Project Outcome

ShopSphere demonstrates full-stack development, REST API design, database integration, modular backend architecture, and scalable product catalog management.

## Repository

GitHub: https://github.com/Rithika-Gunasekaran/ShopSphere
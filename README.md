
# StockPilot – Smart Inventory & Order Management Platform

StockPilot is a MERN stack web application designed to simplify product inventory management and customer order tracking. It provides a centralized dashboard to monitor stock levels, manage products, process orders, and view business analytics.

## Features

### 1. Dashboard
- Total products and orders.
- Total revenue overview.
- Low-stock alerts.
- Live inventory statistics.

### 2. Product Management
- Add new products.
- View all products.
- Edit product details.
- Delete products.
- Search products by name, SKU, or category.
- Track available stock.

### 3. Order Management
- Create customer orders.
- View order history.
- Update order status.
- Automatically reduce inventory when an order is placed.
- Prevent orders when stock is insufficient.

### 4. Analytics
- Revenue overview.
- Order status summary.
- Top-selling products.
- Inventory value and stock overview.

### 5. Settings
- Update store information.
- Configure currency.
- Set low-stock threshold.
- Save settings in MongoDB.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Postman
- Git and GitHub
- MongoDB Atlas

## Project Structure

```text
StockPilot/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Products.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── Settings.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── dashboardController.js
│   │   └── settingsController.js
│   ├── models/
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Settings.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── settingsRoutes.js
│   ├── .env
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/tripathitejas47-cloud/StockPilot.git
cd StockPilot
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Get all products |
| POST | /api/products | Create product |
| GET | /api/products/:id | Get product by ID |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| GET | /api/orders | Get all orders |
| POST | /api/orders | Create order |
| PUT | /api/orders/:id/status | Update order status |
| GET | /api/dashboard/stats | Get dashboard statistics |
| GET | /api/settings | Get store settings |
| PUT | /api/settings | Update store settings |

## Inventory Management Logic

When a customer places an order, StockPilot checks product availability before processing it. The system calculates the order total using current product prices and reduces the available inventory automatically.

Database transactions are used to maintain consistency between order creation and stock updates.

## Testing

The backend APIs were tested using Postman.

The application was manually tested for:
- Product creation, editing, deletion, and search.
- Order creation and status updates.
- Automatic stock reduction.
- Insufficient stock validation.
- Dashboard statistics.
- Low-stock alerts.
- Settings persistence after refresh.

## Screenshots


## Application Screenshots

### 1. Dashboard
![StockPilot Dashboard](screenshots/dashboard.png)

### 2. Product Management
![StockPilot Products](screenshots/products.png)

### 3. Order Management
![StockPilot Orders](screenshots/orders.png)

### 4. Analytics
![StockPilot Analytics](screenshots/analytics.png)

### 5. Settings
![StockPilot Settings](screenshots/settings.png)





## AI-Assisted Development

## AI-Assisted Development (Code0)

Code0 VS Code extension was used during development to review the StockPilot application.

### Activity 1: Security and Code Quality Review
- Reviewed backend API security.
- Identified missing authentication and authorization.
- Reviewed CORS configuration and error handling.
- Identified inventory management logic issues.
- Reviewed database operations and frontend validation.
- Generated recommendations for improving application reliability.

**Outcome:** Identified security risks, potential bugs, and areas for future improvement.


### Activity 2: Order Cancellation Logic Review
- Reviewed order creation and stock deduction.
- Identified missing inventory restoration when orders are cancelled.
- Evaluated MongoDB transaction-based solutions.
- Reviewed product references and stock consistency.

**Outcome:** Identified improvements for reliable order cancellation and inventory management.

### Activity 3: React Frontend Code Review
- Reviewed Products, Orders, Analytics, Settings, and App components.
- Identified form validation and quantity selection issues.
- Reviewed API error handling and state management.
- Identified opportunities to improve API configuration and performance.

**Outcome:** Generated recommendations to improve frontend reliability, validation, and maintainability.


## Future Improvements

- User authentication and role-based access.
- Export inventory and sales reports.
- Advanced analytics and charts.
- Pagination and advanced filtering.
- Deployment to cloud hosting.

## Author

Developed as a MERN Stack Software Developer Intern assessment project.

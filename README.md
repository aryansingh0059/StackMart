# 🛒 ShopHub - Full-Stack E-Commerce Platform

A modern, full-stack e-commerce application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring a clean UI design, secure authentication, Razorpay payment integration, and automated CI/CD deployment pipeline.

![Tech Stack](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

### User Features
- 🔐 **Secure Authentication** - JWT-based authentication with password hashing
- 🛍️ **Product Browsing** - Search, filter by category, and view detailed product information
- 🛒 **Shopping Cart** - Add, update, and remove items with real-time updates
- 💳 **Razorpay Integration** - Secure payment processing with Razorpay
- 📦 **Order Management** - Track order history and status
- 📱 **Responsive Design** - Beautiful UI that works on all devices

### Admin Features
- 📊 **Product Management** - Create, update, and delete products
- 📋 **Order Management** - View all orders and update order status
- 👥 **User Management** - Role-based access control

### Technical Features
- ⚡ **Fast Performance** - Optimized with Vite and modern React practices
- 🎨 **Clean UI** - Modern design with TailwindCSS and custom components
- 🔄 **CI/CD Pipeline** - Automated deployment with GitHub Actions
- 🔒 **Secure** - Protected routes, input validation, and secure payment handling

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Razorpay** - Payment gateway integration

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Razorpay SDK** - Payment processing

### DevOps
- **GitHub Actions** - CI/CD automation
- **Render** - Backend hosting
- **Vercel** - Frontend hosting

## 📁 Project Structure

```
E-Commerce-Project/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── paymentController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── payment.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── Orders.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (free tier available)
- Razorpay account for payment integration
- Git

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd E-Commerce-Project
```

2. **Backend Setup**
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

Edit `backend/.env` and add your credentials:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install

# Create .env file
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### Running Locally

1. **Start Backend Server**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

2. **Start Frontend Development Server**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)

### Product Endpoints
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart Endpoints
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart` - Add to cart (Protected)
- `PUT /api/cart/:itemId` - Update cart item (Protected)
- `DELETE /api/cart/:itemId` - Remove from cart (Protected)
- `DELETE /api/cart` - Clear cart (Protected)

### Order Endpoints
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `GET /api/orders/admin/all` - Get all orders (Admin)

### Payment Endpoints
- `POST /api/payment/create-order` - Create Razorpay order (Protected)
- `POST /api/payment/verify` - Verify payment (Protected)

## 🚢 Deployment

### Backend Deployment (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
4. Add environment variables in Render dashboard
5. Copy the deploy hook URL for GitHub Actions

### Frontend Deployment (Vercel)

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the frontend directory
3. Link to your Vercel project
4. Add environment variables in Vercel dashboard
5. Get Vercel token and project IDs for GitHub Actions

### GitHub Actions Setup

Add these secrets to your GitHub repository:
- `RENDER_DEPLOY_HOOK` - Render deploy hook URL
- `VITE_API_URL` - Production API URL
- `VITE_RAZORPAY_KEY_ID` - Razorpay key ID
- `VERCEL_TOKEN` - Vercel deployment token
- `VERCEL_ORG_ID` - Vercel organization ID
- `VERCEL_PROJECT_ID` - Vercel project ID

Now, every push to the `main` branch will automatically deploy your application!

## 🎨 UI Design Philosophy

This project features a **clean, modern UI** with:
- Vibrant color palette with primary blues and secondary purples
- Smooth animations and transitions
- Glassmorphism effects and soft shadows
- Responsive grid layouts
- Custom TailwindCSS components
- Inter font family for modern typography

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Input validation
- Secure payment processing with Razorpay
- CORS configuration
- Environment variable protection

## 📱 Responsive Design

The application is fully responsive and tested on:
- Desktop (1920px and above)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for CV/Portfolio demonstration

## 🙏 Acknowledgments

- MongoDB for the database
- Razorpay for payment integration
- Vercel and Render for hosting
- TailwindCSS for the styling framework

---

**Note**: This is a portfolio project demonstrating full-stack development skills, CI/CD implementation, and modern web development practices.

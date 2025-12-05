# SmartGear - Full-Stack E-Commerce Platform

## 📌 Project Overview
A modern, production-ready e-commerce platform for technology products built with **Node.js**, **Express**, **MySQL**, and modern frontend technologies.

---

## 🛠️ Technologies Used

### Backend:
- **Node.js** & **Express.js** - RESTful API server
- **MySQL** - Relational database
- **Sequelize ORM** - Database modeling and queries
- **JWT (jsonwebtoken)** - Secure authentication
- **bcryptjs** - Password hashing and security
- **CORS** - Cross-origin resource sharing

### Frontend:
- **HTML5**, **CSS3**, **JavaScript (ES6+)**
- **Bootstrap 5** - Responsive framework
- **Fetch API** - Backend integration
- **LocalStorage** - Client-side caching

### Tools & Workflow:
- **npm** - Package management
- **nodemon** - Development auto-reload
- **Git** - Version control
- **VS Code** - Development environment

---

## ⚙️ Key Features Implemented

### 🔐 Authentication System
- User registration with email validation
- Secure login with JWT token generation
- Password hashing using bcrypt (10 salt rounds)
- Token-based session management
- Protected API routes

### 📦 Product Management
- **128 products** stored in MySQL database
- CRUD operations via RESTful API
- Category filtering (Gaming, Phones, Computers, Accessories)
- Search functionality
- Featured products system
- Real-time stock management

### 🛒 Shopping Cart System
- User-specific cart stored in MySQL
- Add/remove/update cart items via API
- Persistent cart data across sessions
- Cart synchronization between frontend and backend

### ❤️ Wishlist System
- Save favorite products to database
- User-specific wishlist management
- API-driven add/remove operations

### 📍 Address Management
- Multiple delivery addresses per user
- Default address selection
- Full CRUD operations
- Relational database structure

### 📊 Order Processing
- Order creation and tracking
- Order status management (pending, processing, shipped, delivered)
- Order history for each user
- Order items with product relationships

---

## 🗄️ Database Architecture

### Relational Database Design (7 Tables):

**Users Table:**
- User authentication and profile data
- Password hashing with bcrypt
- Role-based access (user/admin)

**Products Table:**
- Product catalog (128 items)
- Category, pricing, stock, ratings
- Featured products flag

**Orders & OrderItems:**
- Many-to-many relationship
- Order status tracking
- User order history

**Cart Table:**
- User-specific shopping cart
- Product quantity management

**Wishlist Table:**
- User favorite products
- Quick access to saved items

**Addresses Table:**
- Multiple addresses per user
- Default address selection

---

## 🌐 API Architecture

### RESTful Design:
- **6 API modules**: auth, products, cart, wishlist, addresses, orders
- **25+ endpoints** with proper HTTP methods
- JSON request/response format
- Error handling and validation
- CORS enabled for frontend integration

### Sample Endpoints:
```javascript
// Products with filtering
GET /api/products?category=phones&featured=true

// User cart management
POST /api/cart
{ "userId": 1, "productId": 5, "quantity": 2 }

// Authentication with JWT
POST /api/auth/login
{ "email": "user@example.com", "password": "password123" }
```

---

## 🎨 Frontend Features

- **Responsive Design** - Mobile, tablet, desktop optimized
- **Apple-Inspired UI** - Minimal, clean, professional
- **Dynamic Content** - API-driven product display
- **Loading States** - Spinner animations while fetching data
- **Error Handling** - Graceful fallback if API unavailable
- **Form Validation** - Client-side and server-side
- **Modern UX** - Smooth transitions and animations

---

## 🔗 Frontend-Backend Integration

### Data Flow:
```
User Action → Frontend JavaScript → Fetch API → 
Backend Route → Database Query → JSON Response → 
Frontend Display → User sees result
```

### Examples:
1. **Login**: User submits form → POST to `/api/auth/login` → JWT token returned → Saved to LocalStorage → User authenticated

2. **View Products**: Page loads → GET `/api/products` → MySQL query → 128 products returned → Displayed as cards

3. **Add to Cart**: User clicks button → POST to `/api/cart` → MySQL insert → Cart updated → Badge shows count

---

## 📈 Achievements & Learning Outcomes

### Backend Development:
✅ Built RESTful API from scratch with Express.js  
✅ Designed relational database schema (7 tables, proper relationships)  
✅ Implemented JWT authentication and authorization  
✅ Used Sequelize ORM for database operations  
✅ Applied bcrypt for secure password hashing  
✅ Handled async/await and Promises effectively  

### Database Management:
✅ MySQL database design with foreign keys  
✅ One-to-many and many-to-many relationships  
✅ Query optimization and indexing  
✅ Data validation and constraints  

### API Development:
✅ RESTful architecture principles  
✅ HTTP methods (GET, POST, PUT, DELETE)  
✅ Error handling and status codes  
✅ CORS configuration  
✅ JSON data serialization  

### Frontend Integration:
✅ Fetch API for HTTP requests  
✅ Async/await for API calls  
✅ Error handling with try-catch  
✅ Loading states and UX improvements  
✅ Token-based authentication flow  

---

## 📊 Project Statistics

- **Lines of Code**: 5,000+
- **Files**: 60+
- **API Endpoints**: 25+
- **Database Tables**: 7
- **Products**: 128
- **Technologies**: 12+
- **Development Time**: 2 weeks

---

## 🎓 Skills Demonstrated

### Technical Skills:
- Full-Stack JavaScript Development
- RESTful API Design & Implementation
- MySQL Database Design & Management
- ORM (Sequelize) Usage
- Authentication & Security (JWT, bcrypt)
- Async Programming (Promises, async/await)
- CRUD Operations
- Frontend-Backend Integration
- Error Handling & Validation
- Git Version Control

### Soft Skills:
- Problem Solving
- Code Organization & Structure
- Documentation Writing
- Project Planning & Architecture
- Debugging & Testing

---

## 🚀 How to Run

### Backend:
```bash
npm install
npm run dev
```

### Frontend:
```bash
# Use Live Server in VS Code
# or open homepage.html directly
```

### Test:
```bash
# View all products
http://localhost:5000/api/products

# Frontend
http://127.0.0.1:5500/homepage.html
```

---

## 📝 Future Improvements (Roadmap)

- [ ] Admin dashboard for product management
- [ ] Payment gateway integration (Stripe)
- [ ] Email notifications (NodeMailer)
- [ ] Product reviews and ratings
- [ ] Image upload functionality
- [ ] Advanced search with filters
- [ ] Order tracking with real-time updates
- [ ] Multi-language support

---

## 🏆 Use This for CV/Portfolio

### CV Description (Short):
```
Full-Stack E-Commerce Platform | Node.js, Express, MySQL, Sequelize, JWT
• Developed RESTful API with 25+ endpoints using Node.js and Express
• Designed MySQL database with 7 relational tables using Sequelize ORM
• Implemented JWT authentication and bcrypt password hashing
• Built responsive frontend with API integration (Fetch API)
• Managed 128 products with CRUD operations and user-specific cart/wishlist
```

### CV Description (Medium):
```
SmartGear - Full-Stack E-Commerce Platform
Technologies: Node.js, Express.js, MySQL, Sequelize, JWT, HTML/CSS, JavaScript, Bootstrap

• Architected and developed a full-stack e-commerce platform with RESTful API backend
• Built 6 API modules (auth, products, cart, wishlist, addresses, orders) with 25+ endpoints
• Designed relational MySQL database schema with 7 tables and proper foreign key relationships
• Implemented secure JWT authentication with bcrypt password hashing (bcryptjs)
• Developed user-specific shopping cart and wishlist system with database persistence
• Created responsive frontend with API integration using Fetch API and async/await
• Managed 128 products with category filtering, search, and dynamic content loading
• Applied error handling, data validation, and graceful fallback mechanisms
• Used Sequelize ORM for database operations and model relationships
```

---

**GitHub**: [Your Repository Link]  
**Live Demo**: [Your Demo Link]  
**Documentation**: Full API documentation in README.md


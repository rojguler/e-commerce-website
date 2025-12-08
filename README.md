# 🛍️ SmartGear E-Commerce Platform

A modern, full-stack e-commerce platform built with Node.js, Express, MySQL, and vanilla JavaScript. This project demonstrates a complete online shopping experience with user authentication, product management, shopping cart, wishlist, and order processing.

## 🚀 Live Demo

- **Frontend**: `http://localhost:3000` (Live Server)
- **Backend API**: `http://localhost:5000`
- **API Documentation**: `http://localhost:5000/`

## 📸 Screenshots

### 🏠 Homepage
![Homepage](screenshots/smhomepaage.png)

### 🛍️ Products Page
![Products Page](screenshots/smproductpage.png)

### 🛒 Shopping Cart
![Shopping Cart](screenshots/smcartpage.png)

### ❤️ Wishlist
![Wishlist](screenshots/smwishlistpgae.png)

### 🔐 Authentication
![Login Page](screenshots/smloginpage.png)
![Sign Up Page](screenshots/smsigninpage.png)

### 👤 User Account
![Account Page](screenshots/smaccountpage.png)
![Address Book](screenshots/smaddressbookpage.png)
![Track Order](screenshots/smtrackorderpage.png)

### 💳 Checkout & Payment
![Payment Options](screenshots/smpaymentoptionspage.png)

### 📄 Additional Pages
![About Us](screenshots/smaboutusoage.png)
![Contact Us](screenshots/smcontactuspage.png)
![Help Center](screenshots/smhelpcenterpage.png)
![Returns & Exchange](screenshots/smreturnsandexhangepage.png)
![Warranty](screenshots/smwarrantypage.png)
![Careers](screenshots/smcareerspage.png)
![Partners](screenshots/smpartnerpage.png)
![Press](screenshots/smpresspage.png)

## ✨ Features

### 🛍️ **Product Management**
- 81+ products with detailed information
- Category-based filtering (Gaming, Phones, Computers, Accessories)
- Advanced search functionality
- Product images with fallback handling
- Featured products showcase

### 👤 **User Authentication & Management**
- Secure user registration and login
- JWT-based authentication
- Password validation with strength requirements
- User profile management
- Secure logout functionality

### 🛒 **Shopping Cart System**
- Add/remove products from cart
- Quantity management
- Real-time price calculations
- Persistent cart storage (database + localStorage)
- Cart synchronization across sessions

### ❤️ **Wishlist Management**
- Add products to favorites
- Remove from wishlist
- User-specific wishlist storage
- Cross-device synchronization

### 💳 **Checkout & Payment**
- Multi-step checkout process
- Multiple payment methods:
  - Credit/Debit Card
  - PayPal
  - Cash on Delivery
- Form validation and error handling
- Order confirmation system

### 📦 **Order Management**
- Complete order processing
- Order tracking system
- Detailed order history
- Order status updates
- Modal-based order details view

### 🔒 **Security Features**
- JWT token authentication
- Input validation and sanitization
- Rate limiting protection
- Helmet security headers
- Password hashing with bcrypt
- CORS configuration

### 📱 **Responsive Design**
- Mobile-first approach
- Cross-browser compatibility
- Modern UI/UX design
- Smooth animations and transitions
- Accessible navigation

## 🛠️ Technology Stack

### **Backend**
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT (jsonwebtoken)
- **Security**: Helmet, bcrypt, express-rate-limit
- **Validation**: express-validator
- **Logging**: Morgan
- **Environment**: dotenv

### **Frontend**
- **Languages**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with modern design patterns
- **Icons**: Font Awesome
- **Responsive**: CSS Grid & Flexbox
- **HTTP Client**: Fetch API
- **Storage**: localStorage for client-side data

### **Database Schema**
- **Users**: User authentication and profiles
- **Products**: Product catalog with categories
- **Cart**: Shopping cart items
- **Wishlist**: User favorites
- **Orders**: Order management
- **OrderItems**: Order line items
- **Addresses**: User shipping addresses

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **MySQL** (v8.0 or higher)
- **npm** or **yarn**
- **Git**

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/smartgear-ecommerce.git
cd smartgear-ecommerce
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp ENV-TEMPLATE.txt .env

# Configure your .env file with:
# DB_HOST=localhost
# DB_USER=your_mysql_username
# DB_PASSWORD=your_mysql_password
# DB_NAME=smartgear_db
# PORT=5000
# JWT_SECRET=your_jwt_secret_key
# NODE_ENV=development
# FRONTEND_URL=http://localhost:3000

# Start the server
npm start
```

### 3. Database Setup
```bash
# Create MySQL database
mysql -u root -p
CREATE DATABASE smartgear_db;

# The server will automatically create tables on first run
```

### 4. Frontend Setup
```bash
# Navigate to project root
cd ..

# Use Live Server extension in VS Code or any HTTP server
# Or use Python's built-in server:
python -m http.server 3000

# Or use Node.js serve:
npx serve . -p 3000
```

### 5. Seed Database (Optional)
```bash
# Add sample products to database
node backend/seed-products.js
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products?category=gaming` - Filter by category
- `GET /api/products?featured=true` - Get featured products

### Cart
- `GET /api/cart/user/:userId` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove from cart

### Wishlist
- `GET /api/wishlist/user/:userId` - Get user's wishlist
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist/:id` - Remove from wishlist

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/user/:userId` - Get user's orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status (Admin)

### Addresses
- `GET /api/addresses/user/:userId` - Get user's addresses
- `POST /api/addresses` - Add new address
- `PUT /api/addresses/:id` - Update address
- `DELETE /api/addresses/:id` - Delete address

## 📁 Project Structure

```
smartgear-ecommerce/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── middleware/
│   │   ├── auth.js               # Authentication middleware
│   │   ├── validation.js         # Request validation
│   │   ├── validationRules.js    # Validation rules
│   │   └── errorHandler.js       # Error handling
│   ├── models/
│   │   ├── User.js               # User model
│   │   ├── Product.js            # Product model
│   │   ├── Cart.js               # Cart model
│   │   ├── Wishlist.js           # Wishlist model
│   │   ├── Order.js              # Order model
│   │   ├── OrderItem.js          # Order items model
│   │   └── Address.js            # Address model
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── products.js           # Product routes
│   │   ├── cart.js               # Cart routes
│   │   ├── wishlist.js           # Wishlist routes
│   │   ├── orders.js             # Order routes
│   │   └── addresses.js          # Address routes
│   ├── server.js                 # Main server file
│   ├── seed-products.js          # Database seeding script
│   └── package.json              # Backend dependencies
├── frontend/
│   ├── homepage.html             # Landing page
│   ├── Products.html             # Product catalog
│   ├── Checkout.html             # Checkout process
│   ├── account.html              # User account
│   ├── track-order.html          # Order tracking
│   ├── login.html                # Login page
│   ├── sign-up.html              # Registration page
│   ├── cart.html                 # Shopping cart
│   ├── wishlist.html             # Wishlist page
│   ├── styles.css                # Main stylesheet
│   ├── navbar-styles.css         # Navigation styles
│   ├── footer-modern.css         # Footer styles
│   ├── config.js                 # API configuration
│   ├── Products.js               # Product functionality
│   ├── homepage.js               # Homepage functionality
│   ├── shared.js                 # Shared utilities
│   └── navbar-include.js         # Navigation functionality
├── Gallery/                      # Product images
├── .env                          # Environment variables
├── ENV-TEMPLATE.txt              # Environment template
├── package.json                  # Root package.json
└── README.md                     # This file
```

## 🎨 Design Features

- **Modern UI/UX**: Clean, professional design with intuitive navigation
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects, smooth transitions, and animations
- **Color Scheme**: Professional color palette with brand consistency
- **Typography**: Modern, readable fonts with proper hierarchy
- **Icons**: Font Awesome icons for enhanced user experience

## 🔧 Configuration

### Environment Variables
```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=smartgear_db
PORT=5000
JWT_SECRET=your_super_secret_jwt_key
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Database Configuration
The application uses MySQL with Sequelize ORM. Database tables are automatically created on server startup.

## 🧪 Testing

### Manual Testing
1. **User Registration/Login**: Test user creation and authentication
2. **Product Browsing**: Test product listing and filtering
3. **Shopping Cart**: Test add/remove/update cart items
4. **Wishlist**: Test add/remove from favorites
5. **Checkout Process**: Test complete order flow
6. **Order Tracking**: Test order history and details

### API Testing
Use tools like Postman or curl to test API endpoints:

```bash
# Test server health
curl http://localhost:5000/api/health

# Test product listing
curl http://localhost:5000/api/products

# Test user registration
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"Test123"}'
```

## 🚀 Deployment

### Production Deployment
1. Set up a production MySQL database
2. Configure environment variables for production
3. Use PM2 for process management
4. Set up reverse proxy with Nginx
5. Enable HTTPS with SSL certificates
6. Configure domain and DNS

### Docker Deployment (Optional)
```dockerfile
# Dockerfile example
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Font Awesome for icons
- Bootstrap for responsive utilities
- Express.js community for excellent documentation
- MySQL and Sequelize teams for robust database tools

## 📊 Project Stats

- **Total Files**: 50+
- **Lines of Code**: 5000+
- **Database Tables**: 7
- **API Endpoints**: 25+
- **Frontend Pages**: 10+
- **Features**: 15+

---

⭐ **Star this repository if you found it helpful!**

🔄 **Feel free to fork and customize for your own projects!**
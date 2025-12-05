# Backend Middleware Documentation

This directory contains all middleware functions for the SmartGear API.

## 📁 Middleware Files

### 1. **auth.js** - Authentication & Authorization
Handles JWT token verification and role-based access control.

**Middleware Functions:**
- `authenticate` - Verifies JWT token and attaches user to request
- `authorizeAdmin` - Ensures user has admin privileges
- `optionalAuth` - Attaches user if token exists, but doesn't block request

**Usage Example:**
```javascript
// Protect route (requires login)
router.get('/profile', authenticate, (req, res) => {
  res.json({ user: req.user });
});

// Admin-only route
router.delete('/users/:id', authenticate, authorizeAdmin, (req, res) => {
  // Delete user
});
```

---

### 2. **validation.js** - Request Validation
Handles validation error checking using express-validator.

**Middleware Functions:**
- `validateRequest` - Checks for validation errors and returns formatted response

**Usage Example:**
```javascript
router.post('/register', 
  authValidation.register,  // Validation rules
  validateRequest,          // Check for errors
  (req, res) => {
    // Process request
  }
);
```

---

### 3. **validationRules.js** - Validation Rule Definitions
Contains all validation rules for different API endpoints.

**Available Validation Rules:**
- `authValidation` - User registration and login
- `productValidation` - Product CRUD operations
- `cartValidation` - Shopping cart operations
- `orderValidation` - Order management
- `addressValidation` - Address management
- `wishlistValidation` - Wishlist operations

**Example Rules:**
```javascript
const { authValidation } = require('./validationRules');

// Register validation
authValidation.register = [
  body('name').notEmpty().isLength({ min: 2, max: 100 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];
```

---

### 4. **errorHandler.js** - Error Handling
Centralized error handling for the entire application.

**Components:**
- `AppError` - Custom error class for operational errors
- `errorHandler` - Global error handler middleware
- `asyncHandler` - Wraps async functions to catch errors
- `notFound` - Handles 404 errors
- `handleSequelizeError` - Handles database-specific errors

**Usage Example:**
```javascript
// Throwing custom errors
throw new AppError('User not found', 404);

// Wrapping async routes
router.get('/users', asyncHandler(async (req, res) => {
  const users = await User.findAll();
  res.json(users);
}));
```

---

## 🔒 Security Features

### Rate Limiting
Applied to all API routes:
- General API: 100 requests per 15 minutes
- Auth routes: 5 requests per 15 minutes

### Helmet.js
Adds security headers:
- XSS Protection
- Content Security Policy
- HTTP Strict Transport Security
- And more...

### Input Validation
All user inputs are validated:
- Type checking
- Length validation
- Format validation (email, phone, etc.)
- Custom business logic validation

---

## 🛡️ Error Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "count": 10
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

### Validation Error Response
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "field": "email",
      "message": "Please provide a valid email",
      "value": "invalid-email"
    }
  ]
}
```

---

## 🚀 Best Practices

### 1. Always Use asyncHandler
Wrap all async route handlers:
```javascript
// ✅ Good
router.get('/users', asyncHandler(async (req, res) => {
  const users = await User.findAll();
  res.json(users);
}));

// ❌ Bad
router.get('/users', async (req, res) => {
  const users = await User.findAll(); // Unhandled promise rejection
  res.json(users);
});
```

### 2. Use Custom Errors
Throw AppError for operational errors:
```javascript
// ✅ Good
if (!user) {
  throw new AppError('User not found', 404);
}

// ❌ Bad
if (!user) {
  return res.status(404).json({ error: 'User not found' });
}
```

### 3. Validate All Inputs
Always validate user inputs:
```javascript
router.post('/users', 
  userValidation.create,
  validateRequest,
  asyncHandler(async (req, res) => {
    // Input is now validated
  })
);
```

### 4. Protect Sensitive Routes
Use authentication middleware:
```javascript
// Public route
router.get('/products', getProducts);

// Protected route
router.post('/orders', authenticate, createOrder);

// Admin-only route
router.delete('/users/:id', authenticate, authorizeAdmin, deleteUser);
```

---

## 📝 Adding New Middleware

### Step 1: Create Middleware File
```javascript
// backend/middleware/myMiddleware.js
const myMiddleware = (req, res, next) => {
  // Middleware logic
  next();
};

module.exports = myMiddleware;
```

### Step 2: Import in Routes
```javascript
const myMiddleware = require('../middleware/myMiddleware');

router.get('/endpoint', myMiddleware, handler);
```

### Step 3: Document It
Add documentation to this README.

---

## 🔧 Configuration

### Environment Variables
```env
# Required for JWT authentication
JWT_SECRET=your_secret_key_here

# Optional for error handling
NODE_ENV=development  # or 'production'
```

---

## 📚 Additional Resources

- [Express.js Middleware Guide](https://expressjs.com/en/guide/using-middleware.html)
- [express-validator Documentation](https://express-validator.github.io/docs/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)
- [Helmet.js Documentation](https://helmetjs.github.io/)

---

**Last Updated:** 2025-01-13  
**Version:** 1.0.0


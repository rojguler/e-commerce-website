const { body, param, query } = require('express-validator');

/**
 * Validation Rules for Authentication
 */
const authValidation = {
  register: [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Please provide a valid email address')
      .normalizeEmail(),
    
    body('password')
      .notEmpty().withMessage('Password is required')
      .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number')
  ],
  
  login: [
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Please provide a valid email'),
    
    body('password')
      .notEmpty().withMessage('Password is required')
  ]
};

/**
 * Validation Rules for Products
 */
const productValidation = {
  create: [
    body('name')
      .trim()
      .notEmpty().withMessage('Product name is required')
      .isLength({ min: 3, max: 255 }).withMessage('Product name must be between 3 and 255 characters'),
    
    body('price')
      .notEmpty().withMessage('Price is required')
      .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    
    body('category')
      .trim()
      .notEmpty().withMessage('Category is required')
      .isIn(['gaming', 'phones', 'computers', 'accessories']).withMessage('Invalid category'),
    
    body('description')
      .optional()
      .trim()
      .isLength({ max: 2000 }).withMessage('Description must be less than 2000 characters'),
    
    body('stock')
      .optional()
      .isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
    
    body('rating')
      .optional()
      .isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5'),
    
    body('featured')
      .optional()
      .isBoolean().withMessage('Featured must be a boolean')
  ],
  
  update: [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 3, max: 255 }).withMessage('Product name must be between 3 and 255 characters'),
    
    body('price')
      .optional()
      .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    
    body('category')
      .optional()
      .trim()
      .isIn(['gaming', 'phones', 'computers', 'accessories']).withMessage('Invalid category'),
    
    body('stock')
      .optional()
      .isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
    
    body('rating')
      .optional()
      .isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5')
  ],
  
  getById: [
    param('id')
      .isInt({ min: 1 }).withMessage('Invalid product ID')
  ]
};

/**
 * Validation Rules for Cart
 */
const cartValidation = {
  addToCart: [
    body('userId')
      .notEmpty().withMessage('User ID is required')
      .isInt({ min: 1 }).withMessage('Invalid user ID'),
    
    body('productId')
      .notEmpty().withMessage('Product ID is required')
      .isInt({ min: 1 }).withMessage('Invalid product ID'),
    
    body('quantity')
      .optional()
      .isInt({ min: 1, max: 100 }).withMessage('Quantity must be between 1 and 100')
  ],
  
  updateCart: [
    param('id')
      .isInt({ min: 1 }).withMessage('Invalid cart item ID'),
    
    body('quantity')
      .notEmpty().withMessage('Quantity is required')
      .isInt({ min: 1, max: 100 }).withMessage('Quantity must be between 1 and 100')
  ],
  
  getUserId: [
    param('userId')
      .isInt({ min: 1 }).withMessage('Invalid user ID')
  ]
};

/**
 * Validation Rules for Orders
 */
const orderValidation = {
  create: [
    body('userId')
      .notEmpty().withMessage('User ID is required')
      .isInt({ min: 1 }).withMessage('Invalid user ID'),
    
    body('items')
      .notEmpty().withMessage('Order items are required')
      .isArray({ min: 1 }).withMessage('Order must contain at least one item'),
    
    body('items.*.productId')
      .isInt({ min: 1 }).withMessage('Invalid product ID'),
    
    body('items.*.quantity')
      .isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
    
    body('items.*.price')
      .isFloat({ min: 0 }).withMessage('Price must be positive'),
    
    body('totalAmount')
      .notEmpty().withMessage('Total amount is required')
      .isFloat({ min: 0 }).withMessage('Total amount must be positive'),
    
    body('paymentMethod')
      .optional()
      .isIn(['credit_card', 'debit_card', 'paypal', 'cash_on_delivery']).withMessage('Invalid payment method'),
    
    body('shippingAddress')
      .optional()
      .trim()
      .isLength({ max: 500 }).withMessage('Shipping address is too long')
  ],
  
  updateStatus: [
    param('id')
      .isInt({ min: 1 }).withMessage('Invalid order ID'),
    
    body('status')
      .notEmpty().withMessage('Status is required')
      .isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled']).withMessage('Invalid order status')
  ]
};

/**
 * Validation Rules for Addresses
 */
const addressValidation = {
  create: [
    body('userId')
      .notEmpty().withMessage('User ID is required')
      .isInt({ min: 1 }).withMessage('Invalid user ID'),
    
    body('title')
      .trim()
      .notEmpty().withMessage('Address title is required')
      .isLength({ max: 50 }).withMessage('Title must be less than 50 characters'),
    
    body('fullName')
      .trim()
      .notEmpty().withMessage('Full name is required')
      .isLength({ min: 2, max: 100 }).withMessage('Full name must be between 2 and 100 characters'),
    
    body('phone')
      .trim()
      .notEmpty().withMessage('Phone number is required')
      .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/).withMessage('Invalid phone number'),
    
    body('addressLine1')
      .trim()
      .notEmpty().withMessage('Address line 1 is required')
      .isLength({ max: 200 }).withMessage('Address line 1 is too long'),
    
    body('city')
      .trim()
      .notEmpty().withMessage('City is required')
      .isLength({ max: 100 }).withMessage('City name is too long'),
    
    body('zipCode')
      .trim()
      .notEmpty().withMessage('Zip code is required')
      .isLength({ max: 20 }).withMessage('Zip code is too long')
  ]
};

/**
 * Validation Rules for Wishlist
 */
const wishlistValidation = {
  add: [
    body('userId')
      .notEmpty().withMessage('User ID is required')
      .isInt({ min: 1 }).withMessage('Invalid user ID'),
    
    body('productId')
      .notEmpty().withMessage('Product ID is required')
      .isInt({ min: 1 }).withMessage('Invalid product ID')
  ]
};

module.exports = {
  authValidation,
  productValidation,
  cartValidation,
  orderValidation,
  addressValidation,
  wishlistValidation
};


const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const { sequelize, testConnection } = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorHandler');
require('dotenv').config();

// Express app oluştur
const app = express();

// Security Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable for development
  crossOriginEmbedderPolicy: false
}));

// Rate Limiting - Prevent brute force attacks
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    success: false,
    error: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Apply rate limiting to all routes
app.use('/api/', limiter);

// Stricter rate limiting for authentication routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login/register requests per windowMs
  message: {
    success: false,
    error: 'Too many authentication attempts, please try again later.'
  }
});

// CORS Configuration - Allow all origins for development
app.use(cors({
  origin: true, // Allow all origins
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  optionsSuccessStatus: 200
}));

// Body Parser Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging Middleware (Morgan)
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Database bağlantısını test et
testConnection();

// Routes
app.use('/api/auth', authLimiter, require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/wishlist', require('./routes/wishlist'));
app.use('/api/addresses', require('./routes/addresses'));

// Health Check Route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'SmartGear API çalışıyor! 🚀',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    endpoints: {
      auth: '/api/auth - Authentication (login, register)',
      products: '/api/products - Product catalog',
      orders: '/api/orders - Order management',
      cart: '/api/cart - Shopping cart',
      wishlist: '/api/wishlist - User wishlist',
      addresses: '/api/addresses - User addresses'
    },
    security: {
      rateLimit: '100 requests per 15 minutes',
      authRateLimit: '5 attempts per 15 minutes'
    }
  });
});

// API Info Route
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'SmartGear RESTful API',
    version: '1.0.0',
    documentation: 'See README.md for full API documentation'
  });
});

// 404 Not Found Handler
app.use(notFound);

// Global Error Handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Database senkronizasyonu ve sunucuyu başlat
const startServer = async () => {
  try {
    // Tabloları oluştur (sadece eksik olanlar)
    await sequelize.sync();
    console.log('📊 Database tabloları senkronize edildi');
    
    // Sunucuyu başlat
    app.listen(PORT, () => {
      console.log(`🚀 Server ${PORT} portunda çalışıyor`);
      console.log(`📍 http://localhost:${PORT}`);
      console.log(`📄 API Docs: http://localhost:${PORT}/`);
    });
  } catch (error) {
    console.error('❌ Sunucu başlatma hatası:', error);
    process.exit(1);
  }
};

startServer();


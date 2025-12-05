const router = require('express').Router();
const { User } = require('../models');
const jwt = require('jsonwebtoken');
const { authenticate } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');
const { authValidation } = require('../middleware/validationRules');
const { asyncHandler, AppError } = require('../middleware/errorHandler');

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/register', authValidation.register, validateRequest, asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  
  // Email kontrolü
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new AppError('Bu email zaten kayıtlı', 400);
  }
  
  // Yeni kullanıcı oluştur
  const user = await User.create({ name, email, password });
  
  // JWT token oluştur
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  res.status(201).json({
    success: true,
    message: 'Kayıt başarılı',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}));

/**
 * @route   POST /api/auth/login
 * @desc    Login user and return JWT token
 * @access  Public
 */
router.post('/login', authValidation.login, validateRequest, asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  // Kullanıcıyı bul
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new AppError('Email veya şifre hatalı', 401);
  }
  
  // Şifre kontrolü
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError('Email veya şifre hatalı', 401);
  }
  
  // JWT token oluştur
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  res.json({
    success: true,
    message: 'Giriş başarılı',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}));

/**
 * @route   GET /api/auth/me
 * @desc    Get current user profile
 * @access  Private (requires authentication)
 */
router.get('/me', authenticate, asyncHandler(async (req, res) => {
  // req.user is set by authenticate middleware
  res.json({
    success: true,
    data: req.user
  });
}));

module.exports = router;


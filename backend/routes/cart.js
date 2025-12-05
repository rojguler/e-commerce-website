const router = require('express').Router();
const { Cart, Product } = require('../models');
const { authenticate, optionalAuth } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');
const { cartValidation } = require('../middleware/validationRules');
const { asyncHandler, AppError } = require('../middleware/errorHandler');

/**
 * @route   GET /api/cart/:userId
 * @desc    Get user's cart items
 * @access  Private
 */
router.get('/:userId', cartValidation.getUserId, validateRequest, asyncHandler(async (req, res) => {
  const cartItems = await Cart.findAll({
    where: { userId: req.params.userId },
    include: [
      {
        model: Product,
        as: 'product'
      }
    ]
  });
  
  res.json({
    success: true,
    count: cartItems.length,
    data: cartItems
  });
}));

/**
 * @route   POST /api/cart
 * @desc    Add item to cart
 * @access  Private
 */
router.post('/', cartValidation.addToCart, validateRequest, asyncHandler(async (req, res) => {
  const { userId, productId, quantity } = req.body;
  
  // Ürün var mı kontrol et
  const product = await Product.findByPk(productId);
  if (!product) {
    throw new AppError('Ürün bulunamadı', 404);
  }
  
  // Ürün zaten sepette mi kontrol et
  const existingItem = await Cart.findOne({
    where: { userId, productId }
  });
  
  if (existingItem) {
    // Varsa miktarı artır
    await existingItem.update({
      quantity: existingItem.quantity + (quantity || 1)
    });
    
    res.json({
      success: true,
      message: 'Sepet güncellendi',
      data: existingItem
    });
  } else {
    // Yoksa yeni ekle
    const cartItem = await Cart.create({
      userId,
      productId,
      quantity: quantity || 1
    });
    
    res.status(201).json({
      success: true,
      message: 'Sepete eklendi',
      data: cartItem
    });
  }
}));

/**
 * @route   PUT /api/cart/:id
 * @desc    Update cart item quantity
 * @access  Private
 */
router.put('/:id', cartValidation.updateCart, validateRequest, asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cartItem = await Cart.findByPk(req.params.id);
  
  if (!cartItem) {
    throw new AppError('Sepet öğesi bulunamadı', 404);
  }
  
  await cartItem.update({ quantity });
  
  res.json({
    success: true,
    message: 'Sepet güncellendi',
    data: cartItem
  });
}));

/**
 * @route   DELETE /api/cart/:id
 * @desc    Remove item from cart
 * @access  Private
 */
router.delete('/:id', asyncHandler(async (req, res) => {
  const cartItem = await Cart.findByPk(req.params.id);
  
  if (!cartItem) {
    throw new AppError('Sepet öğesi bulunamadı', 404);
  }
  
  await cartItem.destroy();
  
  res.json({
    success: true,
    message: 'Sepetten kaldırıldı'
  });
}));

/**
 * @route   DELETE /api/cart/user/:userId
 * @desc    Clear entire cart
 * @access  Private
 */
router.delete('/user/:userId', cartValidation.getUserId, validateRequest, asyncHandler(async (req, res) => {
  await Cart.destroy({
    where: { userId: req.params.userId }
  });
  
  res.json({
    success: true,
    message: 'Sepet temizlendi'
  });
}));

module.exports = router;


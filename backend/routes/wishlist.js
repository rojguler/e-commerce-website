const router = require('express').Router();
const { Wishlist, Product } = require('../models');
const { validateRequest } = require('../middleware/validation');
const { wishlistValidation, cartValidation } = require('../middleware/validationRules');
const { asyncHandler, AppError } = require('../middleware/errorHandler');

/**
 * @route   GET /api/wishlist/:userId
 * @desc    Get user's wishlist items
 * @access  Private
 */
router.get('/:userId', cartValidation.getUserId, validateRequest, asyncHandler(async (req, res) => {
  const wishlistItems = await Wishlist.findAll({
    where: { userId: req.params.userId },
    include: [
      {
        model: Product,
        as: 'product'
      }
    ],
    order: [['createdAt', 'DESC']]
  });
  
  res.json({
    success: true,
    count: wishlistItems.length,
    data: wishlistItems
  });
}));

/**
 * @route   POST /api/wishlist
 * @desc    Add item to wishlist
 * @access  Private
 */
router.post('/', wishlistValidation.add, validateRequest, asyncHandler(async (req, res) => {
  const { userId, productId } = req.body;
  
  // Ürün var mı kontrol et
  const product = await Product.findByPk(productId);
  if (!product) {
    throw new AppError('Ürün bulunamadı', 404);
  }
  
  // Ürün zaten wishlist'te mi kontrol et
  const existingItem = await Wishlist.findOne({
    where: { userId, productId }
  });
  
  if (existingItem) {
    throw new AppError('Ürün zaten favorilerde', 400);
  }
  
  // Yeni ekle
  const wishlistItem = await Wishlist.create({
    userId,
    productId
  });
  
  res.status(201).json({
    success: true,
    message: 'Favorilere eklendi',
    data: wishlistItem
  });
}));

/**
 * @route   DELETE /api/wishlist/:id
 * @desc    Remove item from wishlist
 * @access  Private
 */
router.delete('/:id', asyncHandler(async (req, res) => {
  const wishlistItem = await Wishlist.findByPk(req.params.id);
  
  if (!wishlistItem) {
    throw new AppError('Favori öğesi bulunamadı', 404);
  }
  
  await wishlistItem.destroy();
  
  res.json({
    success: true,
    message: 'Favorilerden kaldırıldı'
  });
}));

/**
 * @route   DELETE /api/wishlist/user/:userId
 * @desc    Clear entire wishlist
 * @access  Private
 */
router.delete('/user/:userId', cartValidation.getUserId, validateRequest, asyncHandler(async (req, res) => {
  await Wishlist.destroy({
    where: { userId: req.params.userId }
  });
  
  res.json({
    success: true,
    message: 'Favoriler temizlendi'
  });
}));

module.exports = router;

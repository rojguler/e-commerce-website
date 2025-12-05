const router = require('express').Router();
const { Address } = require('../models');
const { validateRequest } = require('../middleware/validation');
const { addressValidation, cartValidation } = require('../middleware/validationRules');
const { asyncHandler, AppError } = require('../middleware/errorHandler');

/**
 * @route   GET /api/addresses/:userId
 * @desc    Get user's addresses
 * @access  Private
 */
router.get('/:userId', cartValidation.getUserId, validateRequest, asyncHandler(async (req, res) => {
  const addresses = await Address.findAll({
    where: { userId: req.params.userId },
    order: [['isDefault', 'DESC'], ['createdAt', 'DESC']]
  });
  
  res.json({
    success: true,
    count: addresses.length,
    data: addresses
  });
}));

/**
 * @route   POST /api/addresses
 * @desc    Add new address
 * @access  Private
 */
router.post('/', addressValidation.create, validateRequest, asyncHandler(async (req, res) => {
  const { userId, title, fullName, phone, addressLine1, addressLine2, city, state, zipCode, country, isDefault } = req.body;
  
  // Eğer default yapılıyorsa, diğerlerini default olmaktan çıkar
  if (isDefault) {
    await Address.update(
      { isDefault: false },
      { where: { userId } }
    );
  }
  
  const address = await Address.create({
    userId,
    title,
    fullName,
    phone,
    addressLine1,
    addressLine2,
    city,
    state,
    zipCode,
    country,
    isDefault: isDefault || false
  });
  
  res.status(201).json({
    success: true,
    message: 'Adres eklendi',
    data: address
  });
}));

/**
 * @route   PUT /api/addresses/:id
 * @desc    Update address
 * @access  Private
 */
router.put('/:id', asyncHandler(async (req, res) => {
  const address = await Address.findByPk(req.params.id);
  
  if (!address) {
    throw new AppError('Adres bulunamadı', 404);
  }
  
  // Eğer default yapılıyorsa, diğerlerini default olmaktan çıkar
  if (req.body.isDefault) {
    await Address.update(
      { isDefault: false },
      { where: { userId: address.userId } }
    );
  }
  
  await address.update(req.body);
  
  res.json({
    success: true,
    message: 'Adres güncellendi',
    data: address
  });
}));

/**
 * @route   DELETE /api/addresses/:id
 * @desc    Delete address
 * @access  Private
 */
router.delete('/:id', asyncHandler(async (req, res) => {
  const address = await Address.findByPk(req.params.id);
  
  if (!address) {
    throw new AppError('Adres bulunamadı', 404);
  }
  
  await address.destroy();
  
  res.json({
    success: true,
    message: 'Adres silindi'
  });
}));

module.exports = router;

const router = require('express').Router();
const { Product } = require('../models');
const { Op } = require('sequelize');
const { authenticate, authorizeAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');
const { productValidation } = require('../middleware/validationRules');
const { asyncHandler, AppError } = require('../middleware/errorHandler');

/**
 * @route   GET /api/products
 * @desc    Get all products with optional filtering
 * @access  Public
 * @query   category, search, featured, limit
 */
router.get('/', asyncHandler(async (req, res) => {
  const { category, search, featured, limit } = req.query;
  
  // Filtreleme için where objesi
  let where = {};
  
  if (category) {
    where.category = category;
  }
  
  if (search) {
    where.name = { [Op.like]: `%${search}%` };
  }
  
  if (featured) {
    where.featured = featured === 'true';
  }
  
  const products = await Product.findAll({
    where,
    limit: limit ? parseInt(limit) : undefined,
    order: [['createdAt', 'DESC']]
  });
  
  res.json({
    success: true,
    count: products.length,
    data: products
  });
}));

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 * @access  Public
 */
router.get('/:id', productValidation.getById, validateRequest, asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  
  if (!product) {
    throw new AppError('Ürün bulunamadı', 404);
  }
  
  res.json({
    success: true,
    data: product
  });
}));

/**
 * @route   POST /api/products
 * @desc    Create new product (Admin only)
 * @access  Private/Admin
 */
router.post('/', authenticate, authorizeAdmin, productValidation.create, validateRequest, asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  
  res.status(201).json({
    success: true,
    message: 'Ürün başarıyla oluşturuldu',
    data: product
  });
}));

/**
 * @route   PUT /api/products/:id
 * @desc    Update product (Admin only)
 * @access  Private/Admin
 */
router.put('/:id', authenticate, authorizeAdmin, productValidation.getById, productValidation.update, validateRequest, asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  
  if (!product) {
    throw new AppError('Ürün bulunamadı', 404);
  }
  
  await product.update(req.body);
  
  res.json({
    success: true,
    message: 'Ürün başarıyla güncellendi',
    data: product
  });
}));

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete product (Admin only)
 * @access  Private/Admin
 */
router.delete('/:id', authenticate, authorizeAdmin, productValidation.getById, validateRequest, asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  
  if (!product) {
    throw new AppError('Ürün bulunamadı', 404);
  }
  
  await product.destroy();
  
  res.json({
    success: true,
    message: 'Ürün başarıyla silindi'
  });
}));

module.exports = router;


const router = require('express').Router();
const { Order, OrderItem, Product, User } = require('../models');
const { authenticate, authorizeAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');
const { orderValidation, cartValidation } = require('../middleware/validationRules');
const { asyncHandler, AppError } = require('../middleware/errorHandler');

/**
 * @route   GET /api/orders
 * @desc    Get all orders (Admin only)
 * @access  Private/Admin
 */
router.get('/', authenticate, authorizeAdmin, asyncHandler(async (req, res) => {
  const orders = await Order.findAll({
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email']
      },
      {
        model: OrderItem,
        as: 'items',
        include: [
          {
            model: Product,
            as: 'product'
          }
        ]
      }
    ],
    order: [['createdAt', 'DESC']]
  });
  
  res.json({
    success: true,
    count: orders.length,
    data: orders
  });
}));

/**
 * @route   GET /api/orders/user/:userId
 * @desc    Get user's orders
 * @access  Private
 */
router.get('/user/:userId', cartValidation.getUserId, validateRequest, asyncHandler(async (req, res) => {
  const orders = await Order.findAll({
    where: { userId: req.params.userId },
    include: [
      {
        model: OrderItem,
        as: 'items',
        include: [
          {
            model: Product,
            as: 'product'
          }
        ]
      }
    ],
    order: [['createdAt', 'DESC']]
  });
  
  res.json({
    success: true,
    count: orders.length,
    data: orders
  });
}));

/**
 * @route   GET /api/orders/:id
 * @desc    Get order details by ID
 * @access  Private
 */
router.get('/:id', asyncHandler(async (req, res) => {
  const order = await Order.findByPk(req.params.id, {
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email', 'phone']
      },
      {
        model: OrderItem,
        as: 'items',
        include: [
          {
            model: Product,
            as: 'product'
          }
        ]
      }
    ]
  });
  
  if (!order) {
    throw new AppError('Sipariş bulunamadı', 404);
  }
  
  res.json({
    success: true,
    data: order
  });
}));

/**
 * @route   POST /api/orders
 * @desc    Create new order
 * @access  Private
 */
router.post('/', authenticate, orderValidation.create, validateRequest, asyncHandler(async (req, res) => {
  const { userId, items, totalAmount, paymentMethod, shippingAddress } = req.body;
  
  // Sipariş oluştur
  const order = await Order.create({
    userId,
    totalAmount,
    paymentMethod,
    shippingAddress,
    status: 'pending',
    trackingNumber: `TRK${Date.now()}`
  });
  
  // Sipariş ürünlerini ekle
  if (items && items.length > 0) {
    const orderItems = items.map(item => ({
      orderId: order.id,
      productId: item.productId,
      quantity: item.quantity,
      price: item.price
    }));
    
    await OrderItem.bulkCreate(orderItems);
  }
  
  // Sipariş detaylarını getir
  const orderWithDetails = await Order.findByPk(order.id, {
    include: [
      {
        model: OrderItem,
        as: 'items',
        include: [
          {
            model: Product,
            as: 'product'
          }
        ]
      }
    ]
  });
  
  res.status(201).json({
    success: true,
    message: 'Sipariş oluşturuldu',
    data: orderWithDetails
  });
}));

/**
 * @route   PUT /api/orders/:id/status
 * @desc    Update order status (Admin only)
 * @access  Private/Admin
 */
router.put('/:id/status', authenticate, authorizeAdmin, orderValidation.updateStatus, validateRequest, asyncHandler(async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByPk(req.params.id);
  
  if (!order) {
    throw new AppError('Sipariş bulunamadı', 404);
  }
  
  await order.update({ status });
  
  res.json({
    success: true,
    message: 'Sipariş durumu güncellendi',
    data: order
  });
}));

/**
 * @route   DELETE /api/orders/:id
 * @desc    Cancel order
 * @access  Private
 */
router.delete('/:id', asyncHandler(async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  
  if (!order) {
    throw new AppError('Sipariş bulunamadı', 404);
  }
  
  // Sadece pending durumundaki siparişler iptal edilebilir
  if (order.status !== 'pending') {
    throw new AppError('Bu sipariş iptal edilemez', 400);
  }
  
  await order.update({ status: 'cancelled' });
  
  res.json({
    success: true,
    message: 'Sipariş iptal edildi'
  });
}));

module.exports = router;


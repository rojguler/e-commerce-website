const User = require('./User');
const Product = require('./Product');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Cart = require('./Cart');
const Wishlist = require('./Wishlist');
const Address = require('./Address');

// İlişkileri tanımla

// User - Order ilişkisi (Bir kullanıcının birçok siparişi olabilir)
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Order - OrderItem ilişkisi (Bir siparişte birçok ürün olabilir)
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Product - OrderItem ilişkisi (Bir ürün birçok siparişte olabilir)
Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// User - Cart ilişkisi (Bir kullanıcının birçok sepet ürünü olabilir)
User.hasMany(Cart, { foreignKey: 'userId', as: 'cart' });
Cart.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Product - Cart ilişkisi
Product.hasMany(Cart, { foreignKey: 'productId', as: 'cartItems' });
Cart.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// User - Wishlist ilişkisi (Bir kullanıcının birçok favori ürünü olabilir)
User.hasMany(Wishlist, { foreignKey: 'userId', as: 'wishlist' });
Wishlist.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Product - Wishlist ilişkisi
Product.hasMany(Wishlist, { foreignKey: 'productId', as: 'wishlistItems' });
Wishlist.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// User - Address ilişkisi (Bir kullanıcının birçok adresi olabilir)
User.hasMany(Address, { foreignKey: 'userId', as: 'addresses' });
Address.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  User,
  Product,
  Order,
  OrderItem,
  Cart,
  Wishlist,
  Address
};


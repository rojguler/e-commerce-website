# SmartGear Backend API

Node.js + Express + MySQL ile oluşturulmuş RESTful API

## 🚀 Kurulum

### 1. Gereksinimler
- Node.js (v14+)
- MySQL (v8.0+)
- npm veya yarn

### 2. Paketleri Yükle
```bash
npm install
```

### 3. MySQL Database Oluştur
```sql
CREATE DATABASE smartgear;
```

### 4. Environment Variables (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smartgear
PORT=5000
JWT_SECRET=your_secret_key
```

### 5. Sunucuyu Başlat
```bash
# Development mode (nodemon ile)
npm run dev

# Production mode
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Yeni kullanıcı kaydı (JWT token döner)
- `POST /api/auth/login` - Kullanıcı girişi (JWT token döner)
- `GET /api/auth/me` - Kullanıcı bilgilerini getir

### Products (128 ürün)
- `GET /api/products` - Tüm ürünleri listele
- `GET /api/products?category=phones` - Kategoriye göre filtrele
- `GET /api/products?featured=true` - Öne çıkan ürünler
- `GET /api/products/:id` - Tek ürün detayı
- `POST /api/products` - Yeni ürün ekle
- `PUT /api/products/:id` - Ürün güncelle
- `DELETE /api/products/:id` - Ürün sil

### Cart (Kullanıcıya özel)
- `GET /api/cart/:userId` - Kullanıcının sepetini getir
- `POST /api/cart` - Sepete ürün ekle
- `PUT /api/cart/:id` - Sepet ürün miktarını güncelle
- `DELETE /api/cart/:id` - Sepetten ürün sil
- `DELETE /api/cart/user/:userId` - Sepeti temizle

### Wishlist (Kullanıcıya özel)
- `GET /api/wishlist/:userId` - Kullanıcının wishlist'ini getir
- `POST /api/wishlist` - Wishlist'e ürün ekle
- `DELETE /api/wishlist/:id` - Wishlist'ten ürün sil
- `DELETE /api/wishlist/user/:userId` - Wishlist'i temizle

### Addresses (Kullanıcıya özel)
- `GET /api/addresses/:userId` - Kullanıcının adreslerini getir
- `POST /api/addresses` - Yeni adres ekle
- `PUT /api/addresses/:id` - Adres güncelle
- `DELETE /api/addresses/:id` - Adres sil

### Orders
- `GET /api/orders` - Tüm siparişleri listele
- `GET /api/orders/user/:userId` - Kullanıcının siparişleri
- `GET /api/orders/:id` - Sipariş detayı
- `POST /api/orders` - Yeni sipariş oluştur
- `PUT /api/orders/:id/status` - Sipariş durumu güncelle
- `DELETE /api/orders/:id` - Sipariş iptal et

## 🗄️ Database Schema (7 Tables)

### Users
- id, name, email, password (hashed), role, phone, address, createdAt, updatedAt

### Products (128 items)
- id, name, price, category, image, description, stock, rating, featured, createdAt, updatedAt

### Orders
- id, userId, totalAmount, status, paymentMethod, shippingAddress, trackingNumber, createdAt, updatedAt

### OrderItems
- id, orderId, productId, quantity, price, createdAt, updatedAt

### Cart (User-specific shopping cart)
- id, userId, productId, quantity, createdAt, updatedAt

### Wishlist (User-specific favorites)
- id, userId, productId, createdAt, updatedAt

### Addresses (User-specific delivery addresses)
- id, userId, title, fullName, phone, addressLine1, addressLine2, city, state, zipCode, country, isDefault, createdAt, updatedAt

## 🔧 Teknolojiler

- **Express** - Web framework
- **Sequelize** - ORM
- **MySQL2** - Database driver
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing


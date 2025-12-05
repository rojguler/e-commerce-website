# 🧪 SmartGear Proje Test Rehberi

Bu rehber, SmartGear projesini baştan sona test etmeniz için hazırlanmıştır.

## 📋 Ön Gereksinimler Kontrolü

### 1. Node.js Kurulu mu?
```bash
node --version
# v14.0.0 veya üzeri olmalı
```

### 2. MySQL Kurulu ve Çalışıyor mu?
```bash
# MySQL servisini kontrol et
# Windows: Services.msc → MySQL80
# MySQL Workbench'i aç ve bağlan
```

### 3. Dependencies Yüklü mü?
```bash
npm install
# Tüm paketler yüklenecek
```

---

## 🚀 Adım Adım Test Süreci

### **ADIM 1: Environment Dosyası Oluştur**

Proje kök dizininde `.env` dosyası oluşturun:

```env
# .env dosyası

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sizin_mysql_şifreniz
DB_NAME=smartgear
PORT=5000

# JWT Secret
JWT_SECRET=SmartGear_Super_Secret_JWT_Key_2025

# Environment
NODE_ENV=development

# Frontend URL
FRONTEND_URL=http://127.0.0.1:5500
```

⚠️ **ÖNEMLİ:** `DB_PASSWORD` kısmına kendi MySQL şifrenizi yazın!

---

### **ADIM 2: MySQL Veritabanını Oluştur**

MySQL'e bağlan ve veritabanını oluştur:

```sql
CREATE DATABASE smartgear;
USE smartgear;
```

> **Not:** Tablolar otomatik oluşturulacak, manual olarak oluşturmanıza gerek yok!

---

### **ADIM 3: Backend'i Başlat**

Yeni bir terminal açın:

```bash
npm start
```

Veya geliştirme modu için (otomatik yeniden başlatma):

```bash
npm run dev
```

✅ **Başarılı çıktı:**
```
🚀 Server 5000 portunda çalışıyor
📍 http://localhost:5000
📄 API Docs: http://localhost:5000/
📊 Database tabloları senkronize edildi
```

❌ **Hata alırsanız:**
- MySQL şifresini kontrol edin (.env)
- MySQL servisinin çalıştığından emin olun
- Port 5000 kullanımda mı kontrol edin

---

### **ADIM 4: Backend Test (Otomatik)**

Yeni bir terminal açın ve test scriptini çalıştırın:

```bash
node test-project.js
```

Bu script tüm API endpoint'lerini test eder:
- ✅ Server health check
- ✅ Kullanıcı kaydı
- ✅ Login
- ✅ Ürün listeleme
- ✅ Kategori filtreleme
- ✅ Sepet işlemleri
- ✅ Wishlist işlemleri
- ✅ Adres işlemleri
- ✅ Validation
- ✅ Rate limiting

---

### **ADIM 5: Backend Test (Manuel - Postman/Browser)**

#### Test 1: Server Çalışıyor mu?
```
http://localhost:5000/
```
Beklenen: JSON response ile API bilgileri

#### Test 2: Kullanıcı Kaydı
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@smartgear.com",
  "password": "Test123456"
}
```
Beklenen: Token ile başarılı kayıt

#### Test 3: Ürünleri Getir
```
GET http://localhost:5000/api/products
```
Beklenen: Ürün listesi (boş olabilir)

---

### **ADIM 6: Frontend'i Başlat**

#### Yöntem 1: VS Code Live Server (Önerilen)
1. VS Code'da Live Server extension'ı kur
2. `homepage.html` dosyasına sağ tıkla
3. "Open with Live Server" seç
4. Tarayıcı otomatik açılır: `http://127.0.0.1:5500/homepage.html`

#### Yöntem 2: Direkt Tarayıcıda Aç
- `homepage.html` dosyasını çift tıkla
- ⚠️ **Not:** Bazı API istekleri CORS hatası verebilir

---

### **ADIM 7: Frontend Test (Manuel)**

Frontend'de şunları test edin:

#### ✅ Ana Sayfa Testleri
- [ ] Navbar yükleniyor mu?
- [ ] Footer yükleniyor mu?
- [ ] Carousel çalışıyor mu?
- [ ] Featured products gösteriliyor mu?
- [ ] Category butonları çalışıyor mu?

#### ✅ Ürünler Sayfası
- [ ] Ürünler listeleniyor mu?
- [ ] Kategori filtreleme çalışıyor mu? (URL: `Products.html?category=phones`)
- [ ] Arama çalışıyor mu?
- [ ] "Add to Cart" butonu çalışıyor mu?
- [ ] Wishlist ikonu çalışıyor mu?

#### ✅ Sepet Sayfası
- [ ] Sepetteki ürünler gösteriliyor mu?
- [ ] Miktar artırma/azaltma çalışıyor mu?
- [ ] Ürün silme çalışıyor mu?
- [ ] Toplam fiyat doğru hesaplanıyor mu?
- [ ] Kupon kodu çalışıyor mu? (SAVE10, WELCOME, TECH20)

#### ✅ Authentication
- [ ] Kayıt olma çalışıyor mu? (`sign-up.html`)
- [ ] Giriş yapma çalışıyor mu? (`login.html`)
- [ ] Şifre güç göstergesi çalışıyor mu?
- [ ] Form validation çalışıyor mu?

#### ✅ Kullanıcı Sayfaları
- [ ] Account dashboard açılıyor mu? (`account.html`)
- [ ] Address book çalışıyor mu? (`address-book.html`)
- [ ] Wishlist gösteriliyor mu? (`wishlist.html`)

#### ✅ Responsive Tasarım
- [ ] Mobilde düzgün görünüyor mu? (DevTools → Mobile view)
- [ ] Tablette düzgün görünüyor mu?
- [ ] Navbar mobile menü çalışıyor mu?

---

## 🐛 Yaygın Hatalar ve Çözümleri

### Hata 1: "Cannot connect to database"
**Çözüm:**
- MySQL servisini başlat
- `.env` dosyasındaki şifreyi kontrol et
- `smartgear` veritabanının oluşturulduğundan emin ol

### Hata 2: "Port 5000 already in use"
**Çözüm:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMARASI> /F

# Veya .env'de PORT'u değiştir
PORT=5001
```

### Hata 3: "JWT must be provided"
**Çözüm:**
- Login yaptıktan sonra token'ı localStorage'a kaydedin
- API isteklerinde `Authorization: Bearer <token>` header'ını ekleyin

### Hata 4: "CORS policy error" (Frontend)
**Çözüm:**
- Backend çalışıyor olmalı
- `.env` dosyasında `FRONTEND_URL` doğru olmalı
- Live Server kullanın (file:// protocol yerine http://)

### Hata 5: Ürünler gösterilmiyor
**Çözüm:**
```bash
# Ürün seed script'ini çalıştır
node backend/seed-products.js
```

---

## 📊 Test Checklist

Tüm testleri geçtiyseniz bu checklist'i işaretleyin:

### Backend Tests
- [ ] Server başarıyla başlıyor
- [ ] Database bağlantısı çalışıyor
- [ ] User registration çalışıyor
- [ ] User login çalışıyor
- [ ] JWT authentication çalışıyor
- [ ] Products API çalışıyor
- [ ] Cart API çalışıyor
- [ ] Wishlist API çalışıyor
- [ ] Addresses API çalışıyor
- [ ] Orders API çalışıyor
- [ ] Input validation çalışıyor
- [ ] Rate limiting çalışıyor
- [ ] Error handling çalışıyor

### Frontend Tests
- [ ] Homepage yükleniyor
- [ ] Products sayfası çalışıyor
- [ ] Cart sayfası çalışıyor
- [ ] Login/Register çalışıyor
- [ ] API entegrasyonu çalışıyor
- [ ] Category filtering çalışıyor
- [ ] Responsive tasarım düzgün
- [ ] Navbar/Footer component çalışıyor
- [ ] Wishlist çalışıyor
- [ ] Account dashboard çalışıyor

### Security Tests
- [ ] Şifreler hash'leniyor (bcrypt)
- [ ] JWT token oluşturuluyor
- [ ] Rate limiting çalışıyor
- [ ] Input validation çalışıyor
- [ ] Helmet security headers aktif
- [ ] CORS doğru yapılandırılmış

---

## 🎯 Performans Testleri (Opsiyonel)

### Load Testing
```bash
# Apache Bench ile load test
ab -n 1000 -c 10 http://localhost:5000/api/products

# Veya
npm install -g loadtest
loadtest -n 1000 -c 10 http://localhost:5000/api/products
```

### Database Query Performance
```bash
# MySQL slow query log'u aktif et
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1;
```

---

## 📈 Test Sonuç Raporu

Test tamamlandıktan sonra bu raporu doldurun:

```
TEST TARİHİ: ______________
TEST EDEN: ______________

BACKEND SKOR: ___/13 (%___)
FRONTEND SKOR: ___/10 (%___)
SECURİTY SKOR: ___/6 (%___)

TOPLAM SKOR: ___/29 (%___)

BULUNAN HATALAR:
1. ______________________________________
2. ______________________________________
3. ______________________________________

DÜZELTİLEN HATALAR:
1. ______________________________________
2. ______________________________________

NOTLAR:
_________________________________________
_________________________________________
```

---

## 🚀 Production Hazırlık Kontrolleri

Projeyi canlıya almadan önce:

- [ ] `.env` dosyası `.gitignore`'da
- [ ] JWT_SECRET production'da güçlü
- [ ] NODE_ENV=production
- [ ] Database backup alındı
- [ ] SSL/TLS sertifikası var
- [ ] Error logging aktif (dosyaya yazıyor)
- [ ] Rate limiting production değerlerde
- [ ] CORS sadece domain'e izin veriyor
- [ ] Helmet security headers aktif
- [ ] Database connection pool optimize edildi
- [ ] API response cache'leme eklendi

---

## 📞 Destek

Test sırasında sorun yaşarsanız:

1. Console log'ları kontrol edin (F12)
2. Backend terminal çıktısına bakın
3. MySQL error log'ları kontrol edin
4. `IMPROVEMENTS.md` dosyasını okuyun
5. `backend/middleware/README.md` dokümantasyonuna bakın

---

## ✅ Test Tamamlandı!

Tüm testleri geçtiyseniz, tebrikler! 🎉

Projeniz:
- ✅ Çalışıyor
- ✅ Güvenli
- ✅ API entegreli
- ✅ Production hazır

**Sonraki Adımlar:**
1. Portfolio/CV'ye ekle
2. GitHub'a yükle (`.env` hariç!)
3. Demo video çek
4. Deployment yap (Heroku, DigitalOcean, AWS)

---

**Son Güncelleme:** Ocak 2025  
**Versiyon:** 1.0.0  
**Test Süresi:** ~15-20 dakika


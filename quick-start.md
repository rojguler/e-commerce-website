# ⚡ SmartGear - Hızlı Başlangıç (5 Dakika)

## 🎯 Projeyi 5 Dakikada Test Et!

### 1️⃣ Environment Dosyası Oluştur (1 dk)

Kök dizinde `.env` dosyası oluştur ve içine yapıştır:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sizin_mysql_şifreniz_buraya
DB_NAME=smartgear
PORT=5000
JWT_SECRET=SmartGear_Super_Secret_JWT_Key_2025
NODE_ENV=development
FRONTEND_URL=http://127.0.0.1:5500
```

⚠️ **ÖNEMLİ:** `DB_PASSWORD` kısmını değiştir!

---

### 2️⃣ MySQL'de Database Oluştur (30 saniye)

MySQL Workbench veya Command Line'da:

```sql
CREATE DATABASE smartgear;
```

✅ Tamamlandı! Tablolar otomatik oluşturulacak.

---

### 3️⃣ Dependencies Kur (1 dk)

Terminal'de:

```bash
npm install
```

---

### 4️⃣ Backend'i Başlat (10 saniye)

```bash
npm start
```

✅ **Başarılı çıktı görmelisin:**
```
🚀 Server 5000 portunda çalışıyor
📍 http://localhost:5000
📊 Database tabloları senkronize edildi
```

---

### 5️⃣ Frontend'i Aç (10 saniye)

VS Code'da:
1. `homepage.html` dosyasına sağ tıkla
2. "Open with Live Server" seç

VEYA doğrudan çift tıkla `homepage.html`

---

### 6️⃣ Test Et! (2 dk)

#### Browser Testleri:

1. **Ana sayfa çalışıyor mu?**
   ```
   http://127.0.0.1:5500/homepage.html
   ```

2. **Backend API çalışıyor mu?**
   ```
   http://localhost:5000/
   ```

3. **Ürünler gösteriliyor mu?**
   ```
   http://127.0.0.1:5500/Products.html
   ```

#### Otomatik Test Script:

Yeni terminal aç:

```bash
node test-project.js
```

Bu script 10 test yapacak ve sonuçları gösterecek!

---

## 🎉 Tamamlandı!

Eğer her şey çalışıyorsa:

✅ Backend çalışıyor  
✅ Frontend yükleniyor  
✅ Database bağlantısı OK  
✅ API entegrasyonu çalışıyor  

**Projeniz hazır! 🚀**

---

## ❌ Sorun mu var?

### Backend başlamıyor?
- MySQL çalışıyor mu kontrol et
- `.env` şifresini kontrol et
- Port 5000 boş mu kontrol et

### Frontend boş görünüyor?
- Backend başlatıldı mı?
- Console'da hata var mı? (F12)
- Live Server kullanılıyor mu?

### Ürün yok?
```bash
node backend/seed-products.js
```

---

## 📚 Detaylı Test İçin

Tam test rehberi: `TESTING-GUIDE.md`

---

**Hazırlayan:** AI Assistant  
**Süre:** 5 dakika  
**Zorluk:** Kolay ⭐


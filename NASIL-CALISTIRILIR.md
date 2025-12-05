# 🚀 SmartGear Projesi - Nasıl Çalıştırılır?

Bu rehber, projeyi ilk kez çalıştırmak için gereken tüm adımları içerir.

## 📋 ÖN HAZIRLIK (İlk Kurulum)

### Gereksinimler Kontrolü

1. **Node.js Kurulu mu?**
   ```powershell
   node --version
   ```
   - v14 veya üzeri olmalı
   - Yoksa: https://nodejs.org/ adresinden indirin

2. **MySQL Kurulu mu?**
   - MySQL Workbench veya XAMPP/WAMP ile MySQL kurulu olmalı
   - MySQL servisinin çalıştığından emin olun

3. **VS Code (Önerilen)**
   - Live Server extension'ı kurun

---

## 🔧 KURULUM ADIMLARI

### ADIM 1: .env Dosyası Oluştur

1. Proje klasörünün **ANA DİZİNİNDE** (root) bulunun
2. `ENV-TEMPLATE.txt` dosyasını bulun
3. Bu dosyayı kopyalayıp adını `.env` yapın
   
   **VS Code ile:**
   - `ENV-TEMPLATE.txt` dosyasını sağ tıklayın
   - "Copy" seçin
   - Yeni dosya oluştur: `.env`
   - İçine kopyalayın
   
   **Windows Explorer ile:**
   - `ENV-TEMPLATE.txt` dosyasını kopyalayın
   - Yeni dosya oluştur: `.env` (dosya adı: `.env.` şeklinde başlayıp nokta koymadan `.env` yazın)
   - İçeriği yapıştırın

4. `.env` dosyasını açın ve şu değerleri güncelleyin:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=KENDI_MYSQL_SIFRENIZ_BURAYA
DB_NAME=smartgear
PORT=5000

JWT_SECRET=SmartGear_Super_Secret_JWT_Key_2025
NODE_ENV=development
FRONTEND_URL=http://127.0.0.1:5500
```

⚠️ **ÖNEMLİ:** `DB_PASSWORD` kısmına kendi MySQL şifrenizi yazın! (Eğer şifre yoksa boş bırakın)

---

### ADIM 2: MySQL Veritabanı Oluştur

**Yöntem 1: MySQL Workbench ile (Kolay)**
1. MySQL Workbench'i açın
2. Local instance'a bağlanın
3. Şu SQL komutunu çalıştırın:
   ```sql
   CREATE DATABASE smartgear;
   ```

**Yöntem 2: Komut Satırı ile**
```powershell
mysql -u root -p
```
Sonra şunu yazın:
```sql
CREATE DATABASE smartgear;
exit;
```

✅ Veritabanı oluşturuldu! Tablolar otomatik oluşturulacak.

---

### ADIM 3: Node.js Paketlerini Kur

Proje klasöründe (ana dizinde) PowerShell/Terminal açın:

```powershell
npm install
```

⏳ Bu işlem birkaç dakika sürebilir.

---

### ADIM 4: Backend Sunucusunu Başlat

Aynı terminalde:

```powershell
npm start
```

✅ **Başarılı olursa şunu göreceksiniz:**
```
✅ MySQL bağlantısı başarılı!
📊 Database tabloları senkronize edildi
🚀 Server 5000 portunda çalışıyor
📍 http://localhost:5000
```

🔴 **Hata alırsanız:**
- MySQL çalışıyor mu kontrol edin
- `.env` dosyasındaki şifreyi kontrol edin
- Port 5000 boş mu kontrol edin

💡 **Backend bu şekilde çalışmaya devam etmeli! Bu pencereyi açık bırakın!**

---

### ADIM 5: (Opsiyonel) Ürünleri Veritabanına Yükle

YENİ bir terminal/PowerShell penceresi açın ve:

```powershell
node backend/seed-products.js
```

Bu komut örnek ürünleri veritabanına ekler.

---

### ADIM 6: Frontend'i Başlat

**Yöntem 1: VS Code Live Server (ÖNERİLEN)**

1. VS Code'da projeyi açın
2. `homepage.html` dosyasına sağ tıklayın
3. **"Open with Live Server"** seçin
4. Tarayıcı otomatik açılacak

**Yöntem 2: Python HTTP Server**

Yeni bir terminal açın:
```powershell
python -m http.server 3000
```
Sonra tarayıcıda: `http://localhost:3000/homepage.html`

**Yöntem 3: Node.js serve**

```powershell
npx serve . -p 3000
```

---

## ✅ TEST ETME

### 1. Backend Çalışıyor mu?

Tarayıcıda açın:
```
http://localhost:5000/
```

JSON formatında bir mesaj görmelisiniz. Bu backend'in çalıştığını gösterir!

### 2. Frontend Çalışıyor mu?

Ana sayfayı açın:
```
http://127.0.0.1:5500/homepage.html
```

veya Live Server kullanıyorsanız otomatik açılır.

### 3. Ürünler Görünüyor mu?

```
http://127.0.0.1:5500/Products.html
```

Eğer ürün görünmüyorsa:
- Backend çalışıyor mu kontrol edin
- Tarayıcı console'unda hata var mı bakın (F12 → Console)
- Ürünleri yüklediniz mi? (`node backend/seed-products.js`)

---

## 🎯 HIZLI BAŞLANGIÇ (Özet)

Projeyi çalıştırmak için sadece şunları yapın:

1. ✅ `.env` dosyası oluştur (MySQL şifresini yaz)
2. ✅ MySQL'de `smartgear` veritabanını oluştur
3. ✅ `npm install` (ilk kez)
4. ✅ Terminal 1: `npm start` (Backend)
5. ✅ VS Code: `homepage.html` → "Open with Live Server" (Frontend)

**İKİ TERMINAL GEREKLİ:**
- Terminal 1: Backend (npm start) - AÇIK KALSIN
- Terminal 2: Ürün yükleme için (opsiyonel)

---

## ❌ SORUN GİDERME

### "Cannot find module" hatası
```powershell
npm install
```

### "MySQL connection error"
- MySQL servisi çalışıyor mu?
- `.env` dosyasındaki şifre doğru mu?
- `smartgear` veritabanı oluşturuldu mu?

### "Port 5000 already in use"
- Başka bir uygulama 5000 portunu kullanıyor
- Görev Yöneticisi'nden Node.js'i kapatın veya
- `.env` dosyasında `PORT=5001` yapın

### Frontend'de ürünler görünmüyor
1. Backend çalışıyor mu? (`http://localhost:5000/`)
2. Tarayıcı Console'unda hata var mı? (F12)
3. Ürünler yüklendi mi? (`node backend/seed-products.js`)

### "Access denied for user 'root'"
- MySQL şifresini `.env` dosyasında kontrol edin
- MySQL Workbench'ten manuel bağlantı test edin

---

## 📚 YARDIMCI KOMUTLAR

### Backend'i durdur
Terminal'de: `Ctrl + C`

### Backend'i otomatik yeniden başlatma modunda çalıştır (development)
```powershell
npm run dev
```

### Tüm API'leri test et
```powershell
node test-project.js
```

### Veritabanını sıfırla
```powershell
node backend/reset-database.js
node backend/seed-products.js
```

---

## 🎉 BAŞARILI!

Artık projeniz çalışıyor! 

- **Backend API:** http://localhost:5000
- **Frontend:** http://127.0.0.1:5500/homepage.html (Live Server)
- **Ürünler:** http://127.0.0.1:5500/Products.html

**Keyifli kodlamalar! 🚀**

---

## 📞 İHTİYACINIZ OLURSA

- Detaylı test rehberi: `TESTING-GUIDE.md`
- Hızlı başlangıç: `quick-start.md`
- Proje özeti: `README.md`


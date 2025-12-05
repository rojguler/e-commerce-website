# ⚡ HIZLI BAŞLANGIÇ - 3 DAKİKADA ÇALIŞTIRIN!

## 🎯 EN KISA YOL

### 1️⃣ .env Dosyası Oluştur (1 dk)

Proje ana klasöründe (root) `.env` dosyası oluştur:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=SENIN_MYSQL_SIFREN
DB_NAME=smartgear
PORT=5000
JWT_SECRET=SmartGear_Super_Secret_JWT_Key_2025
NODE_ENV=development
FRONTEND_URL=http://127.0.0.1:5500
```

⚠️ **DB_PASSWORD** kısmına MySQL şifreni yaz! (Yoksa boş bırak)

---

### 2️⃣ MySQL Veritabanı Oluştur (30 sn)

**MySQL Workbench'te:**
```sql
CREATE DATABASE smartgear;
```

VEYA **Command Line:**
```bash
mysql -u root -p
CREATE DATABASE smartgear;
exit;
```

---

### 3️⃣ Paketleri Kur (İlk kez - 1 dk)

PowerShell/CMD'de proje klasöründe:
```bash
npm install
```

---

### 4️⃣ Backend'i Başlat (10 sn)

**Terminal 1:**
```bash
npm start
```

✅ Şunu görmelisin:
```
🚀 Server 5000 portunda çalışıyor
📍 http://localhost:5000
```

💡 **Bu terminali açık bırak!**

---

### 5️⃣ Frontend'i Aç (10 sn)

**VS Code'da:**
1. `homepage.html` dosyasına **sağ tık**
2. **"Open with Live Server"** seç

VEYA tarayıcıda direkt aç: `homepage.html`

---

## ✅ HAZIRSIN!

- **Backend:** http://localhost:5000/
- **Frontend:** http://127.0.0.1:5500/homepage.html

---

## 🔄 SONRAKI ÇALIŞTIRMALAR İÇİN

Her seferinde sadece:

1. **Terminal 1:** `npm start` (Backend)
2. **VS Code:** `homepage.html` → Live Server

---

## ❓ SORUN MU VAR?

**Backend başlamıyor?**
- MySQL çalışıyor mu?
- `.env` dosyasında şifre doğru mu?
- Port 5000 boş mu?

**Ürünler görünmüyor?**
```bash
node backend/seed-products.js
```

**Detaylı rehber:** `NASIL-CALISTIRILIR.md`

---

**TAMAM! 🚀 Artık projen çalışıyor!**


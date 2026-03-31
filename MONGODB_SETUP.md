# MongoDB Ulanish Yo'riqnomasi

## 📋 Talab qilinadigan dasturlar:

1. **Node.js** - https://nodejs.org/ (v18 yoki yuqori)
2. **MongoDB Atlas** hisobi (bepul)

## 🚀 O'rnatish bosqichlari:

### 1. Node.js paketlarini o'rnatish

Terminalda quyidagi buyruqni bajaring:

```bash
npm install
```

Bu quyidagi paketlarni o'rnatadi:
- express (server)
- mongoose (MongoDB bilan ishlash)
- cors (CORS muammolarini hal qilish)

### 2. MongoDB Atlas sozlash

MongoDB Atlas allaqachon sozlangan:
- **Database**: biliardpro
- **Collection**: biliarddata
- **Login**: biliard
- **Parol**: j8wuH7E3n6hQH4qX

### 3. Serverni ishga tushirish

```bash
npm start
```

Yoki development rejimida (avtomatik qayta yuklash):

```bash
npm run dev
```

Server `http://localhost:3000` da ishga tushadi.

### 4. HTML faylni ochish

Yangi terminal oynasida:

```bash
start biliard_pro.html
```

Yoki faylni brauzerda qo'lda oching.

## ✅ Tekshirish:

1. Serverni ishga tushiring: `npm start`
2. Brauzer konsolida (F12) quyidagi xabarni ko'ring:
   - ✅ MongoDB'dan yuklandi
   - ✅ MongoDB rejimi yoqildi

3. Agar MongoDB ishlamasa:
   - ℹ️ LocalStorage rejimi
   - Ma'lumotlar LocalStorage'da saqlanadi

## 🔄 Ishlash rejimi:

**MongoDB yoqilgan:**
- Ma'lumotlar MongoDB'da saqlanadi
- Barcha qurilmalarda sinxronlashadi
- Internet talab qilinadi

**LocalStorage rejimi:**
- Ma'lumotlar brauzerda saqlanadi
- Faqat shu qurilmada ishlaydi
- Internet kerak emas

## 🛠️ Muammolarni hal qilish:

### Server ishlamayapti:
```bash
# Portni tekshirish
netstat -ano | findstr :3000

# Boshqa portda ishga tushirish
set PORT=3001 && npm start
```

### MongoDB ulanmayapti:
- Internet ulanishini tekshiring
- MongoDB Atlas hisobingizni tekshiring
- IP manzilni whitelist'ga qo'shing (0.0.0.0/0)

### CORS xatosi:
- Server ishlab turganini tekshiring
- `http://localhost:3000` manzilini tekshiring

## 📱 Production (Jonli server):

### Vercel/Heroku/Railway'ga deploy qilish:

1. `server.js` faylini yuklang
2. Environment variables qo'shing:
   - `MONGO_URI` = MongoDB connection string
   - `PORT` = 3000

3. HTML faylda API_URL'ni o'zgartiring:
```javascript
const API_URL = 'https://sizning-server.vercel.app/api/data';
```

## 💡 Maslahatlar:

- Development uchun LocalStorage yetarli
- Production uchun MongoDB tavsiya qilinadi
- Backup uchun hisobotni muntazam yuklab oling
- MongoDB Atlas bepul 512MB beradi

---
**Muallif:** Biliard Pro Team
**Versiya:** 2.3 (MongoDB integratsiyasi)

# 🚀 BILIARD PRO - DEPLOYMENT YO'RIQNOMASI

## VARIANT 1: VERCEL (Tavsiya - Eng oson)

### 1. Vercel hisobini yarating
- https://vercel.com ga o'ting
- GitHub bilan ro'yxatdan o'ting (bepul)

### 2. GitHub repository yarating
```bash
# Git'ni boshlash
git init
git add .
git commit -m "Initial commit"

# GitHub'ga yuklash
git remote add origin https://github.com/USERNAME/biliard-pro.git
git branch -M main
git push -u origin main
```

### 3. Vercel'ga deploy qilish
1. Vercel dashboard'ga o'ting
2. "New Project" tugmasini bosing
3. GitHub repository'ni tanlang
4. Environment Variables qo'shing:
   - `MONGO_URI` = `mongodb+srv://biliard:j8wuH7E3n6hQH4qX@cluster0.cangkar.mongodb.net/biliardpro?retryWrites=true&w=majority`
5. "Deploy" tugmasini bosing

### 4. Tayyor!
Sizning linkingiz: `https://biliard-pro.vercel.app`

---

## VARIANT 2: RENDER (Backend uchun yaxshi)

### 1. Render hisobini yarating
- https://render.com ga o'ting
- GitHub bilan ro'yxatdan o'ting

### 2. Web Service yarating
1. "New +" → "Web Service"
2. GitHub repository'ni ulang
3. Sozlamalar:
   - **Name**: biliard-pro
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

### 3. Environment Variables
- `MONGO_URI` = MongoDB connection string
- `PORT` = 10000 (avtomatik)

### 4. Deploy
- "Create Web Service" tugmasini bosing
- 5-10 daqiqa kutiladi

### 5. Tayyor!
Sizning linkingiz: `https://biliard-pro.onrender.com`

---

## VARIANT 3: RAILWAY (MongoDB bilan yaxshi)

### 1. Railway hisobini yarating
- https://railway.app ga o'ting
- GitHub bilan ro'yxatdan o'ting

### 2. Yangi project yarating
1. "New Project" → "Deploy from GitHub repo"
2. Repository'ni tanlang
3. Environment Variables qo'shing:
   - `MONGO_URI` = MongoDB connection string

### 3. Deploy
- Avtomatik deploy boshlanadi
- 5 daqiqa kutiladi

### 4. Tayyor!
Sizning linkingiz: `https://biliard-pro.up.railway.app`

---

## 📱 GITHUB ORQALI DEPLOY (Umumiy)

### 1. GitHub repository yarating

```bash
# Loyihani GitHub'ga yuklash
git init
git add .
git commit -m "Biliard Pro - Initial commit"
git remote add origin https://github.com/USERNAME/biliard-pro.git
git push -u origin main
```

### 2. Kerakli fayllar
✅ `vercel.json` - Vercel konfiguratsiya
✅ `package.json` - NPM paketlar
✅ `server.js` - Backend server
✅ `biliard_pro.html` - Frontend
✅ `.gitignore` - Git ignore

### 3. Environment Variables (barcha platformalarda)
```
MONGO_URI=mongodb+srv://biliard:j8wuH7E3n6hQH4qX@cluster0.cangkar.mongodb.net/biliardpro?retryWrites=true&w=majority
PORT=3000
```

---

## 🔧 MUAMMOLARNI HAL QILISH

### MongoDB ulanmayapti
1. MongoDB Atlas'da IP whitelist'ni tekshiring
2. `0.0.0.0/0` qo'shing (barcha IP'lar)
3. Connection string'ni tekshiring

### CORS xatosi
- `server.js` da `cors()` middleware qo'shilgan
- Barcha origin'larga ruxsat berilgan

### Build xatosi
```bash
# Local'da test qiling
npm install
npm start
```

---

## 📊 DEPLOYMENT CHECKLIST

- [ ] GitHub repository yaratildi
- [ ] `.gitignore` qo'shildi
- [ ] `vercel.json` konfiguratsiya qilindi
- [ ] Environment variables sozlandi
- [ ] MongoDB Atlas IP whitelist sozlandi
- [ ] Local'da test qilindi
- [ ] Deploy qilindi
- [ ] Link ishlayapti

---

## 🎯 QAYSI PLATFORMANI TANLASH?

| Platform | Afzalliklari | Kamchiliklari |
|----------|--------------|---------------|
| **Vercel** | ✅ Eng oson<br>✅ Tez deploy<br>✅ Avtomatik SSL | ⚠️ Serverless (cold start) |
| **Render** | ✅ Backend uchun yaxshi<br>✅ Bepul SSL<br>✅ Doimiy server | ⚠️ Sekinroq deploy |
| **Railway** | ✅ MongoDB bilan yaxshi<br>✅ Oson sozlash | ⚠️ Cheklangan bepul plan |

**Tavsiya:** Vercel - eng oson va tez!

---

## 🔗 LINKLAR

- Vercel: https://vercel.com
- Render: https://render.com
- Railway: https://railway.app
- MongoDB Atlas: https://cloud.mongodb.com

---

**Muallif:** Biliard Pro Team
**Versiya:** 2.5
**Sana:** 2024

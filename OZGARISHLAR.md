# Biliard Pro - Yangi Funksiyalar

## ✅ Amalga oshirilgan o'zgarishlar:

### 1. 👥 Ikki xil foydalanuvchi (Admin va Ishchi)

**Parollar:**
- 👑 **Admin**: `3039` - To'liq huquqlar
- 👷 **Ishchi**: `1234` - Cheklangan huquqlar

**Admin huquqlari:**
- ✅ Barcha sahifalar (Stollar, Mahsulotlar, Qarzlar, Hisobot, Sozlamalar)
- ✅ Stollarni boshqarish (qo'shish/o'chirish/tahrirlash)
- ✅ Partiyalar ochib/yopish/o'chirish
- ✅ Partiyani "To'landi/To'lanmadi" belgilash
- ✅ Mahsulot qo'shish/o'chirish/tahrirlash
- ✅ Mahsulot narxlarini belgilash va o'zgartirish
- ✅ Hisobotlarni ko'rish
- ✅ Hisobotni yuklab olish (TXT va CSV formatida)
- ✅ Admin va Ishchi parollarini o'zgartirish
- ✅ Qarz boshqaruvi

**Ishchi huquqlari:**
- ✅ Stollar sahifasi - TO'LIQ BOSHQARUV
  - Stol qo'shish/o'chirish/tahrirlash
  - Stol nomini o'zgartirish
  - Stol ochish/yopish
  - Partiya boshqaruvi
  - Stolga mahsulot qo'shish
- ✅ Mahsulotlar sahifasi - FAQAT KO'RISH
  - Mahsulotlarni ko'rish
  - ❌ Mahsulot qo'shish/o'chirish/narx o'zgartirish (FAQAT ADMIN)
- ✅ Qarzlar sahifasi - TO'LIQ BOSHQARUV
  - Qarz qo'shish
  - Qarz o'chirish (to'lov qilish)
  - Qarzlarni ko'rish
- ❌ Hisobot sahifasi yo'q (FAQAT ADMIN)
- ❌ Sozlamalar sahifasi yo'q (FAQAT ADMIN)

### 2. ⏱️ Mahsulot vaqti

Stol kartochkalarida har bir mahsulot qachon qo'shilgani ko'rsatiladi:
- Mahsulot qo'shilganda vaqt avtomatik saqlanadi
- Timer formatida ko'rsatiladi (masalan: "12:34" yoki "1:23:45")
- Har bir mahsulot qatorida vaqt ko'rinadi
- Admin va Ishchi ikkisida ham bir xil ko'rinadi

### 3. ✏️ Stollarga nom berish

- Admin va Ishchi stol nomini istalgan vaqt o'zgartirishi mumkin
- Stol kartochkasida nom yonida ✏️ tugmasi
- Nom: VIP, Kabina 1, Stol A va hokazo
- Bo'sh qoldirsa avtomatik "Stol 1", "Stol 2" ko'rinadi

### 4. 📊 Hisobotni yuklab olish

**TXT format:**
- To'liq hisobot matn ko'rinishida
- Moliyaviy ko'rsatkichlar
- Stol statistikasi
- Mahsulotlar ro'yxati

**CSV format:**
- Excel/Google Sheets uchun
- Har bir sessiya alohida qatorda
- Stol, vaqt, narx, jami ma'lumotlar

### 5. 🔐 Parollarni o'zgartirish

**Sozlamalar sahifasida:**
- Admin parolini o'zgartirish
- Ishchi parolini o'zgartirish
- Hozirgi parollar ko'rsatiladi
- Kamida 4 ta belgi talab qilinadi
- Parol tasdiqlash majburiy

### 6. 🎨 Interfeys

- Login sahifasida parollar ko'rsatilgan
- Topbarda role badge (Admin yoki Ishchi)
- Chiqish tugmasi (🚪)
- Ishchi uchun keraksiz sahifalar yashirilgan
- Barcha funksiyalar bir xil dizaynda

### 7. 💾 Ma'lumotlar saqlash

- Login holati LocalStorage'da saqlanadi
- Sahifa yangilanganda qayta login qilish shart emas
- Chiqish tugmasi orqali tizimdan chiqish mumkin
- Barcha ma'lumotlar saqlanib qoladi

## 📝 Qo'shimcha ma'lumotlar:

- Barcha ma'lumotlar LocalStorage'da saqlanadi
- Eski ma'lumotlar saqlanib qoladi
- Mahsulot vaqti faqat yangi qo'shilgan mahsulotlarda ko'rinadi
- Parollarni Sozlamalar sahifasidan o'zgartirish mumkin (faqat Admin)
- Hisobotlar TXT va CSV formatida yuklab olinadi

## 🚀 Ishlatish:

1. Faylni brauzerda oching
2. Parol kiriting:
   - Admin: 3039
   - Ishchi: 1234
3. Tizimdan foydalaning!
4. Chiqish uchun 🚪 tugmasini bosing
5. Hisobotni yuklab olish uchun 📄 TXT yoki 📊 CSV tugmasini bosing

## 🎯 Admin panel to'liq funksiyalar:

✅ Stollarni boshqarish
✅ Partiyalar ochib/yopish/o'chirish
✅ Partiyani "To'landi/To'lanmadi" belgilash
✅ Mahsulotlar qo'shish/o'chirish/narx belgilash/o'zgartirish
✅ Qarzlar boshqaruvi
✅ Hisobotlarni ko'rish
✅ Hisobotni yuklab olish (TXT/CSV)
✅ Admin va Ishchi parollarini o'zgartirish

## 👷 Ishchi panel funksiyalar:

✅ Stollarni TO'LIQ boshqarish (qo'shish/o'chirish/ochish/yopish)
✅ Partiyalar boshqaruvi
✅ Stolga mahsulot qo'shish
✅ Qarzlarni TO'LIQ boshqarish (qo'shish/o'chirish)
✅ Mahsulotlarni ko'rish
❌ Mahsulot qo'shish/o'chirish (faqat Admin)
❌ Hisobot va Sozlamalar (faqat Admin)

---
**Yaratildi:** 2024
**Versiya:** 2.4 (MongoDB + Ishchi qarz huquqlari)

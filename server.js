// Biliard Pro - Node.js Backend Server
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// MongoDB ulanish
const MONGO_URI = 'mongodb+srv://biliard:j8wuH7E3n6hQH4qX@cluster0.cangkar.mongodb.net/biliardpro?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB ulandi'))
  .catch(err => console.error('❌ MongoDB xatosi:', err));

// Schema va Model
const DataSchema = new mongoose.Schema({
  stollar: Array,
  mahsulotlar: Array,
  sessiyalar: Array,
  qarzlar: Array,
  soz: Object,
  lastUpdated: { type: Date, default: Date.now }
});

const BiliardData = mongoose.model('BiliardData', DataSchema);

// API Routes

// Ma'lumotlarni olish
app.get('/api/data', async (req, res) => {
  try {
    let data = await BiliardData.findOne();
    if (!data) {
      data = new BiliardData({
        stollar: [],
        mahsulotlar: [],
        sessiyalar: [],
        qarzlar: [],
        soz: { adminParol: '3039', ishchiParol: '1234' }
      });
      await data.save();
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ma'lumotlarni saqlash
app.post('/api/data', async (req, res) => {
  try {
    const { stollar, mahsulotlar, sessiyalar, qarzlar, soz } = req.body;
    let data = await BiliardData.findOne();
    
    if (!data) {
      data = new BiliardData();
    }
    
    data.stollar = stollar || [];
    data.mahsulotlar = mahsulotlar || [];
    data.sessiyalar = sessiyalar || [];
    data.qarzlar = qarzlar || [];
    data.soz = soz || {};
    data.lastUpdated = new Date();
    
    await data.save();
    res.json({ success: true, message: 'Ma\'lumotlar saqlandi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Server ishga tushirish
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server ishlamoqda: http://localhost:${PORT}`);
});

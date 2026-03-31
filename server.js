// Biliard Pro - Node.js Backend Server
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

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
    const { stollar, mahsulotlar, sessiyalar, qarzlar, soz, socketId } = req.body;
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
    
    // Faqat boshqa clientlarga yuborish (o'ziga emas)
    const updateData = {
      stollar: data.stollar,
      mahsulotlar: data.mahsulotlar,
      sessiyalar: data.sessiyalar,
      qarzlar: data.qarzlar,
      soz: data.soz
    };
    
    if (socketId) {
      // Faqat boshqa clientlarga emit qilish
      io.sockets.sockets.forEach((socket) => {
        if (socket.id !== socketId) {
          socket.emit('dataUpdated', updateData);
        }
      });
    } else {
      // Barcha clientlarga emit qilish
      io.emit('dataUpdated', updateData);
    }
    
    res.json({ success: true, message: 'Ma\'lumotlar saqlandi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Socket.IO ulanishlar
io.on('connection', (socket) => {
  console.log('✅ Client ulandi:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('❌ Client uzildi:', socket.id);
  });
});

// Server ishga tushirish
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server ishlamoqda: http://localhost:${PORT}`);
});

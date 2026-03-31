// Test ma'lumotlar bilan to'ldirish
const mongoose = require('mongoose');

const MONGO_URI = 'mongodb+srv://biliard:j8wuH7E3n6hQH4qX@cluster0.cangkar.mongodb.net/biliardpro?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB ulandi\n');
    
    const DataSchema = new mongoose.Schema({}, { strict: false });
    const BiliardData = mongoose.model('BiliardData', DataSchema, 'biliarddata');
    
    // Test ma'lumotlar
    const testData = {
      stollar: [
        {
          id: Date.now().toString(36) + '1',
          r: 1,
          nomi: 'VIP',
          turi: 'stol',
          narx: 30000,
          bosh: null,
          mah: [],
          partiyalar: [],
          rez: null
        },
        {
          id: Date.now().toString(36) + '2',
          r: 2,
          nomi: '',
          turi: 'stol',
          narx: 30000,
          bosh: null,
          mah: [],
          partiyalar: [],
          rez: null
        },
        {
          id: Date.now().toString(36) + '3',
          r: 3,
          nomi: 'Kabina 1',
          turi: 'kabina',
          narx: 30000,
          bosh: null,
          mah: [],
          partiyalar: [],
          rez: null
        }
      ],
      
      mahsulotlar: [
        { id: Date.now().toString(36) + 'm1', nomi: 'Kola 1L', tanNarxi: 6000, narxi: 8000, miq: 20 },
        { id: Date.now().toString(36) + 'm2', nomi: 'Pepsi 1L', tanNarxi: 6000, narxi: 8000, miq: 20 },
        { id: Date.now().toString(36) + 'm3', nomi: 'Suv 0.5L', tanNarxi: 2000, narxi: 3000, miq: 30 },
        { id: Date.now().toString(36) + 'm4', nomi: 'Choy', tanNarxi: 3000, narxi: 5000, miq: 50 },
        { id: Date.now().toString(36) + 'm5', nomi: 'Kofe', tanNarxi: 5000, narxi: 7000, miq: 30 }
      ],
      
      sessiyalar: [],
      qarzlar: [],
      
      soz: {
        adminParol: '3039',
        ishchiParol: '1234',
        kunRejim: false
      },
      
      lastUpdated: new Date()
    };
    
    // Ma'lumotni saqlash
    await BiliardData.deleteMany({}); // Avvalgini o'chirish
    const newData = new BiliardData(testData);
    await newData.save();
    
    console.log('✅ Test ma\'lumotlar saqlandi!\n');
    console.log('📊 YARATILDI:');
    console.log('─────────────────────────────────');
    console.log(`🎱 Stollar: ${testData.stollar.length} ta`);
    console.log(`🥤 Mahsulotlar: ${testData.mahsulotlar.length} ta`);
    console.log(`🔐 Admin parol: ${testData.soz.adminParol}`);
    console.log(`🔐 Ishchi parol: ${testData.soz.ishchiParol}`);
    console.log('─────────────────────────────────\n');
    console.log('✅ Endi biliard_pro.html ni oching!');
    
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ Xato:', err.message);
    process.exit(1);
  });

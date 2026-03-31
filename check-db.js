// MongoDB ma'lumotlarini tekshirish
const mongoose = require('mongoose');

const MONGO_URI = 'mongodb+srv://biliard:j8wuH7E3n6hQH4qX@cluster0.cangkar.mongodb.net/biliardpro?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB ulandi\n');
    
    const DataSchema = new mongoose.Schema({}, { strict: false });
    const BiliardData = mongoose.model('BiliardData', DataSchema, 'biliarddata');
    
    const data = await BiliardData.findOne();
    
    if (!data) {
      console.log('❌ Ma\'lumot yo\'q (bo\'sh database)');
      console.log('\n📝 Birinchi marta ishlatganingizda avtomatik yaratiladi.');
    } else {
      console.log('✅ Ma\'lumot topildi!\n');
      console.log('📊 STATISTIKA:');
      console.log('─────────────────────────────────');
      console.log(`🎱 Stollar: ${data.stollar?.length || 0} ta`);
      console.log(`🥤 Mahsulotlar: ${data.mahsulotlar?.length || 0} ta`);
      console.log(`📜 Sessiyalar: ${data.sessiyalar?.length || 0} ta`);
      console.log(`💸 Qarzlar: ${data.qarzlar?.length || 0} ta`);
      console.log(`🔐 Admin parol: ${data.soz?.adminParol || 'yo\'q'}`);
      console.log(`🔐 Ishchi parol: ${data.soz?.ishchiParol || 'yo\'q'}`);
      console.log(`🌗 Rejim: ${data.soz?.kunRejim ? 'Kunduz' : 'Kecha'}`);
      console.log(`📅 Oxirgi yangilanish: ${data.lastUpdated || 'noma\'lum'}`);
      console.log('─────────────────────────────────\n');
      
      // Band stollar
      const bandStollar = data.stollar?.filter(s => s.bosh) || [];
      if (bandStollar.length > 0) {
        console.log('🟢 BAND STOLLAR:');
        bandStollar.forEach(s => {
          console.log(`  • Stol ${s.r} (${s.nomi || 'nomsiz'}) - ${s.mah?.length || 0} mahsulot`);
        });
        console.log('');
      }
      
      // Qarzlar
      if (data.qarzlar?.length > 0) {
        console.log('💸 QARZLAR:');
        data.qarzlar.forEach(q => {
          console.log(`  • ${q.nomi}: ${q.summa?.toLocaleString()} so'm`);
        });
        console.log('');
      }
    }
    
    mongoose.connection.close();
    console.log('✅ Tekshiruv tugadi');
  })
  .catch(err => {
    console.error('❌ Xato:', err.message);
    process.exit(1);
  });

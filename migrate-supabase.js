// MongoDB → Supabase ma'lumot ko'chirish skripti
// Ishga tushirish: node migrate-supabase.js

const mongoose = require('mongoose');

const MONGO_URI =
  'mongodb+srv://biliard:j8wuH7E3n6hQH4qX@cluster0.cangkar.mongodb.net/biliardpro?retryWrites=true&w=majority';
const SUPABASE_URL = 'https://srimbszyrfaxrmpikpke.supabase.co';
const SUPABASE_KEY = 'sb_publishable_4OmUo1pqK1Zxa3OA4SzMlw_rfo2cWgV';

async function migrate() {
  console.log("🔄 MongoDB'dan ma'lumot o'qilmoqda...\n");

  // MongoDB ulanish
  await mongoose.connect(MONGO_URI);
  console.log('✅ MongoDB ulandi');

  const DataSchema = new mongoose.Schema({}, { strict: false });
  const BiliardData = mongoose.model('BiliardData', DataSchema, 'biliarddata');

  const doc = await BiliardData.findOne();
  if (!doc) {
    console.error("❌ MongoDB'da ma'lumot topilmadi");
    process.exit(1);
  }

  const payload = {
    stollar: doc.stollar || [],
    mahsulotlar: doc.mahsulotlar || [],
    sessiyalar: doc.sessiyalar || [],
    qarzlar: doc.qarzlar || [],
    soz: doc.soz || {
      adminParol: '3039',
      ishchiParol: '1234',
      kunRejim: false,
    },
    last_updated: new Date().toISOString(),
  };

  console.log(`📊 Stollar: ${payload.stollar.length} ta`);
  console.log(`🥤 Mahsulotlar: ${payload.mahsulotlar.length} ta`);
  console.log(`📜 Sessiyalar: ${payload.sessiyalar.length} ta`);
  console.log(`💸 Qarzlar: ${payload.qarzlar.length} ta\n`);

  // Supabase — mavjud qatorni topish
  console.log("🔄 Supabase'ga jo'natilmoqda...");

  const getRes = await fetch(
    `${SUPABASE_URL}/rest/v1/biliarddata?select=id&limit=1`,
    {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    },
  );

  const rows = await getRes.json();

  if (!getRes.ok) {
    console.error('❌ Supabase xatosi (GET):', rows);
    process.exit(1);
  }

  let response;
  if (rows.length > 0) {
    // Mavjud qatorni yangilash
    const rowId = rows[0].id;
    response = await fetch(
      `${SUPABASE_URL}/rest/v1/biliarddata?id=eq.${rowId}`,
      {
        method: 'PATCH',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      },
    );
  } else {
    // Yangi qator yaratish
    response = await fetch(`${SUPABASE_URL}/rest/v1/biliarddata`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(payload),
    });
  }

  if (response.ok) {
    console.log("✅ Supabase'ga muvaffaqiyatli ko'chirildi!\n");
    console.log("Keyingi qadam: biliard_pro.html ni Vercel'ga deploy qiling");
  } else {
    const errText = await response.text();
    console.error('❌ Supabase xatosi (PATCH/POST):', response.status, errText);
  }

  mongoose.connection.close();
}

migrate().catch((err) => {
  console.error('❌ Xato:', err.message);
  process.exit(1);
});

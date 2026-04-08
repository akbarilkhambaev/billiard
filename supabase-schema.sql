-- Biliard Pro — Supabase Schema
-- Supabase dashboard > SQL Editor da ishga tushuring

-- 1. Jadval yaratish
CREATE TABLE IF NOT EXISTS biliarddata (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  stollar JSONB NOT NULL DEFAULT '[]',
  mahsulotlar JSONB NOT NULL DEFAULT '[]',
  sessiyalar JSONB NOT NULL DEFAULT '[]',
  qarzlar JSONB NOT NULL DEFAULT '[]',
  soz JSONB NOT NULL DEFAULT '{}',
  last_updated TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Boshlang'ich qator (bitta qator bo'lishi kerak)
INSERT INTO biliarddata (stollar, mahsulotlar, sessiyalar, qarzlar, soz)
VALUES ('[]', '[]', '[]', '[]', '{"adminParol":"3039","ishchiParol":"1234","kunRejim":false}')
ON CONFLICT DO NOTHING;

-- 3. Row Level Security (RLS) — PIN-asosida autentifikatsiya tizim tomonida
ALTER TABLE biliarddata ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all" ON biliarddata
  FOR ALL USING (true) WITH CHECK (true);

-- 4. Realtime yoqish
ALTER PUBLICATION supabase_realtime ADD TABLE biliarddata;

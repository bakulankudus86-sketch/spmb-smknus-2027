-- Initial D1 schema for SPMB SMK Kristen Nusantara Kudus
-- Includes OpenNext tag-cache table + application tables

CREATE TABLE IF NOT EXISTS revalidations (
  tag TEXT NOT NULL,
  revalidatedAt INTEGER NOT NULL,
  stale INTEGER,
  expire INTEGER
);
CREATE INDEX IF NOT EXISTS idx_revalidations_tag ON revalidations (tag);

CREATE TABLE IF NOT EXISTS site_content (
  id TEXT PRIMARY KEY,
  schema_version TEXT NOT NULL,
  content_json TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS media_assets (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  storage_backend TEXT NOT NULL DEFAULT 'd1',
  r2_key TEXT,
  external_url TEXT,
  data_base64 TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sosialisasi_schools (
  no INTEGER PRIMARY KEY,
  nama_sekolah TEXT NOT NULL,
  kecamatan TEXT NOT NULL,
  tim_pra_id INTEGER NOT NULL,
  hari_tanggal TEXT NOT NULL,
  jam TEXT NOT NULL,
  jumlah_kelas TEXT NOT NULL,
  tempat TEXT NOT NULL,
  cp_nama TEXT NOT NULL,
  cp_jabatan TEXT,
  cp_no_hp TEXT NOT NULL,
  petugas_pendamping_json TEXT NOT NULL,
  status TEXT NOT NULL,
  catatan TEXT,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sosialisasi_tim ON sosialisasi_schools (tim_pra_id);
CREATE INDEX IF NOT EXISTS idx_sosialisasi_status ON sosialisasi_schools (status);

CREATE TABLE IF NOT EXISTS registrations (
  id TEXT PRIMARY KEY,
  registration_no TEXT NOT NULL UNIQUE,
  nisn TEXT,
  full_name TEXT NOT NULL,
  origin_school TEXT NOT NULL,
  phone_wa TEXT NOT NULL,
  program_choice_1 TEXT NOT NULL,
  program_choice_2 TEXT,
  admission_track TEXT NOT NULL DEFAULT 'reguler',
  verification_status TEXT NOT NULL DEFAULT 'MENUNGGU',
  selection_status TEXT NOT NULL DEFAULT 'PROSES',
  payload_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_registrations_nisn ON registrations (nisn);
CREATE INDEX IF NOT EXISTS idx_registrations_program1 ON registrations (program_choice_1);

CREATE TABLE IF NOT EXISTS backup_logs (
  id TEXT PRIMARY KEY,
  source TEXT NOT NULL,
  status TEXT NOT NULL,
  records_exported INTEGER NOT NULL DEFAULT 0,
  checksum TEXT,
  note TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_backup_logs_created ON backup_logs (created_at DESC);

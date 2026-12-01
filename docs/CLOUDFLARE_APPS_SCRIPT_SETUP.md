# Panduan Deploy Cloudflare & Backup Google Apps Script

## 1. Resource Cloudflare yang Sudah Dikonfigurasi
- **Worker**: `spmb-smknus-web` ([wrangler.jsonc](../apps/web/wrangler.jsonc))
- **Cloudflare D1**: `spmb_smknus_db` (`616b7af2-3c03-4049-b269-e5a7c1126f28`, wilayah `APAC`)
- **Workers KV (Next.js cache)**: `spmb_smknus_next_cache` (`daa32582bfbd49e299e8e29e1d72f741`)
- **Cloudflare R2 (opsional)**: Belum diaktifkan di Cloudflare Dashboard. Selama R2 belum diaktifkan, gambar otomatis tersimpan di tabel `media_assets` D1 (maks. 1,4 MB per file) atau lewat bridge Web App Google Apps Script ke Google Drive.

## 2. Jalankan Migrasi D1 ke Remote Cloudflare
Jalankan dari folder `apps/web`:

```powershell
cd apps/web
npx wrangler d1 migrations apply DB --remote
```

*(Migrasi `0001_initial.sql` dan `0002_seed_initial_data.sql` akan membuat tabel `revalidations`, `site_content`, `media_assets`, `sosialisasi_schools`, `registrations`, `backup_logs` serta mengisi data awal `site-content.json` dan 26 sekolah sosialisasi.)*

## 3. Atur Worker Secrets (Wajib Sebelum Deploy Publik)
Jalankan dari folder `apps/web`:

```powershell
npx wrangler secret put ADMIN_USERNAME
npx wrangler secret put ADMIN_PASSWORD_HASH
npx wrangler secret put ADMIN_SESSION_SECRET
npx wrangler secret put BACKUP_API_TOKEN
```

Untuk membuat nilai `ADMIN_PASSWORD_HASH` format `scrypt$salt$hash`:
```powershell
node -e "const c=require('crypto'),s=c.randomBytes(16).toString('hex');console.log('scrypt$'+s+'$'+c.scryptSync('PASSWORD_BARU',s,64).toString('hex'))"
```

Opsional (jika ingin push backup otomatis saat admin menyimpan perubahan, dan upload media ke Google Drive lewat Apps Script):
```powershell
npx wrangler secret put APPS_SCRIPT_BACKUP_WEBHOOK_URL
npx wrangler secret put APPS_SCRIPT_MEDIA_URL
```

## 4. Build, Preview Lokal & Deploy
Jalankan dari folder `apps/web`:

```powershell
npm run preview
npm run deploy
```

## 5. Pasang Backup Otomatis Google Apps Script
1. Buat Google Sheets baru, lalu buka **Extensions -> Apps Script**.
2. Salin isi [spmb-backup.gs](../scripts/google-apps-script/spmb-backup.gs) ke `Code.gs`.
3. Buka **Project Settings -> Script Properties**, tambahkan:
   - `SPMB_BASE_URL` = URL Worker hasil deploy (tanpa `/` di akhir)
   - `BACKUP_API_TOKEN` = token yang sama persis dengan secret `BACKUP_API_TOKEN` di Cloudflare
   - `BACKUP_FOLDER_NAME` = `SPMB_Backup_SMK_Nusantara` (opsional)
4. Jalankan fungsi `runScheduledBackup` sekali untuk memberi izin Drive & Sheets.
5. Buat **Triggers -> Add Trigger** untuk `runScheduledBackup` (Time-driven, mis. *Day timer* setiap tengah malam).

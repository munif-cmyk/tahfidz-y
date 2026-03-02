# 🎯 PANDUAN SETUP LENGKAP - Step by Step

## LANGKAH 1: Setup Google Spreadsheet & Apps Script

### A. Buat Spreadsheet
1. Buka browser, ke: https://sheets.google.com
2. Klik tombol **+ Blank** (buat spreadsheet kosong)
3. Klik "Untitled spreadsheet" di kiri atas
4. Ganti nama jadi: **Rekap Tahfidz**

### B. Buka Apps Script Editor
1. Di spreadsheet, klik menu **Extensions**
2. Pilih **Apps Script**
3. Tab baru akan terbuka (Apps Script Editor)

### C. Paste Kode Backend
1. Hapus semua kode default yang ada (function myFunction...)
2. Buka file **google-apps-script.js** dari folder project
3. Copy SEMUA kode
4. Paste ke Apps Script Editor
5. Klik ikon **Save** (disket) atau tekan Ctrl+S
6. Beri nama project: "Rekap Tahfidz API"

---

## LANGKAH 2: Deploy sebagai Web App

### A. Deploy
1. Di Apps Script, klik tombol **Deploy** (pojok kanan atas)
2. Pilih **New deployment**
3. Klik ikon ⚙️ (gear) di samping "Select type"
4. Pilih **Web app**

### B. Konfigurasi Deployment
Isi form seperti ini:
- **Description**: Rekap Tahfidz API v1
- **Execute as**: Me (email@gmail.com)
- **Who has access**: Anyone

Klik **Deploy**

### C. Authorize Access (PENTING!)
1. Popup muncul: "Authorization required"
2. Klik **Authorize access**
3. Pilih akun Google Anda
4. Muncul warning "Google hasn't verified this app"
5. Klik **Advanced** (di bawah)
6. Klik **Go to Rekap Tahfidz API (unsafe)**
7. Scroll ke bawah
8. Klik **Allow**

### D. Copy URL Web App
1. Setelah authorize, muncul popup "Deployment successfully created"
2. **COPY URL** yang ada (format: https://script.google.com/macros/s/AKfy...../exec)
3. Simpan URL ini, akan dipakai di langkah berikutnya

---

## LANGKAH 3: Setup Frontend

### A. Edit File app.js
1. Buka file **js/app.js** dengan text editor
2. Di baris pertama, ada:
   ```javascript
   const WEB_APP_URL = 'GANTI_DENGAN_URL_WEB_APP_ANDA';
   ```
3. Ganti dengan URL yang tadi di-copy:
   ```javascript
   const WEB_APP_URL = 'https://script.google.com/macros/s/AKfy...../exec';
   ```
4. Save file (Ctrl+S)

---

## LANGKAH 4: Testing

### A. Buka Website
1. Double-click file **index.html**
2. Atau klik kanan > Open with > Browser pilihan Anda
3. Website akan terbuka di browser

### B. Test Input Data
1. Isi form:
   - Nama: Ahmad
   - Kelas: 1A
   - Surah: Al-Baqarah
   - Ayat Dari: 1
   - Ayat Sampai: 5
   - Status: Lancar
2. Klik **Simpan Setoran**
3. Tunggu notifikasi "Data berhasil disimpan"
4. Data muncul di tabel

### C. Cek Google Sheets
1. Buka kembali Google Spreadsheet tadi
2. Akan ada sheet baru bernama "Tahfidz"
3. Data yang tadi diinput sudah masuk

### D. Test Fitur Lain
- Test **Edit**: Klik tombol Edit, ubah data, klik Update
- Test **Hapus**: Klik tombol Hapus, konfirmasi
- Test **Filter**: Pilih kelas di dropdown filter
- Test **Refresh**: Klik tombol Refresh

---

## LANGKAH 5: Deploy ke Hosting (Opsional)

### Jika ingin online, upload ke:

**A. GitHub Pages (Gratis)**
1. Buat repo GitHub
2. Upload semua file
3. Settings > Pages > Deploy from main branch
4. Akses via: username.github.io/repo-name

**B. Netlify (Gratis)**
1. Drag & drop folder ke netlify.com/drop
2. Dapat URL otomatis

**C. Vercel (Gratis)**
1. Import project dari GitHub
2. Deploy otomatis

---

## ⚠️ TROUBLESHOOTING

### Problem: Data tidak muncul
**Solusi:**
- Buka Console browser (tekan F12)
- Lihat tab Console, ada error?
- Pastikan URL Web App sudah benar di app.js
- Cek permission: Anyone can access

### Problem: Error saat save
**Solusi:**
- Pastikan semua field form terisi
- Cek koneksi internet
- Buka Apps Script > View > Logs untuk lihat error

### Problem: CORS Error
**Solusi:**
- Pastikan deploy dengan "Who has access: Anyone"
- Re-deploy Apps Script
- Clear browser cache

### Problem: Authorization Error
**Solusi:**
- Ulangi proses authorize di Apps Script
- Pastikan akun Google yang sama

---

## 📱 TESTING DI MOBILE

1. Buka website di HP
2. Semua fitur harus responsive
3. Form bisa diisi dengan mudah
4. Tabel bisa di-scroll horizontal

---

## ✅ CHECKLIST SETUP

- [ ] Spreadsheet dibuat
- [ ] Apps Script code di-paste
- [ ] Web App di-deploy
- [ ] Authorization berhasil
- [ ] URL Web App di-copy
- [ ] URL di-paste ke app.js
- [ ] index.html dibuka di browser
- [ ] Test input data berhasil
- [ ] Data masuk ke Google Sheets
- [ ] Test edit berhasil
- [ ] Test hapus berhasil
- [ ] Test filter berhasil

---

Selamat! Website Rekap Tahfidz sudah siap digunakan! 🎉

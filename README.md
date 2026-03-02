# 📖 Rekap Tahfidz - Sistem Pencatatan Hafalan Santri

Website untuk merekap setoran hafalan santri dengan Google Spreadsheet sebagai database.

## 🚀 CARA SETUP

### 1. Setup Google Spreadsheet

1. Buka Google Sheets: https://sheets.google.com
2. Buat spreadsheet baru
3. Beri nama: "Rekap Tahfidz"
4. Klik **Extensions** > **Apps Script**
5. Hapus kode default, copy-paste kode dari file `google-apps-script.js`
6. Klik **Save** (ikon disket)

### 2. Deploy Web App

1. Di Apps Script, klik **Deploy** > **New deployment**
2. Klik ikon ⚙️ > Pilih **Web app**
3. Isi konfigurasi:
   - Description: "Rekap Tahfidz API"
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Klik **Deploy**
5. Klik **Authorize access** > Pilih akun Google Anda
6. Klik **Advanced** > **Go to [Project Name] (unsafe)**
7. Klik **Allow**
8. **COPY URL WEB APP** yang muncul (format: https://script.google.com/macros/s/.../exec)

### 3. Setup Frontend

1. Buka file `js/app.js`
2. Ganti baris pertama:
   ```javascript
   const WEB_APP_URL = 'PASTE_URL_WEB_APP_ANDA_DISINI';
   ```
3. Save file

### 4. Testing Lokal

1. Buka file `index.html` di browser (double-click)
2. Atau gunakan Live Server di VS Code
3. Test input data, edit, hapus, dan filter

## 📁 STRUKTUR FILE

```
rekap-tahfidz/
├── index.html              # Halaman utama
├── js/
│   └── app.js             # Logic JavaScript
├── google-apps-script.js  # Backend Google Apps Script
└── README.md              # Dokumentasi
```

## ✨ FITUR

- ✅ Input data hafalan
- ✅ Tampil data dalam tabel
- ✅ Edit & hapus data
- ✅ Filter berdasarkan kelas
- ✅ Dashboard statistik
- ✅ Responsive mobile
- ✅ Loading indicator
- ✅ Notifikasi sukses/gagal
- ✅ Konfirmasi hapus

## 🎨 TEKNOLOGI

- HTML5
- Tailwind CSS (CDN)
- Vanilla JavaScript
- Google Apps Script
- Google Spreadsheet

## 📝 CARA PAKAI

1. Isi form input setoran
2. Klik "Simpan Setoran"
3. Data otomatis masuk ke tabel dan Google Sheets
4. Gunakan filter untuk melihat data per kelas
5. Klik "Edit" untuk mengubah data
6. Klik "Hapus" untuk menghapus data

## 🔧 TROUBLESHOOTING

### Data tidak muncul?
- Pastikan URL Web App sudah benar di `js/app.js`
- Cek permission Web App: Anyone can access
- Buka Console browser (F12) untuk lihat error

### Error saat save?
- Pastikan semua field diisi
- Cek koneksi internet
- Pastikan Apps Script sudah di-deploy ulang jika ada perubahan

### Sheet tidak terbuat otomatis?
- Jalankan fungsi `getSheet()` manual di Apps Script
- Atau input data pertama kali, sheet akan terbuat otomatis

## 📞 SUPPORT

Jika ada masalah, cek:
1. Console browser (F12)
2. Logs di Apps Script (View > Logs)
3. Permission Web App

---

Dibuat dengan ❤️ untuk Santri Tahfidz

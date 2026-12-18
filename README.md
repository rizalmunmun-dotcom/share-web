# Share — Kirim Teks dan File

Aplikasi web sederhana berbasis Express dan Socket.IO untuk mengirim teks dan file (maksimal 25 MB) secara langsung antarperangkat melalui browser (misalnya iPhone/iPad dan Windows).

## Menjalankan Secara Lokal

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan server:
   ```bash
   npm start
   ```
3. Buka `http://localhost:3000` di browser pada kedua perangkat/tab dan bergabunglah ke kode ruang yang sama (6–12 huruf atau angka).

## Batasan dan Catatan Keamanan

- **Belum menggunakan enkripsi end-to-end (E2EE):** Versi MVP ini meneruskan teks dan potongan file melalui server menggunakan HTTPS/WSS (saat di-deploy). Jangan gunakan untuk mengirim kata sandi, token, atau informasi sangat sensitif.
- **Kode ruang bersifat perlindungan dasar:** Kode ruang (6–12 karakter alfanumerik) berfungsi sebagai pengelompokan ruang sementara, bukan mekanisme autentikasi kuat.
- **Tidak ada penyimpanan atau pencatatan isi di server:** Server meneruskan pesan secara langsung (*in-memory relay*) dan tidak mencatat isi teks maupun file pengguna ke log server.
- **Batas ukuran:** Teks maksimal 20.000 karakter dan ukuran file maksimal 25 MB.

## Deploy ke Render

1. Unggah proyek ini ke repositori GitHub.
2. Di Render, pilih **New → Web Service** dan hubungkan repositori GitHub tersebut.
3. Gunakan konfigurasi:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Setelah proses deploy selesai, buka URL HTTPS yang diberikan Render pada iPhone/iPad dan Windows untuk menguji pengiriman teks serta file.

# Share — Kirim Teks dan File

Aplikasi web sederhana untuk mengirim teks dan file (maksimal 25 MB) antarperangkat melalui browser (misalnya iPhone/iPad dan Windows), di-host di **Firebase Hosting** dengan sinkronisasi *real-time* melalui **Cloud Firestore** dan **Firebase Anonymous Authentication** (kompatibel dengan Firebase Spark Plan gratis).

## Deploy ke Firebase

1. Pastikan sudah login Firebase CLI (`npx -y firebase-tools@latest login`).
2. Gunakan project Firebase yang terkonfigurasi di `.firebaserc` (`share-web-121826`).
3. Deploy layanan Hosting, Firestore Rules/Indexes, dan Auth:
   ```bash
   npx -y firebase-tools@latest deploy --only hosting,firestore,auth
   ```

## Batasan dan Catatan Keamanan

- **Belum menggunakan enkripsi end-to-end (E2EE):** Versi MVP ini mengirim teks dan potongan file melalui koneksi HTTPS/TLS ke Cloud Firestore pada project Firebase Anda. Jangan gunakan untuk mengirim kata sandi, token, atau informasi sangat sensitif.
- **Kode ruang bersifat perlindungan dasar:** Kode ruang (6–12 karakter alfanumerik) berfungsi sebagai pengelompokan ruang sementara, bukan mekanisme autentikasi kuat. Aturan `firestore.rules` memblokir daftar semua ruang (`allow list: if false` pada `/rooms`), tetapi siapa pun yang mengetahui kode ruang dan mengakses aplikasi dapat membaca/menulis di ruang tersebut.
- **Tidak ada pencatatan isi di server aplikasi:** Mode Firebase Hosting statis tidak menjalankan server Node kustom; file `server.js` dan `package.json` tetap disertakan sebagai referensi versi Express + Socket.IO awal.
- **Batas ukuran:** Teks maksimal 20.000 karakter dan ukuran file maksimal 25 MB (dipecah per 512 KiB).

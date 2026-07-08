# 3G Digital Solution - Website Masa Depan

Website modern untuk perusahaan IT dengan tema hologram masa depan, fitur katalog dinamis, dan manajemen tim.

## 🎨 Fitur Utama

### 1. **Desain Hologram Futuristik**
- Tema warna merah dengan efek hologram
- Animasi scanning dan glowing effects
- Responsif untuk semua perangkat

### 2. **Katalog Produk Interaktif**
- Carousel produk dengan animasi hologram
- Tampil satu produk per slide
- Navigasi dengan tombol dan indicator
- Animasi pembukaan laptop hologram

### 3. **Tim Profesional**
- Kartu tim dengan efek hologram
- Hover untuk melihat nama, umur, dan posisi
- Animasi reveal yang menarik
- Gambar profil yang responsif

### 4. **Multi-Bahasa**
Dukung 6 bahasa:
- 🇮🇩 Bahasa Indonesia
- 🇬🇧 English
- 🇳🇱 Nederlands
- 🇩🇪 Deutsch
- 🇫🇷 Français
- 🇪🇸 Español

### 5. **Admin Panel**
- Manajemen katalog produk
- Manajemen data tim
- Sistem login sederhana
- Real-time updates

## 🚀 Cara Menggunakan

### Akses Website
1. Buka `index.html` di browser
2. Navigasi ke berbagai section
3. Ganti bahasa dari dropdown di navigation

### Akses Admin Panel
1. Klik tombol "Admin" di navigation
2. Masukkan password: `admin123`
3. Kelola katalog dan tim dari dashboard

## 📁 Struktur File

```
3G-Digital-Solution/
├── index.html              # Halaman utama
├── admin.html              # Halaman admin
├── styles.css              # Styling website
├── admin-styles.css        # Styling admin
├── app.js                  # Script utama website
├── admin.js                # Script admin panel
├── translations.js         # Data multi-bahasa
├── firebase-config.js      # Konfigurasi Firebase
├── package.json            # Dependensi project
└── README.md               # Dokumentasi
```

## 🔧 Konfigurasi

### Firebase Setup (Opsional)
Ganti kredensial Firebase di `firebase-config.js`:
```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    // ...
};
```

### Password Admin
Ubah password di `firebase-config.js`:
```javascript
const ADMIN_PASSWORD_HASH = 'your_new_password';
```

## 🌐 Deployment

### Deploy ke Vercel
1. Push kode ke GitHub
2. Import repository di [Vercel](https://vercel.com)
3. Klik "Deploy"

### Deploy ke GitHub Pages
1. Push ke branch `gh-pages`
2. Aktifkan GitHub Pages di settings
3. Website akan live di `username.github.io/3G-Digital-Solution`

## 💾 Data Penyimpanan

Saat ini menggunakan mock database. Untuk data persistent:

### Opsi 1: Firebase Firestore
- Uncomment imports di `firebase-config.js`
- Hubungkan dengan Firebase

### Opsi 2: LocalStorage
- Data tersimpan di browser
- Gunakan `localStorage.setItem()`

### Opsi 3: Backend Custom
- Buat API sendiri
- Hubungkan ke database

## 🎯 Customization

### Mengubah Warna
Edit variabel CSS di `styles.css`:
```css
:root {
    --primary-color: #ff0033;  /* Ubah ke warna pilihan */
    --primary-dark: #cc0028;
    /* ... */
}
```

### Menambah Bahasa
Edit `translations.js`:
```javascript
const translations = {
    id: { /* ... */ },
    en: { /* ... */ },
    pt: {  // Tambah bahasa baru
        'welcome-title': 'Bem-vindo',
        // ...
    }
};
```

### Animasi Kustom
Tambah keyframes baru di CSS atau JS untuk efek unik.

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Kontribusi

Silakan submit issues dan pull requests untuk improvements.

## 📄 Lisensi

MIT License - Bebas digunakan untuk keperluan apapun.

## 📞 Support

Untuk pertanyaan atau support, silakan hubungi tim development.

---

**Dibuat dengan ❤️ oleh Proggaming1**
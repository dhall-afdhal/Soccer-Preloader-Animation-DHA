# 🚀 Quick Start Guide

## Cara Menggunakan Langsung dari GitHub

### Opsi 1: Menggunakan Raw GitHub URL

Copy dan paste kode berikut ke HTML Anda:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Website</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  
  <!-- CSS dari GitHub -->
  <link rel="stylesheet" 
        href="https://raw.githubusercontent.com/dhall-afdhal/Soccer-Preloader-Animation-DHA/main/style.css">
</head>
<body>
  <!-- Konten website Anda -->
  
  <!-- JavaScript dari GitHub -->
  <script src="https://raw.githubusercontent.com/dhall-afdhal/Soccer-Preloader-Animation-DHA/main/script.js"></script>
</body>
</html>
```

### Opsi 2: Menggunakan jsDelivr CDN (Recommended)

jsDelivr lebih cepat dan lebih reliable:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Website</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  
  <!-- CSS dari jsDelivr -->
  <link rel="stylesheet" 
        href="https://cdn.jsdelivr.net/gh/dhall-afdhal/Soccer-Preloader-Animation-DHA@main/style.css">
</head>
<body>
  <!-- Konten website Anda -->
  
  <!-- JavaScript dari jsDelivr -->
  <script src="https://cdn.jsdelivr.net/gh/dhall-afdhal/Soccer-Preloader-Animation-DHA@main/script.js"></script>
</body>
</html>
```

### Opsi 3: Download & Install Manual

1. Download atau clone repository:
```bash
git clone https://github.com/dhall-afdhal/Soccer-Preloader-Animation-DHA.git
```

2. Copy file `script.js` dan `style.css` ke folder proyek Anda

3. Include di HTML:
```html
<link rel="stylesheet" href="./style.css">
<script src="./script.js"></script>
```

## 📝 Catatan Penting

- Preloader akan otomatis muncul di tengah halaman
- Pastikan body Anda memiliki styling yang sesuai (lihat `style.css` untuk referensi)
- Preloader dibuat secara dinamis, jadi tidak perlu menambahkan elemen HTML manual

## 🎨 Kustomisasi

Edit CSS variables di file `style.css` atau tambahkan di HTML Anda:

```css
:root {
  --hue: 210;  /* Ubah nilai ini untuk mengubah warna tema */
}
```

---

**⭐ Jangan lupa berikan Star jika proyek ini membantu Anda!**


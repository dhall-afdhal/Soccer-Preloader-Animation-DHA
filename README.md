# ⚽ Soccer Preloader Animation DHA

<div align="center">

![Soccer Preloader](https://img.shields.io/badge/Soccer-Preloader-blue?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)
![SVG](https://img.shields.io/badge/SVG-Animation-green?style=for-the-badge)
![License](https://img.shields.io/badge/License-All%20Rights%20Reserved-red?style=for-the-badge)

**Animasi preloader berbentuk bola sepak yang elegan dan modern untuk website Anda**

[![GitHub stars](https://img.shields.io/github/stars/dhall-afdhal/Soccer-Preloader-Animation-DHA?style=social)](https://github.com/dhall-afdhal/Soccer-Preloader-Animation-DHA)
[![GitHub forks](https://img.shields.io/github/forks/dhall-afdhal/Soccer-Preloader-Animation-DHA?style=social)](https://github.com/dhall-afdhal/Soccer-Preloader-Animation-DHA)

</div>

---

## 📖 Tentang Proyek

**Soccer Preloader Animation DHA** adalah komponen preloader berbasis JavaScript yang menampilkan animasi bola sepak dengan desain yang menarik. Preloader ini dibuat menggunakan SVG dan JavaScript murni, tanpa dependensi eksternal, sehingga ringan dan mudah diintegrasikan ke dalam proyek web Anda.

### ✨ Fitur Utama

- 🎨 **Animasi Halus** - Animasi rotasi dan pergerakan yang smooth
- ⚡ **Ringan & Cepat** - Tanpa dependensi, pure JavaScript dan SVG
- 🎯 **Mudah Digunakan** - Cukup tambahkan beberapa baris kode
- 📱 **Responsif** - Bekerja dengan baik di semua perangkat
- 🎨 **Dapat Dikustomisasi** - Warna dan ukuran dapat disesuaikan melalui CSS
- 🔧 **Dinamis** - Dibuat secara dinamis menggunakan JavaScript

### 🎯 Kegunaan

Preloader ini sangat cocok untuk digunakan pada:

- **Website Olahraga** - Website sepak bola, futsal, atau olahraga lainnya
- **Landing Page** - Menampilkan loading state yang menarik
- **Aplikasi Web** - Loading indicator untuk aplikasi web modern
- **Portfolio** - Menambahkan sentuhan unik pada portfolio website
- **Dashboard** - Loading state untuk dashboard aplikasi

---

## 🚀 Cara Instalasi & Penggunaan

### 📥 Metode 1: Download Manual

1. Clone atau download repository ini
2. Copy file `script.js` dan `style.css` ke folder proyek Anda
3. Include file-file tersebut di HTML Anda

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Website</title>
  <link rel="stylesheet" href="./style.css">
</head>
<body>
  <!-- Konten Anda -->
  
  <script src="./script.js"></script>
</body>
</html>
```

### 🌐 Metode 2: Langsung dari GitHub (CDN Style)

Anda dapat menggunakan preloader ini langsung dari GitHub tanpa perlu download:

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
  <!-- Konten Anda -->
  
  <!-- JavaScript dari GitHub -->
  <script src="https://raw.githubusercontent.com/dhall-afdhal/Soccer-Preloader-Animation-DHA/main/script.js"></script>
</body>
</html>
```

### 📦 Metode 3: Menggunakan jsDelivr CDN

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
  <!-- Konten Anda -->
  
  <!-- JavaScript dari jsDelivr -->
  <script src="https://cdn.jsdelivr.net/gh/dhall-afdhal/Soccer-Preloader-Animation-DHA@main/script.js"></script>
</body>
</html>
```

### 🎨 Kustomisasi

Anda dapat mengkustomisasi warna dan animasi melalui CSS variables:

```css
:root {
  --hue: 210;              /* Warna utama (0-360) */
  --bg: hsl(var(--hue),10%,85%);  /* Background color */
  --fg: hsl(var(--hue),10%,15%);  /* Foreground color */
  --red: hsl(344,75%,40%);        /* Warna merah stripe */
  --white: hsl(0,0%,100%);        /* Warna putih */
  --blue: hsl(213,81%,21%);       /* Warna biru stripe */
  --trans-dur: 0.3s;              /* Durasi transisi */
}
```

---

## 📁 Struktur File

```
Soccer-Preloader-Animation-DHA/
│
├── index.html          # File HTML contoh
├── script.js           # JavaScript untuk membuat SVG secara dinamis
├── style.css           # Stylesheet dengan animasi CSS
└── README.md           # Dokumentasi proyek
```

---

## 🔧 Teknologi yang Digunakan

- **JavaScript (ES6+)** - Untuk membuat elemen SVG secara dinamis
- **SVG** - Untuk grafik vektor yang scalable
- **CSS3 Animations** - Untuk animasi yang smooth
- **CSS Variables** - Untuk kustomisasi yang mudah

---

## 📝 Cara Kerja

1. **JavaScript** (`script.js`) membuat semua elemen SVG secara dinamis menggunakan DOM API
2. **CSS** (`style.css`) memberikan styling dan animasi menggunakan keyframes
3. Preloader otomatis muncul ketika halaman dimuat
4. Animasi berjalan terus menerus hingga halaman selesai dimuat

---

## 🎬 Preview

Preloader ini menampilkan:
- Bola sepak dengan pattern hexagon
- Tiga lingkaran stripe (merah, putih, biru) yang berputar
- Dots yang muncul dan menghilang secara bergantian
- Shadow effect untuk memberikan efek 3D

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Jika Anda ingin berkontribusi:

1. Fork repository ini
2. Buat branch untuk fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan Anda (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

---

## 📞 Contact & Support

<div align="center">

### 💼 DHA Production Engineering

**📧 Email:** [dhaproductionengineering@gmail.com](mailto:dhaproductionengineering@gmail.com)

**👨‍💻 Developer:** Afdhal

**🏢 Organization:** DHA Production

---

### 💬 Follow & Support

<a href="https://github.com/dhall-afdhal">
  <img src="https://img.shields.io/github/followers/dhall-afdhal?label=Follow&style=social" alt="Follow on GitHub">
</a>

<br><br>

<blockquote>

✨ Jika kamu menyukai proyek ini, jangan lupa untuk memberi ⭐ <b>Star</b> dan <b>Follow</b> <a href="https://github.com/dhall-afdhal">@dhall-afdhal</a> agar tidak ketinggalan update terbaru!

</blockquote>

</div>

---

## 🪪 Lisensi & Hak Cipta

<div align="center">

<h2>🪪 Lisensi & Hak Cipta</h2>

<p>

© <b>2020 - 2025</b> <a href="https://github.com/dhall-afdhal"><b>𝘈𝘧𝘥𝘩𝘢𝘭 & 𝘋𝘏𝘈 𝘗𝘳𝘰𝘥𝘶𝘤𝘵𝘪𝘰𝘯</b></a> — All rights reserved.

</p>

<blockquote>

🧠 <i>Diciptakan dengan semangat belajar, keamanan, dan inovasi oleh Afdhal.</i><br>

💻 <i>Powered by <b>Modern Web Technologies</b> — JavaScript ES6+, SVG, CSS3 Animations.</i>

</blockquote>

</div>

---

<div align="center">

**⭐ Jika proyek ini membantu Anda, jangan lupa berikan Star! ⭐**  

Made with ❤️ by <a href="https://github.com/dhall-afdhal">Afdhal</a> | DHA Production

</div>


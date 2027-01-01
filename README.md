# Parametric Curve Simulator

Draw parametric curves, traced pictures or 3D wireframe models in **Minecraft Bedrock** using only `/execute` commands and armor stands.

**Open it here:** https://mryanz49.github.io/Simulator-Parametrik/

## Features

- **Three shape sources:**
  - *Formula:* `x(t)` and `z(t)` for the ground plane, plus optional `y(t)` for height (3D).
  - *Image / blank canvas:* auto silhouette detection (including holes), manual tracing, drawing tools and multiple parts.
  - *3D model (.obj):* upload a low-poly model, pick an example or draw edges yourself. It can be split into colored parts or drawn as a single parametric curve when the model allows it.
- **Two drawing modes:**
  - *Single point:* a rotating armor stand draws the curve over time. Add more stands to draw faster.
  - *Many points:* two armor stands form a line, and the whole curve appears at once (2D only).
- **Placement:** absolute coordinates or an entity as the center, free 3D rotation, offset and spin animation.
- **Preview:** 2D and 3D views, rotating Fourier vectors, colors per part.
- **Output:** particles (several types) or blocks, automatic splitting by the command block character limit, direct command editing and `.mcpack` download.
- **Comfort:** light and dark mode, collapsible settings panel, save and load.

## Quick start

1. Pick a shape source: formula, image / canvas, or 3D model.
2. Set the size, orientation, position and mode.
3. In game, run the `summon` commands once.
4. Place the commands in command blocks in the order listed (Repeat, then Chain, Always Active).

## How it works

1. The shape is broken into rotating vectors (**Fourier series**).
2. In single point mode, the armor stand's **yaw acts as t**.
3. Commands cannot multiply an angle, so higher frequencies are built by **repeatedly reflecting** the position using `facing` and `positioned ^ ^ ^`.
4. For 3D, the height `y(t)` is built first and tilted upright with one 45° reflection, then `x(t)` and `z(t)` are drawn on top of it.

## Limitations

- Results are approximations. The error shown comes from a simulation, so always check the result in game.
- More detail means longer commands and slower drawing. Sharp corners need many frequencies.
- One chain draws one closed line. Separate parts need their own chain.
- 3D models are limited to 24 parts.

---

# Simulator Kurva Parametrik

Menggambar kurva parametrik, jiplakan gambar, atau model rangka 3D di **Minecraft Bedrock** hanya dengan command `/execute` dan armor stand.

**Buka di sini:** https://mryanz49.github.io/Simulator-Parametrik/

## Fitur

- **Tiga sumber bentuk:**
  - *Rumus:* `x(t)` dan `z(t)` untuk bidang tanah, serta `y(t)` opsional untuk ketinggian (3D).
  - *Gambar / kanvas kosong:* deteksi siluet otomatis (termasuk lubang), jiplak manual, alat gambar, dan banyak bagian.
  - *Model 3D (.obj):* unggah model low-poly, pilih contoh, atau gambar rusuk sendiri. Bisa dipisah menjadi bagian berwarna, atau digambar sebagai satu kurva parametrik jika modelnya memungkinkan.
- **Dua mode gambar:**
  - *1 titik:* armor stand berputar menggambar kurva sedikit demi sedikit. Tambah stand agar lebih cepat.
  - *Titik banyak:* dua armor stand membentuk garis, lalu seluruh kurva muncul sekaligus (hanya 2D).
- **Penempatan:** pusat berupa koordinat absolut atau entity, rotasi 3D bebas, offset, dan animasi putar.
- **Pratinjau:** tampilan 2D dan 3D, vektor Fourier berputar, dan warna per bagian.
- **Hasil:** particle (beberapa jenis) atau block, pemecahan otomatis sesuai batas karakter command block, edit command langsung, dan unduhan `.mcpack`.
- **Kenyamanan:** mode terang dan gelap, panel pengaturan yang bisa disembunyikan, serta simpan dan muat.

## Cara cepat

1. Pilih sumber bentuk: rumus, gambar / kanvas, atau model 3D.
2. Atur ukuran, arah, posisi, dan mode.
3. Di game, jalankan command `summon` sekali.
4. Pasang command di command block sesuai urutan daftar (Repeat, lalu Chain, Always Active).

## Cara kerja

1. Bentuk dipecah menjadi vektor berputar (**deret Fourier**).
2. Di mode 1 titik, **yaw armor stand menjadi t**.
3. Command tidak bisa mengalikan sudut, jadi frekuensi tinggi dibuat dengan **mencerminkan posisi berulang kali** memakai `facing` dan `positioned ^ ^ ^`.
4. Untuk 3D, ketinggian `y(t)` dibuat lebih dulu lalu ditegakkan dengan satu cermin miring 45°, kemudian `x(t)` dan `z(t)` digambar di atasnya.

## Keterbatasan

- Hasilnya pendekatan. Angka selisih berasal dari simulasi, jadi tetap cek hasilnya di game.
- Makin tinggi detail, makin panjang command dan makin lambat gambarnya. Sudut tajam butuh banyak frekuensi.
- Satu rantai command menggambar satu garis tertutup. Bagian terpisah butuh rantai sendiri.
- Model 3D dibatasi 24 bagian.

---
© 2026 Mr.Yanz

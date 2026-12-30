# Parametric Curve Simulator (CCT)

Draw parametric curves or traced pictures in **Minecraft Bedrock** using only `/execute` commands and armor stands.

**Open it here:** https://mryanz49.github.io/Simulator-Parametrik/

> The interface is in Indonesian.

## Features

- **Two shape sources:** type `x(t)` and `y(t)`, or use an image / blank canvas (auto silhouette detection, manual tracing, drawing tools, multiple parts).
- **Two drawing modes:**
  - *Single point:* one armor stand rotates and draws the curve over time.
  - *Many points:* two armor stands form a line, and the whole curve appears at once.
- **Placement:** absolute coordinates or an entity as the center, free 3D rotation, offset and spin animation.
- **Preview:** 2D and 3D views, rotating Fourier vectors.
- **Output:** particles or blocks, automatic splitting by the command block character limit, direct command editing and `.mcpack` download.

## Quick start

1. Choose an example or write your own `x(t)` and `y(t)`.
2. Set the size, position and mode.
3. In game, run the `summon` commands once.
4. Place the commands in command blocks in the order listed (Repeat, then Chain, Always Active).

## How it works

1. The shape is broken into rotating vectors (**Fourier series**).
2. In single point mode, the armor stand's **yaw acts as t**.
3. Commands cannot multiply an angle, so higher frequencies are built by **repeatedly reflecting** the position using `facing` and `positioned ^ ^ ^`.

## Limitations

- Results are approximations. More detail means longer commands and slower drawing.
- Sharp corners need many frequencies.
- One chain draws one closed line. Separate parts need their own chain.
- The error shown on the page comes from a simulation and may differ slightly in game.

---

# Simulator Kurva Parametrik (CCT)

Menggambar kurva parametrik atau jiplakan gambar di **Minecraft Bedrock** hanya dengan command `/execute` dan armor stand.

**Buka di sini:** https://mryanz49.github.io/Simulator-Parametrik/

## Fitur

- **Dua sumber bentuk:** ketik `x(t)` dan `y(t)`, atau pakai gambar / kanvas kosong (deteksi siluet otomatis, jiplak manual, alat gambar, banyak bagian).
- **Dua mode gambar:**
  - *1 titik:* satu armor stand berputar dan menggambar kurva sedikit demi sedikit.
  - *Titik banyak:* dua armor stand membentuk garis, lalu seluruh kurva muncul sekaligus.
- **Penempatan:** pusat berupa koordinat absolut atau entity, rotasi 3D bebas, offset, dan animasi putar.
- **Pratinjau:** tampilan 2D dan 3D, serta vektor Fourier berputar.
- **Hasil:** particle atau block, pemecahan otomatis sesuai batas karakter command block, edit command langsung, dan unduhan `.mcpack`.

## Cara cepat

1. Pilih contoh atau tulis `x(t)` dan `y(t)` sendiri.
2. Atur ukuran, posisi, dan mode.
3. Di game, jalankan command `summon` sekali.
4. Pasang command di command block sesuai urutan daftar (Repeat, lalu Chain, Always Active).

## Cara kerja

1. Bentuk dipecah menjadi vektor berputar (**deret Fourier**).
2. Di mode 1 titik, **yaw armor stand menjadi t**.
3. Command tidak bisa mengalikan sudut, jadi frekuensi tinggi dibuat dengan **mencerminkan posisi berulang kali** memakai `facing` dan `positioned ^ ^ ^`.

## Keterbatasan

- Hasilnya pendekatan. Makin tinggi detail, makin panjang command dan makin lambat gambarnya.
- Sudut tajam butuh banyak frekuensi.
- Satu rantai command menggambar satu garis tertutup. Bagian terpisah butuh rantai sendiri.
- Angka selisih di halaman berasal dari simulasi, sehingga di game bisa sedikit berbeda.

---

## Credits

Made by **Mr.Yanz**. Command techniques build on the knowledge of the Minecraft Bedrock command community.

© 2026 Mr.Yanz

═══════════════════════════════════════════════════
  PORTFOLIO — CINEMATIC PREMIUM WEBSITE
═══════════════════════════════════════════════════

Version: 1.0
Date: 2026
Type: Personal Portfolio / Creative Agency
Style: Cinematic, Luxury, Minimalist, Modern 2026

───────────────────────────────────────────────────
  CARA MENGGANTI SEMUA MEDIA (PANDUAN LENGKAP)
───────────────────────────────────────────────────

🎵 AUDIO / MUSIK BACKGROUND (Auto Play)
═══════════════════════════════════════════════════
File config: js/audio.js

Cara ganti:
  1. Taruh file musik di folder yang sama dengan index.html
  2. Buka js/audio.js
  3. Cari baris: const AUDIO_PATH = './selamat.mp3';
  4. Ganti jadi: const AUDIO_PATH = './nama-musik-kamu.mp3';

Setting tambahan di js/audio.js:
  const DEFAULT_VOLUME = 0.4;     ← Volume (0.0 - 1.0)
  const FADE_IN_DURATION = 2000;  ← Durasi fade in (ms)
  const FADE_OUT_DURATION = 1500; ← Durasi fade out (ms)

Format support: MP3, WAV, OGG
Tips: Musik akan auto-play saat klik tombol ENTER EXPERIENCE

📹 VIDEO BACKGROUND (Intro)
═══════════════════════════════════════════════════
File config: index.html → cari <video id="intro-video">

Cara ganti:
  1. Taruh file video di folder yang sama dengan index.html
  2. Buka index.html, cari bagian VIDEO BACKGROUND
  3. Ganti: src="./video.mp4" → src="./nama-video-kamu.mp4"

Format: MP4 (H.264 codec), WebM
Tips: Video cinematic slow-motion, dark mood, 720p minimum
      Jika tidak punya video, bisa hapus tag <video> dan
      ganti dengan background image atau gradient CSS

👤 FOTO PROFILE (Hero Section)
═══════════════════════════════════════════════════
File config: index.html → cari class="hero-image"

Cara ganti:
  1. Taruh foto di folder yang sama dengan index.html
  2. Buka index.html, cari bagian FOTO PROFILE
  3. Ganti: src="./profile.png" → src="./foto-kamu.jpg"

Format: PNG, JPG, WEBP
Ukuran ideal: 400x500px, portrait orientation
Tips: Foto portrait, background bersih, high quality

📸 FOTO ABOUT
═══════════════════════════════════════════════════
File config: index.html → cari class="about-image"

Cara ganti:
  1. Taruh foto di folder yang sama
  2. Buka index.html, cari bagian FOTO ABOUT
  3. Ganti: src="./about.png" → src="./foto-about-kamu.jpg"

Format: PNG, JPG, WEBP
Ukuran ideal: 400x530px, portrait

🖼️ FOTO GALLERY (6 foto)
═══════════════════════════════════════════════════
File config: index.html → cari class="gallery-item"

Cara ganti:
  1. Taruh 6 foto di folder yang sama
  2. Buka index.html, cari bagian FOTO GALLERY 1-6
  3. Ganti masing-masing:
       src="./gallery1.jpg" → src="./foto-galeri-1.jpg"
       src="./gallery2.jpg" → src="./foto-galeri-2.jpg"
       ...sampai gallery6

Format: JPG, PNG, WEBP
Ukuran ideal: 800x600px atau lebih besar

🎨 PREVIEW PROJECT (6 project)
═══════════════════════════════════════════════════
File config: index.html → cari class="portfolio-card"

Cara ganti:
  1. Taruh 6 gambar preview di folder yang sama
  2. Buka index.html, cari bagian PREVIEW PROJECT 1-6
  3. Ganti masing-masing:
       src="./project1.jpg" → src="./project-kamu-1.jpg"
       src="./project2.jpg" → src="./project-kamu-2.jpg"
       ...sampai project6

Format: JPG, PNG, WEBP
Ukuran ideal: 800x1000px

🖼️ FOTO HANGING PHOTOS (4 foto)
═══════════════════════════════════════════════════
File config: index.html → cari class="hanging-photo"

Cara ganti:
  1. Taruh 4 foto di folder yang sama
  2. Buka index.html, cari bagian FOTO HANGING 1-4
  3. Ganti masing-masing:
       src="./hang1.jpg" → src="./foto-hanging-1.jpg"
       src="./hang2.jpg" → src="./foto-hanging-2.jpg"
       ...sampai hang4

Format: JPG, PNG
Ukuran ideal: 300x400px, portrait

📱 LINK SOSIAL MEDIA
═══════════════════════════════════════════════════
File config: index.html → cari class="social-links"

Cara ganti:
  1. Buka index.html, cari bagian LINK SOSIAL MEDIA
  2. Ganti href="#" dengan URL profil kamu:
       <a href="https://github.com/username-kamu">...</a>
       <a href="https://linkedin.com/in/username-kamu">...</a>
       <a href="https://twitter.com/username-kamu">...</a>
       <a href="https://instagram.com/username-kamu">...</a>

Icon sudah include: GitHub, LinkedIn, Twitter, Instagram
Untuk ganti icon, ganti SVG di dalam tag <a>

───────────────────────────────────────────────────
  CARA MENGGANTI TEKS / KONTEN
───────────────────────────────────────────────────

Buka file index.html dan cari teks berikut:

  "Your Name"              → Ganti dengan nama kamu
  "hello@yourname.com"     → Ganti dengan email kamu
  "Jakarta, Indonesia"     → Ganti dengan lokasi kamu
  "Creative Developer"     → Ganti dengan judul/jabatan
  Deskripsi About          → Edit sesuai profil kamu
  Skill names & progress   → Edit di section Skills
  Project titles & desc    → Edit di section Portfolio
  Experience timeline      → Edit di section Experience
  Contact details          → Edit di section Contact

───────────────────────────────────────────────────
  CARA MENJALANKAN WEBSITE
───────────────────────────────────────────────────

1. PASTIKAN semua file ada di folder yang sama:
   - index.html
   - Folder css/ (3 file)
   - Folder js/ (6 file)
   - File media kamu (video, audio, foto)

2. BUKA file index.html di browser:
   • Double-click index.html, atau
   • Klik kanan → Open With → Browser, atau
   • Jalankan local server:

     Python:  python -m http.server 8000
     Node:    npx serve .
     PHP:     php -S localhost:8000

3. KLIK tombol "ENTER EXPERIENCE" untuk masuk
   → Audio akan auto-play dengan fade in smooth

───────────────────────────────────────────────────
  DEPLOY KE WEB (HOSTING)
───────────────────────────────────────────────────

☁️ Netlify (GRATIS)
───────────────────
1. Daftar di netlify.com
2. Drag & drop folder project ke dashboard
3. Website langsung online!

☁️ Vercel (GRATIS)
───────────────────
1. Install Vercel CLI: npm i -g vercel
2. Jalankan: vercel
3. Ikuti instruksi

☁️ GitHub Pages (GRATIS)
───────────────────
1. Upload ke repository GitHub
2. Settings → Pages → Source: main branch
3. Website online di username.github.io/repo-name

☁️ Hosting Lain
───────────────────
Cukup upload semua file ke server hosting kamu
(FTP, cPanel, File Manager, dll)

───────────────────────────────────────────────────
  TEKNOLOGI YANG DIGUNAKAN
───────────────────────────────────────────────────

• HTML5          → Struktur website
• CSS3           → Styling & layout
• Vanilla JS     → Interaktivitas
• GSAP 3.12      → Animasi profesional
• ScrollTrigger  → Scroll-based animations
• Lenis          → Smooth scrolling
• Google Fonts   → Inter + Playfair Display

TIDAK menggunakan:
• Framework (React, Vue, Angular)
• Template builder
• AI generator
• jQuery

───────────────────────────────────────────────────
  FITUR WEBSITE
───────────────────────────────────────────────────

✓ Cinematic intro dengan video background
✓ Audio background auto-play saat ENTER (fade in smooth)
✓ Smooth scroll (Lenis)
✓ GSAP animations & ScrollTrigger
✓ Floating particles system
✓ Glassmorphism navbar
✓ Mouse-reactive hero image
✓ Typing effect
✓ Parallax scrolling
✓ Skill progress bars
✓ Portfolio cards dengan hover effects
✓ Fullscreen portfolio modal
✓ Gallery dengan parallax & ripple effect
✓ Interactive hanging photos (physics)
✓ Animated timeline
✓ Contact form dengan glassmorphism
✓ Social media icons
✓ Cinematic closing section
✓ Mouse trail effect
✓ Back to top button
✓ Fully responsive (desktop, tablet, mobile)
✓ Touch-optimized
✓ Reduced motion support
✓ Lazy loading images
✓ Session-based intro skip

───────────────────────────────────────────────────
  BROWSER SUPPORT
───────────────────────────────────────────────────

✓ Chrome / Edge (recommended)
✓ Firefox
✓ Safari
✓ Opera
✓ Mobile browsers (iOS Safari, Chrome Mobile)

───────────────────────────────────────────────────
  TIPS OPTIMASI
───────────────────────────────────────────────────

1. KOMPRES gambar sebelum upload:
   • Gunakan TinyPNG.com atau Squoosh.app
   • Format WEBP lebih kecil dari JPG/PNG

2. KOMPRES video:
   • Gunakan HandBrake atau FFmpeg
   • Target: 720p, H.264, < 10MB untuk intro

3. KOMPRES audio:
   • Bitrate 128kbps cukup untuk background
   • Target: < 5MB

4. GUNAKAN CDN untuk library:
   • GSAP, Lenis sudah menggunakan CDN
   • Tidak perlu download manual

───────────────────────────────────────────────────
  KUSTOMISASI LEBIH LANJUT
───────────────────────────────────────────────────

🎨 WARNA
────────
File: css/style.css → cari :root
Ubah variabel CSS:
  --color-accent: #6b8cae;     ← Warna utama (biru cinematic)
  --color-bg: #0a0a0a;         ← Background hitam
  --color-text: #e8e8e8;        ← Teks utama

✏️ FONT
───────
File: index.html → <link> Google Fonts
File: css/style.css → :root
Ubah:
  --font-primary: 'Inter', ...
  --font-display: 'Playfair Display', ...

⚡ KECEPATAN ANIMASI
───────────────────
File: js/animations.js
Ubah duration dan delay values

───────────────────────────────────────────────────
  TROUBLESHOOTING
───────────────────────────────────────────────────

❓ Audio tidak play?
   → Pastikan file audio ada di folder yang sama
   → Cek nama file di js/audio.js → const AUDIO_PATH
   → Browser memblokir autoplay sebelum klik ENTER (normal)
   → Cek console browser (F12 → Console) untuk error

❓ Video tidak muncul?
   → Pastikan file video ada di folder yang sama
   → Cek format (MP4 dengan H.264 codec)
   → Cek nama file sesuai dengan src di index.html

❓ Gambar tidak muncul?
   → Pastikan file gambar ada di folder yang sama
   → Cek ekstensi file (case sensitive!)
   → Cek nama file sesuai dengan src di index.html

❓ Animasi tidak smooth?
   → Tutup tab/browser lain yang banyak
   → Cek di Chrome/Edge (paling optimal)
   → Matikan extensions yang berat

❓ Layout rusak di mobile?
   → Pastikan responsive.css ter-load
   → Clear browser cache (Ctrl+Shift+R)
   → Cek viewport meta tag di index.html

───────────────────────────────────────────────────
  LISENSI
───────────────────────────────────────────────────

Free for personal and commercial use.
Feel free to modify and customize.
Credit appreciated but not required.

───────────────────────────────────────────────────
  SELAMAT MENGGUNAKAN! 🎬
───────────────────────────────────────────────────

# Gerakan Karya Nyata 🇮🇩

Landing page modern, profesional, dan responsif untuk **"Gerakan Karya Nyata"** — platform gerakan anak muda Indonesia untuk berkontribusi melalui kreativitas, inovasi, teknologi, pendidikan, kewirausahaan, dan kegiatan sosial.

---

## ✨ Tech Stack

- **React 18** — functional components & hooks
- **Vite** — build tool cepat
- **Tailwind CSS** — utility-first styling dengan tema kustom (merah, emas, biru)
- **Framer Motion** — animasi fade-up, stagger, scale-in, floating
- **Lucide React** — ikon modern & ringan
- **PostCSS / Autoprefixer** — CSS processing

---

## 🚀 Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Build untuk production
npm run build

# 4. Preview hasil build
npm run preview
```

Buka `http://localhost:5173` di browser.

---

## 📁 Struktur Folder

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx           # Navigasi sticky + mobile menu + logo PNG
│   │   └── Footer.jsx           # Footer dengan logo, menu navigasi, sosial media
│   ├── sections/
│   │   ├── Hero.jsx             # Hero section + ilustrasi animasi + CTA
│   │   ├── About.jsx            # Tentang Kami + 3 core value cards
│   │   ├── Programs.jsx         # Fokus Kontribusi (grid 4 kolom)
│   │   ├── Impact.jsx           # Statistik dampak + animated counter
│   │   ├── Testimonials.jsx     # Testimoni dengan foto profil
│   │   └── CallToAction.jsx     # CTA "Gabung Sekarang"
│   └── ui/
│       ├── SectionHeading.jsx   # Heading reusable (eyebrow + title + desc)
│       ├── IconBadge.jsx        # Badge ikon Lucide dengan warna
│       └── StatCard.jsx         # Kartu statistik dengan animasi counter
├── data/
│   ├── navigation.js            # Data menu navbar
│   ├── values.js                # Data 3 core values
│   ├── programs.js              # Data 4 fokus kontribusi
│   ├── stats.js                 # Data statistik dampak
│   ├── testimonials.js          # Data testimoni + URL foto profil
│   └── footer.js                # Data social links & menu footer
├── hooks/
│   └── useCounter.js            # Custom hook animasi counter on-scroll
├── lib/
│   └── animations.js            # Shared Framer Motion variants
├── App.jsx                      # Root component
├── main.jsx                     # Entry point
├── index.css                    # Tailwind directives + custom utilities
└── public/
    └── logo.png                 # Logo utama (ditampilkan di Navbar & Footer)
```

---

## 🎨 Tema Desain

| Elemen | Detail |
|--------|--------|
| **Warna utama** | Merah (`#dc2626`), Emas (`#fbbf24`), Biru (`#2563eb`) |
| **Font** | Sora (heading) + Plus Jakarta Sans (body) |
| **Animasi** | fade-up, stagger, scale-in, floating, animated counter |
| **Responsive** | Mobile-first, dioptimalkan untuk desktop, tablet, dan mobile |

---

## 📦 Fitur

- ✅ Hero section dengan ilustrasi animasi dan floating chips
- ✅ Tentang Kami dengan 3 core value cards
- ✅ Fokus Kontribusi dengan 4 pilar program
- ✅ Statistik dampak dengan animated counter
- ✅ Testimoni dengan foto profil nyata
- ✅ Call-to-action menarik
- ✅ Navigasi sticky dengan scroll-aware background
- ✅ Mobile menu dengan animasi
- ✅ Smooth scroll antar section
- ✅ Active section tracking di navbar
- ✅ Logo custom (PNG)

---

## ♿ Aksesibilitas

- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<blockquote>`)
- `aria-label`, `aria-current`, `aria-expanded` pada elemen interaktif
- Focus states yang jelas (`focus-visible` ring)
- Kontras warna sesuai standar

---

## 🛠️ Scripts

| Perintah | Deskripsi |
|----------|-----------|
| `npm run dev` | Jalankan dev server (Vite) |
| `npm run build` | Build untuk production |
| `npm run preview` | Preview hasil build |
| `npm run lint` | Jalankan ESLint |

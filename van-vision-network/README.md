# VAN VISION NETWORK — Website (Next.js 14 + TypeScript + Tailwind)

## Quick Start
```bash
npm install
npm run dev
```

## Deploy ke Vercel
1. Push repo ini ke GitHub (atau import langsung di Vercel).
2. Buat project baru di Vercel, pilih repository.
3. Build command: `next build` (default), Output: `.next` (default).
4. Tambahkan Environment Variables bila perlu (CRM, dsb.).
5. Atur domain kustom via Vercel atau Cloudflare.
6. Jalankan Lighthouse test dan perbaiki bila dibutuhkan.

## Struktur
- `app/` — App Router pages (Beranda, Layanan, dst.)
- `components/` — Navbar, Footer, Hero, ValueCards, Testimonials, CaseStudies, ContactForm
- `public/` — favicon, og-image, logo, robots.txt

## Integrasi Lanjut (opsional)
- GA4 + Consent Banner
- HubSpot / Pipedrive untuk form kontak
- Chat (Crisp / Tawk.to)
- CSP ketat (headers) di `next.config.js`

---
© VAN VISION NETWORK


## i18n (ID/EN) dengan next-intl
- Routing berbasis locale: `/id/...` dan `/en/...` (default: `id`).
- Ubah teks di `messages/id.json` dan `messages/en.json`.
- Middleware mengarahkan root `/` → `/id`.

## Google Analytics 4
Set `NEXT_PUBLIC_GA_ID` di environment (mis. `.env.local`). Komponen `GA` otomatis memuat gtag dan melacak page_view pada route change.

## HubSpot CRM (opsional)
Isi variabel:
```
HUBSPOT_PORTAL_ID=
HUBSPOT_FORM_GUID=
HUBSPOT_PRIVATE_APP_TOKEN=
```
Endpoint `POST /api/kontak` akan menyubmit ke HubSpot Forms API. Jika variabel tidak diisi, data hanya dicatat di server log.

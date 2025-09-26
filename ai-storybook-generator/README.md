
# AI Storybook Generator

Aplikasi web untuk membuat buku cerita anak yang dipersonalisasi. Orang tua mengisi form, sistem menghasilkan 6–7 halaman cerita, bisa diunduh sebagai PDF.

## Fitur
- Form input (nama anak, ayah, ibu, tema, karakter tambahan)
- Validasi field wajib
- Generator cerita (fallback template; opsional pakai OpenAI)
- Pratinjau halaman
- Unduh PDF (jsPDF)
- Desain modern (Tailwind)

## Menjalankan Secara Lokal
1. **Install**:
   ```bash
   npm install
   ```
2. (Opsional) salin `.env.example` ke `.env` dan isi `OPENAI_API_KEY` jika ingin pakai OpenAI API.
3. **Dev server**:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000`

## Deploy Cepat
- Vercel: import repo ini, set env `OPENAI_API_KEY` jika diperlukan, lalu deploy.

## Kustomisasi Desain
- Ubah warna gradien di `styles/globals.css` (variabel `--brand-from` & `--brand-to`).

## Struktur
```
pages/
  index.js        -> Form input
  preview.js      -> Pratinjau + unduh PDF
  api/generate.js -> Endpoint generator
components/
  StoryPage.jsx   -> Komponen tampilan halaman
lib/
  generator.js    -> Fallback & (opsional) OpenAI call
styles/
  globals.css     -> Tailwind + utilitas UI
```

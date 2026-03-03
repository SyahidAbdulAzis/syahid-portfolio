# Panduan Deploy ke Vercel

Panduan langkah demi langkah untuk mendeploy project **syahid-portfolio** ke Vercel.

---

## Prasyarat

- Akun [Vercel](https://vercel.com) (gratis)
- Project sudah di-push ke Git (GitHub, GitLab, atau Bitbucket)
- Node.js terpasang di komputer (untuk build lokal opsional)

---

## Langkah 1: Siapkan Repository Git

1. Inisialisasi Git di folder project (jika belum):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: setup portfolio"
   ```
2. Buat repository baru di GitHub/GitLab/Bitbucket.
3. Hubungkan dan push:
   ```bash
   git remote add origin https://github.com/USERNAME/syahid-portfolio.git
   git branch -M main
   git push -u origin main
   ```

---

## Langkah 2: Import Project ke Vercel

1. Buka [vercel.com](https://vercel.com) dan login.
2. Klik **"Add New..."** → **"Project"**.
3. Pilih **"Import Git Repository"**.
4. Pilih repository **syahid-portfolio** (atau nama repo Anda).
5. Klik **"Import"**.

---

## Langkah 3: Konfigurasi Build

Vercel biasanya mendeteksi Vite otomatis. Pastikan:

| Setting        | Nilai              |
|----------------|--------------------|
| **Framework Preset** | Vite            |
| **Build Command**   | `npm run build` |
| **Output Directory**| `dist`          |
| **Install Command** | `npm install`   |

Jika ada environment variables (misalnya untuk Contentful), tambahkan di **Environment Variables** (Langkah 4).

---

## Langkah 4: Environment Variables (Opsional)

Jika project memakai env (contoh: Contentful):

1. Di halaman project Vercel: **Settings** → **Environment Variables**.
2. Tambah variabel, contoh:
   - `VITE_CONTENTFUL_SPACE_ID`
   - `VITE_CONTENTFUL_ACCESS_TOKEN`
3. Pilih environment: **Production**, **Preview**, **Development** sesuai kebutuhan.
4. Simpan.

---

## Langkah 5: Deploy

1. Setelah konfigurasi, klik **"Deploy"**.
2. Tunggu proses build dan deploy selesai.
3. Setelah selesai, Vercel akan memberi URL production (misalnya `syahid-portfolio.vercel.app`).

---

## Langkah 6: Custom Domain (Opsional)

1. Di dashboard project: **Settings** → **Domains**.
2. Klik **"Add"** dan masukkan domain Anda.
3. Ikuti instruksi DNS (tambah record A atau CNAME yang diberikan Vercel).

---

## Build Lokal (Opsional)

Untuk mengetes build seperti di Vercel:

```bash
npm install
npm run build
npm run preview
```

`preview` akan menjalankan build production di lokal.

---

## Troubleshooting

- **Build gagal**: Cek log di Vercel → Deployments → klik deploy yang gagal → **Building**.
- **404 di route**: File `vercel.json` dengan `rewrites` sudah diset agar SPA diarahkan ke `/`.
- **Env tidak terbaca**: Pastikan nama env diawali `VITE_` untuk variabel yang dipakai di client, dan sudah di-set di Environment Variables Vercel.

---

**Selesai.** Portfolio Anda akan terdeploy dan otomatis ter-update setiap push ke branch yang terhubung (biasanya `main`).

# New Year Wish Wall (Next.js + Tailwind CSS + Supabase Realtime)

Aplikasi web interaktif real-time untuk acara Tahun Baru dengan **2 tampilan terpisah & aman**:
1. **`/display`** — Layar LED utama (latar malam, bokeh/kembang api halus, bubble harapan melayang dinamis, QR Code besar yang bisa di-toggle, mode Fullscreen, dan panel moderasi operator ber-PIN).
2. **`/wish?event=ny2027`** — Form pengunjung mobile-first (**terkunci ketat**: pengunjung yang scan QR **hanya bisa mengetik & mengirim wish**, tanpa akses mengubah/menghapus apa pun atau berpindah ke `/display`).

## Struktur Folder
```text
new-year-wish-wall/
├── .env.example
├── supabase/schema.sql
├── src/
│   ├── app/
│   │   ├── display/page.tsx               # Layar LED real-time + moderasi operator
│   │   ├── wish/page.tsx                  # Form pengunjung (terisolasi, submit-only)
│   │   ├── api/wishes/route.ts            # Public GET (visible only) & POST (validasi + rate limit)
│   │   └── api/admin/wishes/              # Moderasi terlindung PIN & Service Role Key
│   ├── components/
│   │   ├── FireworksBg.tsx
│   │   ├── ModerationDrawer.tsx
│   │   ├── QrBadge.tsx
│   │   ├── VisitorWishForm.tsx
│   │   └── WishBubble.tsx
│   ├── lib/
│   │   ├── moderation.ts                  # Filter kata kasar & spam URL
│   │   ├── rate-limit.ts                  # Rate limit per IP
│   │   └── supabase/                      # client.ts (anon) & server.ts (admin)
│   └── types/wish.ts
└── package.json
```

## Cara Menjalankan
1. **Setup Supabase**
   - Buat project baru di Supabase.
   - Buka **SQL Editor** → salin & jalankan seluruh isi `supabase/schema.sql`.
   - RLS sudah mengunci role `anon` hanya untuk `INSERT` wish bersih (`is_hidden = false`) dan `SELECT` wish yang tidak disembunyikan. Pengunjung tidak punya izin `UPDATE` maupun `DELETE`.
2. **Konfigurasi Environment**
   - Salin `.env.example` menjadi `.env.local`.
   - Isi `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_APP_URL`, dan `ADMIN_MODERATION_PIN`.
3. **Install & Jalankan**
   ```bash
   npm install
   npm run dev
   ```
   - Buka `http://localhost:3000/display` di komputer operator / laptop yang terhubung ke layar LED.
   - Buka `http://localhost:3000/wish?event=ny2027` di HP (atau scan QR Code).
4. **Menghubungkan ke Layar LED**
   - Deploy ke Vercel agar memiliki URL HTTPS publik (`NEXT_PUBLIC_APP_URL`).
   - Buka `/display` di browser Chrome/Edge pada laptop operator yang terhubung ke LED wall via HDMI/controller.
   - Klik ikon **Fullscreen** di kanan atas (atau tekan `F11`).
   - Pastikan **QR Code** aktif dan mudah terlihat dari jarak pandang pengunjung.
   - Jika ada wish yang tidak pantas, klik ikon **Perisai (Shield)** → masukkan `ADMIN_MODERATION_PIN` → sembunyikan atau hapus.

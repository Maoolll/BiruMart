# BiruMart v2 - Pemetaan Ketentuan Tugas

Buka `index.html` (butuh internet untuk Tailwind CDN, font, dan peta). Ekstrak ZIP dulu, jangan pindahkan file satu-satu.

## Halaman (minimal 4, saling terhubung lewat navigasi)
| File | Isi |
|---|---|
| `index.html` | Beranda: banner, produk unggulan, daftar, tabel, audio/video, iframe, form kontak |
| `shop.html` | Katalog + detail produk + keranjang + checkout + riwayat pesanan |
| `login.html` / `register.html` | Login & registrasi (desain Login_page) |

## HTML
| Ketentuan | Lokasi |
|---|---|
| Struktur dasar, heading, paragraf | semua halaman |
| Hyperlink antarhalaman | navbar & footer `index.html`, tautan di `login/register.html`, header `shop.html` |
| Ordered list / Unordered list / Description list | `index.html` (Cara Belanja / Kenapa BiruMart / FAQ & Statistik) |
| Tabel | `index.html` (Metode Pembayaran: thead, tbody, tfoot, caption) |
| `<img>` | logo, banner, toko (`img/`) |
| Audio / video | `index.html` (`<audio>` jingle, `<video>` promo) |
| Formulir (input sesuai) | text, email, tel, password, select, radio, checkbox, textarea di form kontak, login, register |
| Iframe | `index.html` (Google Maps) |

## CSS
| Ketentuan | Lokasi |
|---|---|
| Inline | `index.html`, atribut `style` pada paragraf hero (`#sapa`) |
| Internal | `index.html`, blok `<style>` di `<head>` |
| External | `css/beranda.css` (Beranda), `css/style.css` (Katalog) |
| Selector class / id / element | `css/beranda.css` bagian 1 |
| Box model | `.kartu` di `css/beranda.css` bagian 2 (content, padding, border, margin) |
| Background color / image / position / size | `#hero` di `index.html` (CSS internal) |
| Border & border-radius | `.kartu` |
| Float & clear | `.tentang img` (float) dan `.clear-both` / `.clearfix` |
| Position static / relative / absolute / fixed / sticky | `css/beranda.css` bagian 3 (`.pos-static`, `.pos-relative`, `.badge-abs`, `#wa`, `#navbar`) |
| Layout multi-kolom CSS Grid | `.fitur-grid` (CSS) + `grid` Tailwind di banyak tempat |

## JavaScript (lebih dari 5 interaksi)
| Ketentuan | Lokasi |
|---|---|
| Variabel & tipe data, menampilkan nilai variabel | `js/home.js` bagian 1 (string, number, boolean, array) + Console (F12) |
| Operator aritmatika / ternary | `js/home.js` (`rataDiskon`, `labelPromo`), `js/state.js` (`calc`, `fin`) |
| Dialog alert / confirm / prompt | alert: register & form kontak - confirm: logout, hapus item, kirim pesan - prompt: tombol "Sapa Saya" |
| DOM, manipulasi elemen, event | `home.js` (render produk, menu mobile, tombol ke atas), `actions.js` (keranjang, qty, voucher, filter, sort) |
| Validasi formulir | `js/auth.js` (login, register), `js/home.js` (form kontak) |

## Tailwind
Utility warna/ukuran/tipografi, margin/padding, flex & grid, background & border, posisi (`absolute`, `sticky`),
breakpoint responsif (`sm:` `md:` `lg:`) dipakai di semua halaman. Tema warna: `tailwind.config` di tiap `<head>`.

## Struktur JS
`data.js` produk - `auth.js` akun & validasi - `state.js` data & keranjang - `components.js` UI kecil - `pages.js` halaman Katalog -
`router.js` - `actions.js` aksi tombol - `main.js` mulai - `home.js` khusus Beranda.

## Catatan
Akun disimpan di localStorage browser (tanpa server), password di-hash SHA-256. Cukup untuk tugas; untuk produksi gunakan backend.

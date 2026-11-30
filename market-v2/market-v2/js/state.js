/* state.js - UTILITAS, STATE (localStorage), IKON, dan LOGIKA KERANJANG.
   Dimuat pertama: file lain memakai fungsi & variabel dari sini. */

// === 1. UTILITAS: shortcut DOM, format Rupiah, escape HTML, hitung harga akhir ===
const $ = (s) => document.querySelector(s);
const rp0 = (n) => Math.round(n).toLocaleString("id-ID"), rp = (n) => "Rp. " + rp0(n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fin = (p) => p.price * (1 - p.disc / 100), P = (id) => PRODUCTS.find((p) => p.id === id);

// === 2. STATE: semua data aplikasi (disimpan otomatis ke localStorage) ===
const ME = currentUser(); // akun yang sedang login (null = tamu), dari auth.js
const K = "BiruMart_v1_" + (ME ? ME.phone : "guest"); // keranjang & pesanan terpisah per akun
const def = {
  cart: {},
  orders: [],
  mode: "Delivery",
  cat: "Snack",
  q: "",
  sort: "",
  voucher: "",
  addr: 0,
  pay: "cod",
  qty: 1,
  open: "",
  user: { name: ME ? ME.name : "Tamu", id: ME ? ME.phone : "-" },
  addrs: []
};
let S;
try {
  S = { ...def, ...JSON.parse(localStorage.getItem(K) || "{}") };
} catch {
  S = def;
}
S.user = def.user; // selalu ikut akun yang login
const save = () => localStorage.setItem(K, JSON.stringify(S));

// Metode pembayaran (tambah/ubah di sini)
const PAYS = { cod: "CASH ON DELIVERY", qris: "QRIS", bca: "TRANSFER BANK BCA", ewallet: "E-WALLET (GoPay / OVO)" };

// Lokasi toko untuk mode Pick-up
const STORE = "BiruMart Palembang, Jl. Demang Lebar Daun No. 10, Palembang";

// === 3. IKON SVG (dipakai lewat fungsi ic("nama")) ===
const I = {
  cart: '<path d="M3 4h2l2.4 10.5a1 1 0 001 .8h8.7a1 1 0 001-.8L20 8H6.2"/><circle cx="9" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  back: '<path d="M19 12H5M11 5l-7 7 7 7"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  chev: '<path d="M5 9l7 7 7-7"/>',
  check: '<path d="M5 13l4 4L19 7"/>'
};
const ic = (n, c = "w-6 h-6") => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

// === 4. LOGIKA KERANJANG & HARGA ===
const items = () => Object.entries(S.cart).map(([id, q]) => ({ p: P(id), q })).filter((i) => i.p);
const count = () => items().reduce((a, i) => a + i.q, 0);

// Hitung subtotal, ongkir, diskon, voucher, dan total
function calc() {
  const it = items(), sub = it.reduce((a, i) => a + i.p.price * i.q, 0), disc = it.reduce((a, i) => a + (i.p.price - fin(i.p)) * i.q, 0), ship = it.length && S.mode === "Delivery" ? 5e3 : 0;
  let v = 0;
  if (S.voucher === "HEMAT5K" && sub - disc >= 2e4) v = 5e3;
  if (S.voucher === "ONGKIRFREE") v = ship;
  return { sub, disc, ship, v, total: sub - disc + ship - v };
}

// Tambah produk ke keranjang (maks. 99)
const addCart = (id, n = 1) => {
  S.cart[id] = Math.min(99, (S.cart[id] || 0) + n);
  save();
};

// Notifikasi kecil di bawah layar
const toast = (m) => {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = m;
  $("#toast").appendChild(t);
  setTimeout(() => t.remove(), 2200);
};

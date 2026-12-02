/* home.js - Interaksi halaman Beranda (index.html). Butuh data.js & auth.js. */

// ===== 1. VARIABEL & TIPE DATA, lalu MENAMPILKAN NILAI VARIABEL =====
const namaToko = "BiruMart";                                   // string
const totalProduk = PRODUCTS.length;                            // number
const adaDiskon = PRODUCTS.some((p) => p.disc > 0);             // boolean
const kategori = [...new Set(PRODUCTS.map((p) => p.cat))];      // array
const rataDiskon = PRODUCTS.reduce((a, p) => a + p.disc, 0) / totalProduk;   // operator ARITMATIKA
const termurah = Math.min(...PRODUCTS.map((p) => p.price));
const labelPromo = adaDiskon ? "Ada promo hari ini!" : "Belum ada promo"; // operator TERNARY
const rupiah = (n) => "Rp. " + Math.round(n).toLocaleString("id-ID");

console.log(namaToko, { totalProduk, kategori, rataDiskon, termurah });  // tampil di Console (F12)

const gambarProduk = (p) => p.img
  ? `<img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover">`
  : `<div class="w-full h-full grid place-items-center text-6xl" style="background:${p.color}">${p.emoji}</div>`;

// ===== 2. PRODUK UNGGULAN: MANIPULASI DOM (4 produk diskon terbesar) =====
const unggulan = [...PRODUCTS].sort((a, b) => b.disc - a.disc).slice(0, 4);
document.getElementById("unggulan").innerHTML = unggulan.map((p) => `
  <a href="shop.html#/product/${p.id}" class="kartu pos-relative block hover:-translate-y-1 transition">
    <div class="aspect-square rounded-xl overflow-hidden">${gambarProduk(p)}</div>
    ${p.disc ? `<span class="badge-abs bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">-${p.disc}%</span>` : ""}
    <h3 class="mt-2 font-semibold truncate">${p.name}</h3>
    <p class="${p.disc ? "text-red-600" : ""} font-bold">${rupiah(p.price * (1 - p.disc / 100))}</p>
  </a>`).join("");

// ===== 3. AKUN di navbar: Login/Daftar atau Logout (dialog CONFIRM) =====
const me = currentUser();
const area = document.getElementById("auth-area");
if (me) {
  area.innerHTML = `<span>Hai, <b class="text-lime">${me.name}</b></span><button id="logout" class="bg-lime text-brand font-bold rounded-full px-4 py-1">Logout</button>`;
  document.getElementById("logout").addEventListener("click", () => {
    if (confirm("Keluar dari akun " + me.name + "?")) {
      localStorage.removeItem(SESSION_KEY);
      location.reload();
    }
  });
} else {
  area.innerHTML = `<a href="login.html" class="hover:text-lime">Login</a><a href="register.html" class="bg-lime text-brand font-bold rounded-full px-4 py-1">Daftar</a>`;
}

// ===== 4. EVENT: menu mobile, tombol ke atas, sapa (dialog PROMPT) =====
const menu = document.getElementById("menu");
document.getElementById("menu-btn").addEventListener("click", () => {
  menu.classList.toggle("hidden");
  menu.classList.toggle("flex");
});
const totop = document.getElementById("totop");
window.addEventListener("scroll", () => (totop.style.display = scrollY > 400 ? "block" : "none"));
totop.addEventListener("click", () => scrollTo({ top: 0 }));

// ===== 5. VALIDASI FORMULIR KONTAK =====
document.getElementById("form-kontak").addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = val("c-nama"), email = val("c-email"), pesan = val("c-pesan");
  const ok = [
    setErr("c-nama", nama.length >= 3 ? "" : "Nama minimal 3 karakter"),
    setErr("c-email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Format email tidak valid"),
    setErr("c-pesan", pesan.length >= 10 ? "" : "Pesan minimal 10 karakter"),
    setErr("c-setuju", document.getElementById("c-setuju").checked ? "" : "Centang persetujuan dulu"),
  ].every(Boolean);
  if (!ok || !confirm("Kirim pesan sekarang?")) return;
  const box = JSON.parse(localStorage.getItem("BiruMart_messages") || "[]");
  box.push({ nama, email, kategori: document.getElementById("c-kat").value, pesan, waktu: new Date().toISOString() });
  localStorage.setItem("BiruMart_messages", JSON.stringify(box));
  alert("Terima kasih, " + nama + "! Pesanmu sudah kami terima.");
  e.target.reset();
});

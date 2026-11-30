/* components.js - POTONGAN UI kecil yang dipakai berulang (kartu produk, header, harga, dll).
   Tiap komponen = fungsi yang mengembalikan string HTML. */

// Gambar produk: pakai foto jika ada p.img, kalau tidak pakai emoji
const pic = (p) => p.img ? `<img src="${p.img}" alt="${esc(p.name)}" class="w-full h-full object-cover">` : `
  <div class="w-full h-full grid place-items-center text-7xl md:text-8xl" style="background:${p.color}">${p.emoji}</div>`;

// Pita merah "%" untuk produk diskon
const rib = () => `
  <div class="absolute top-0 right-4 bg-red-600 text-white w-9 h-12 text-center pt-1.5 text-xl font-bold" style="clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%)">%</div>`;

// Harga + harga coret + badge diskon
const price = (p) => p.disc ? `<span class="text-red-600 font-semibold text-xl">${rp(fin(p))}</span> <s class="text-xs text-neutral-400">${rp(p.price)}</s> <span class="bg-red-600 text-white text-[10px] px-1 rounded-sm">-${p.disc} %</span>` : `<span class="font-semibold text-xl">${rp(p.price)}</span>`;

// Tombol keranjang + badge jumlah item
const cartBtn = () => `
  <a href="#/cart" class="relative w-11 h-11 md:w-14 md:h-14 rounded-full bg-lime text-brand grid place-items-center shrink-0">${ic("cart")}${count() ? `<span class="absolute -top-1 -right-1 bg-red-600 text-white text-[11px] font-bold rounded-full min-w-5 h-5 grid place-items-center px-1">${count()}</span>` : ""}</a>`;

// Kolom pencarian hijau lime
const searchBar = () => `
  <div class="flex-1 bg-lime rounded-full flex items-center px-5 h-11 md:h-14 max-w-3xl"><input id="q" value="${esc(S.q)}" placeholder="Search Something ..." class="bg-transparent flex-1 outline-none text-brand placeholder-brand/50 min-w-0 font-light text-lg">${ic("search", "w-6 h-6 text-brand")}</div>`;

// Kerangka header biru
const bar = (h) => `
  <header class="bg-brand rounded-b-[2.5rem] px-5 md:px-12 py-5 sticky top-0 z-30 shadow-lg shadow-brand/20 flex items-center gap-3 md:gap-5">${h}</header>`;

// Tombol kembali di header
const back = (to, t = "Back") => `
  <a href="${to}" class="flex items-center gap-3 text-white text-xl font-light mr-auto"><span class="w-11 h-11 rounded-full bg-lime text-brand grid place-items-center">${ic("back")}</span><span class="hidden sm:inline">${t}</span>
  </a>`;

// Kontrol jumlah  ( - 1 + )
const qc = (id, q) => `
  <div class="flex items-center gap-3 mt-auto ml-auto">
    <button data-act="dec" data-id="${id}" class="qb">${ic("minus", "w-4 h-4")}</button><span class="w-14 text-center border-b border-brand text-xl">${q}</span>
    <button data-act="inc" data-id="${id}" class="qb">${ic("plus", "w-4 h-4")}</button>
  </div>`;

// Ringkasan pesanan (Subtotal, Delivery Fee, Discount, Total)
const sum = (c) => [["Subtotal", rp0(c.sub)], ["Delivery Fee", rp0(c.ship)], ["Discount", "-" + rp0(c.disc), 1], ...c.v ? [["Voucher", "-" + rp0(c.v), 1]] : []].map(([a, b, r]) => `
  <div class="flex justify-between text-xl font-light py-1.5"><span>${a}</span><span class="${r ? "text-red-600" : ""}">${b}</span>
  </div>`).join("") + `
  <div class="border-t border-brand mt-3 pt-4 flex justify-between text-2xl font-bold"><span>Total</span><span>${rp(c.total)}</span>
  </div>`;

// Kartu produk di grid Homepage
const card = (p) => `
  <div class="card bg-white rounded-2xl p-3 shadow-md cursor-pointer" data-go="#/product/${p.id}">
    <div class="aspect-square rounded-xl overflow-hidden relative">${pic(p)}${p.disc ? rib() : ""}</div>
    <div class="mt-2 truncate text-lg font-light">${p.name}</div>
    <div class="flex items-end justify-between gap-1">
      <div class="leading-tight">${price(p)}</div>
      <button data-act="add" data-id="${p.id}" aria-label="Tambah" class="qb !w-9 !h-9">${ic("plus", "w-5 h-5")}</button>
    </div>
  </div>`;

/* pages.js - TIAP HALAMAN = 1 fungsi yang mengembalikan HTML.
   Mau ubah tampilan sebuah halaman? Cari fungsinya di sini. */

// Daftar kartu produk setelah difilter (kategori / pencarian) dan diurutkan
function grid() {
  let l = PRODUCTS.slice();
  const q = S.q.trim().toLowerCase();
  if (q) l = l.filter((p) => (p.name + p.brand + p.id + p.cat).toLowerCase().includes(q));
  else if (S.cat !== "Semua") l = l.filter((p) => p.cat === S.cat);
  if (S.sort === "lo") l.sort((a, b) => fin(a) - fin(b));
  if (S.sort === "hi") l.sort((a, b) => fin(b) - fin(a));
  if (S.sort === "disc") l.sort((a, b) => b.disc - a.disc);
  return l.length ? l.map(card).join("") : `
    <p class="col-span-full text-center text-neutral-400 py-16 text-xl">Produk tidak ditemukan \u{1F615}</p>`;
}

// HALAMAN 1: Homepage  ->  #/
function home() {
  const cats = ["Semua", ...new Set(PRODUCTS.map((p) => p.cat))];
  return bar(`
    <div class="flex items-center gap-3 mr-auto">
      <button data-act="account" title="Akun / Logout" class="w-11 h-11 md:w-14 md:h-14 rounded-full bg-lime text-brand font-bold text-xl grid place-items-center">${esc(S.user.name[0] || "U")}</button>
      <div class="text-white hidden sm:block">
        <div class="text-xl md:text-2xl">Hello, <b class="text-lime">${esc(S.user.name)}</b> !</div>
        <div class="text-xs opacity-80">ID : ${esc(S.user.id)}</div>
      </div>
    </div>${cartBtn()}${searchBar()}`) + `
    <main class="px-5 md:px-12 py-6 max-w-7xl mx-auto">
      <div class="flex flex-wrap items-center gap-3"><span class="flex items-center gap-1 pr-3 border-r border-black">${ic("pin", "w-5 h-5 text-brand")}Area <b>Palembang</b></span>
 ${["Delivery", "Pick-up"].map((m) => `
          <button data-act="mode" data-v="${m}" class="chip !py-1 !px-5 text-white ${S.mode === m ? "bg-brand" : "bg-neutral-400"}">${m}</button>`).join("")}
        <span class="ml-auto flex flex-wrap gap-4 text-brand font-semibold underline">
          <a href="index.html">Beranda</a>
          <a href="#/orders">Riwayat Pesanan</a>
          ${ME ? "" : '<a href="login.html">Login</a>'}
        </span>
      </div>
      <h2 class="text-3xl font-light mt-8 mb-4">Category</h2>
      <div class="flex gap-3 overflow-x-auto no-scrollbar pb-2">${cats.map((c) => `
          <button data-act="cat" data-v="${c}" class="chip ${S.cat === c && !S.q ? "bg-brand text-white shadow-md" : "bg-neutral-200 text-white"}">${c}</button>`).join("")}</div>
      <div class="flex items-center justify-between mt-8 mb-4">
        <h2 class="text-3xl font-light">Products</h2>
        <select id="sort" class="inp !w-auto">
          <option value="">Urutkan</option>
          <option value="lo" ${S.sort === "lo" ? "selected" : ""}>Harga terendah</option>
          <option value="hi" ${S.sort === "hi" ? "selected" : ""}>Harga tertinggi</option>
          <option value="disc" ${S.sort === "disc" ? "selected" : ""}>Diskon terbesar</option>
        </select>
      </div>
      <div id="grid" class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 pb-10">${grid()}</div>
    </main>`;
}

// HALAMAN 2: Detail Produk  ->  #/product/ID
function detail(id) {
  const p = P(id);
  if (!p) return bar(back("#/")) + `
    <p class="p-10 text-xl">Produk tidak ditemukan.</p>`;
  const rel = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== id).slice(0, 4);
  return bar(back("#/") + cartBtn() + searchBar()) + `
    <main class="px-5 md:px-12 py-6 max-w-6xl mx-auto">
      <div class="grid md:grid-cols-2 gap-8">
        <div>
          <div class="aspect-square rounded-3xl overflow-hidden relative">${pic(p)}${p.disc ? rib() : ""}</div>
          <h1 class="text-3xl font-light mt-4">${p.name}</h1>
          <div class="mt-1 text-2xl">${price(p)}</div>
          <p class="text-sm text-neutral-400 mt-2">${p.brand} &nbsp;&nbsp; ID Produk : ${p.id}</p>
        </div>
        <div class="flex flex-col">
          <h2 class="text-2xl font-bold">About Product :</h2>
          <p class="mt-4 text-lg font-light">${p.desc}</p>
          <p class="mt-3 text-sm text-neutral-500">Kategori: ${p.cat}</p>
          <div class="mt-auto pt-10">
            <div class="flex items-center justify-center gap-6 mb-5">
              <button data-act="pq" data-v="-1" class="qb !w-11 !h-11">${ic("minus")}</button><span id="pq" class="text-4xl w-28 text-center border-b border-brand">${S.qty}</span>
              <button data-act="pq" data-v="1" class="qb !w-11 !h-11">${ic("plus")}</button>
            </div>
            <button data-act="padd" data-id="${p.id}" class="btn">Add to Cart</button>
          </div>
        </div>
      </div>
 ${rel.length ? `
        <h2 class="text-2xl font-light mt-12 mb-4">Produk Serupa</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 pb-10">${rel.map(card).join("")}</div>` : ""}</main>`;
}

// HALAMAN 3: Keranjang  ->  #/cart
function cart() {
  const it = items(), c = calc();
  return bar(back("#/")) + `
    <main class="px-5 md:px-12 py-6 max-w-6xl mx-auto">
      <h1 class="text-4xl font-extrabold mb-6">CART</h1>
 ${it.length ? `
        <div class="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
          <div class="box !py-2">${it.map(({ p, q }) => `
              <div class="flex gap-4 py-4 border-b last:border-0 border-brand/30">
                <a href="#/product/${p.id}" class="w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden shrink-0 block">${pic(p)}</a>
                <div class="flex-1 min-w-0 flex flex-col">
                  <div class="flex justify-between gap-2">
                    <div>
                      <div class="text-xl font-light">${p.name}</div>
                      <div>${price(p)}</div>
                      <div class="text-xs text-neutral-400">${p.brand}</div>
                    </div>
                    <button data-act="del" data-id="${p.id}" aria-label="Hapus" class="text-red-600 h-fit">${ic("trash")}</button>
                  </div>${qc(p.id, q)}</div>
              </div>`).join("")}</div>
          <div class="box">
            <h2 class="text-2xl font-bold mb-4">Order Summary</h2>${sum(c)}
            <div class="flex gap-2 mt-5"><input id="vc" class="inp uppercase" placeholder="Kode voucher" value="${esc(S.voucher)}">
              <button data-act="voucher" class="qb !w-auto px-4 font-semibold">Pakai</button>
            </div>
            <p class="text-xs text-neutral-500 mt-1">Coba: HEMAT5K (min. belanja 20.000) atau ONGKIRFREE (Delivery)</p>
            <button data-go="#/checkout" class="btn mt-5">Checkout</button>
          </div>
        </div>` : `
        <div class="text-center py-20">
          <div class="text-7xl">\u{1F6D2}</div>
          <p class="text-xl text-neutral-500 my-4">Keranjang masih kosong</p>
          <a href="#/" class="btn !inline-block !w-auto px-10">Belanja Sekarang</a>
        </div>`}</main>`;
}

// HALAMAN 4: Checkout  ->  #/checkout
function checkout() {
  if (!ME) { // wajib login untuk checkout
    alert("Silakan login dulu untuk checkout");
    location.href = "login.html?next=shop.html%23/checkout";
    return "";
  }
  const it = items();
  if (!it.length) {
    location.hash = "#/cart";
    return "";
  }
  const c = calc(), a = S.addrs[S.addr] || S.addrs[0], del = S.mode === "Delivery";
  const addrBox = `
    <div class="bg-brand text-white rounded-lg p-6">
      <button data-act="toggle" data-v="addr" class="flex items-center gap-2 ml-auto font-bold text-xl">${ic("chev", "w-6 h-6")}${del ? "Address" : "Pick-up"}</button>
 ${del && a ? `
        <div class="text-xl"><b>${esc(a.name)}</b> <span class="text-sm">${esc(a.phone)}</span>
        </div><span class="bg-lime text-brand text-sm px-2">${esc(a.label)}</span>
        <p class="mt-2 text-lg font-light">${esc(a.text)}</p>` : `
        <p class="text-lg font-light">${del ? "Belum ada alamat pengiriman. Klik Address untuk menambah." : "Ambil di toko: " + STORE}</p>`}
 ${S.open === "addr" && del ? `
        <div class="mt-4 pt-4 border-t border-white/30 space-y-2">${S.addrs.map((x, i) => `
            <button data-act="selAddr" data-v="${i}" class="block w-full text-left p-2 rounded ${i === S.addr ? "bg-white text-brand" : "bg-white/10"}"><b>${esc(x.label)}</b> - ${esc(x.name)}<br><span class="text-sm">${esc(x.text)}</span>
            </button>`).join("")}
          <details class="mt-2">
            <summary class="cursor-pointer text-lime font-semibold">+ Tambah alamat</summary>
            <div class="grid sm:grid-cols-2 gap-2 mt-2"><input id="a1" class="inp" placeholder="Label (Home/Kampus)"><input id="a2" class="inp" placeholder="Nama penerima"><input id="a3" class="inp sm:col-span-2" placeholder="No. HP">
              <textarea id="a4" class="inp sm:col-span-2" placeholder="Alamat lengkap"></textarea>
              <button data-act="addAddr" class="qb !w-auto px-4 py-2 font-semibold sm:col-span-2">Simpan</button>
            </div>
          </details>
        </div>` : ""}</div>`;
  return bar(back("#/cart", "Back to Cart")) + `
    <main class="px-5 md:px-12 py-6 max-w-6xl mx-auto">
      <h1 class="text-4xl font-extrabold mb-6">CHECKOUT</h1>
      <div class="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
        <div class="space-y-6">${addrBox}
          <div class="box !py-2">${it.map(({ p, q }) => `
              <div class="flex gap-4 py-4 border-b last:border-0 border-brand/30">
                <div class="w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden shrink-0">${pic(p)}</div>
                <div>
                  <div class="text-xl font-light">${p.name} <span class="text-neutral-500">x${q}</span>
                  </div>
                  <div>${price(p)}</div>
                  <div class="text-xs text-neutral-400">${p.brand}</div>
                </div>
              </div>`).join("")}</div>
        </div>
        <div class="space-y-6">
          <div class="box">
            <h2 class="text-2xl font-bold mb-4">Order Summary</h2>${sum(c)}</div>
          <div class="box">
            <h2 class="text-xl font-bold">Payment Method</h2>
            <button data-act="toggle" data-v="pay" class="flex items-center justify-between w-full mt-3 text-2xl font-bold text-brand">${ic("chev", "w-6 h-6 text-black")}<span>${PAYS[S.pay]}</span>
            </button>
 ${S.open === "pay" ? `
              <div class="mt-3 space-y-1">${Object.entries(PAYS).map(([k, v]) => `
                  <button data-act="selPay" data-v="${k}" class="block w-full text-right p-2 rounded font-semibold ${k === S.pay ? "bg-brand text-white" : "hover:bg-white"}">${v}</button>`).join("")}</div>` : ""}</div>
          <button data-act="place" class="btn">Place Order</button>
        </div>
      </div>
    </main>`;
}

// Status pesanan otomatis berdasarkan waktu sejak dipesan
const stat = (o) => {
  const m = (Date.now() - o.t) / 6e4;
  return m < 1 ? ["Diproses", "bg-yellow-400"] : m < 3 ? [o.mode === "Delivery" ? "Dalam Perjalanan" : "Siap Diambil", "bg-blue-500 text-white"] : ["Selesai", "bg-green-500 text-white"];
};
const dt = (t) => new Date(t).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

// HALAMAN 5: Riwayat Pesanan  ->  #/orders
function orders() {
  return bar(back("#/")) + `
    <main class="px-5 md:px-12 py-6 max-w-4xl mx-auto">
      <h1 class="text-4xl font-extrabold mb-6">PESANAN</h1>
 ${S.orders.length ? S.orders.map((o) => {
    const [s, cl] = stat(o);
    return `
        <div class="box mb-5">
          <div class="flex flex-wrap justify-between gap-2">
            <div><b class="text-xl">${o.id}</b>
              <div class="text-sm text-neutral-500">${dt(o.t)} \xB7 ${o.mode} \xB7 ${PAYS[o.pay]}</div>
            </div><span class="${cl} h-fit px-3 py-1 rounded-full text-sm font-semibold">${s}</span>
          </div>
          <ul class="my-3 text-lg font-light">${o.items.map((i) => `
              <li>${i.name} x${i.q} <span class="float-right">${rp(i.price * i.q)}</span>
              </li>`).join("")}</ul>
          <div class="border-t border-brand pt-3 flex justify-between items-center"><b class="text-xl">Total ${rp(o.c.total)}</b>
            <button data-act="reorder" data-id="${o.id}" class="qb !w-auto px-4 font-semibold">Pesan Lagi</button>
          </div>
        </div>`;
  }).join("") : `
        <div class="text-center py-20 text-neutral-500">
          <div class="text-7xl">\u{1F4E6}</div>
          <p class="text-xl mt-4">Belum ada pesanan.</p>
        </div>`}</main>`;
}

// HALAMAN 6: Pesanan Berhasil  ->  #/success/ID
function success(id) {
  const o = S.orders.find((x) => x.id === id);
  if (!o) return home();
  return bar(back("#/")) + `
    <main class="px-5 py-14 max-w-lg mx-auto text-center">
      <div class="w-24 h-24 rounded-full bg-lime text-brand grid place-items-center mx-auto">${ic("check", "w-12 h-12")}</div>
      <h1 class="text-3xl font-extrabold mt-6">Pesanan Berhasil!</h1>
      <p class="text-neutral-500 mt-2">No. pesanan <b class="text-brand">${o.id}</b>
      </p>
      <div class="box mt-6 text-left">${sum(o.c)}
        <p class="text-sm text-neutral-500 mt-3">${o.mode === "Delivery" ? "Dikirim ke: " + esc(o.addr) : "Ambil di: " + STORE}<br>Pembayaran: ${PAYS[o.pay]}</p>
      </div>
      <div class="grid grid-cols-2 gap-3 mt-6">
        <a href="#/orders" class="btn !text-base">Lihat Pesanan</a>
        <a href="#/" class="btn !text-base">Belanja Lagi</a>
      </div>
    </main>`;
}

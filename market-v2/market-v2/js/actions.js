/* actions.js - SEMUA AKSI tombol/klik. Di HTML, tombol memakai data-act="nama"
   lalu dijalankan oleh fungsi bernama sama di objek "acts". Mau tambah fitur? Tambah di sini. */

// Daftar aksi. Dipanggil dari HTML lewat data-act="nama"
const acts = {

  // Tambah produk dari kartu
  add: (id) => {
    addCart(id);
    toast("Ditambahkan ke keranjang");
    render(1);
  },

  // Jumlah +1 di keranjang
  inc: (id) => {
    S.cart[id] = Math.min(99, S.cart[id] + 1);
    save();
    render(1);
  },

  // Jumlah -1 di keranjang
  dec: (id) => {
    S.cart[id] = Math.max(1, S.cart[id] - 1);
    save();
    render(1);
  },

  // Hapus produk dari keranjang
  del: (id) => {
    if (!confirm("Hapus produk ini dari keranjang?")) return; // dialog CONFIRM
    delete S.cart[id];
    save();
    toast("Produk dihapus");
    render(1);
  },

  // Ganti kategori
  cat: (_, v) => {
    S.cat = v;
    S.q = "";
    save();
    render(1);
  },

  // Ganti Delivery / Pick-up
  mode: (_, v) => {
    S.mode = v;
    save();
    toast("Mode: " + v);
    render(1);
  },

  // Ubah jumlah di halaman detail
  pq: (_, v) => {
    S.qty = Math.max(1, Math.min(99, S.qty + +v));
    $("#pq").textContent = S.qty;
  },

  // Add to Cart di halaman detail
  padd: (id) => {
    addCart(id, S.qty);
    S.qty = 1;
    toast("Ditambahkan ke keranjang");
    render(1);
  },

  // Pakai kode voucher
  voucher: () => {
    const c = $("#vc").value.trim().toUpperCase(), k = calc();
    if (!c) {
      S.voucher = "";
      save();
      return render(1);
    }
    if (c === "HEMAT5K" && k.sub - k.disc < 2e4) return toast("Minimal belanja Rp 20.000");
    if (c === "ONGKIRFREE" && S.mode !== "Delivery") return toast("Hanya untuk Delivery");
    if (!["HEMAT5K", "ONGKIRFREE"].includes(c)) return toast("Voucher tidak valid");
    S.voucher = c;
    save();
    toast("Voucher dipakai");
    render(1);
  },

  // Buka/tutup panel Address atau Payment
  toggle: (_, v) => {
    S.open = S.open === v ? "" : v;
    render(1);
  },

  // Pilih alamat
  selAddr: (_, v) => {
    S.addr = +v;
    S.open = "";
    save();
    render(1);
  },

  // Pilih metode pembayaran
  selPay: (_, v) => {
    S.pay = v;
    S.open = "";
    save();
    render(1);
  },

  // Simpan alamat baru
  addAddr: () => {
    const [l, n, h, t] = ["a1", "a2", "a3", "a4"].map((i) => $("#" + i).value.trim());
    if (!l || !n || !h || !t) return toast("Lengkapi semua kolom alamat");
    S.addrs.push({ label: l, name: n, phone: h, text: t });
    S.addr = S.addrs.length - 1;
    S.open = "";
    save();
    toast("Alamat disimpan");
    render(1);
  },

  // Place Order: buat pesanan, kosongkan keranjang
  place: () => {
    if (!ME) { alert("Silakan login dulu"); location.href = "login.html?next=shop.html%23/checkout"; return; }
    const it = items();
    if (!it.length) return toast("Keranjang kosong");
    const a = S.addrs[S.addr];
    if (S.mode === "Delivery" && !a) return toast("Pilih alamat dulu");
    const o = {
      id: "ORD" + String(Date.now()).slice(-8),
      t: Date.now(),
      mode: S.mode,
      pay: S.pay,
      addr: a ? `${a.name} (${a.phone}), ${a.text}` : "",
      c: calc(),
      items: it.map((i) => ({ id: i.p.id, name: i.p.name, q: i.q, price: fin(i.p) }))
    };
    S.orders.unshift(o);
    S.cart = {};
    S.voucher = "";
    save();
    location.hash = "#/success/" + o.id;
  },

  // Pesan lagi dari riwayat
  reorder: (id) => {
    const o = S.orders.find((x) => x.id === id);
    o.items.forEach((i) => P(i.id) && addCart(i.id, i.q));
    toast("Item ditambahkan ke keranjang");
    location.hash = "#/cart";
  },

  // Klik avatar: login (tamu) atau logout (konfirmasi)
  account: () => {
    if (!ME) { location.href = "login.html"; return; }
    if (confirm("Keluar dari akun " + ME.name + "?")) {
      localStorage.removeItem(SESSION_KEY);
      location.href = "login.html";
    }
  }
};

// Satu listener untuk semua tombol ber-atribut data-act / data-go
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act],[data-go]");
  if (!el) return;
  const { act, id, v, go } = el.dataset;
  if (act) acts[act](id, v);
  else location.hash = go;
});

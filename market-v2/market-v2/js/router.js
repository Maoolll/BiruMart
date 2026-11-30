/* router.js - Membaca URL hash (#/cart, #/product/ID, dst) lalu menampilkan halaman yang sesuai. */

// Tampilkan halaman sesuai URL, lalu pasang event pencarian & urutan
function render(keep) {
  const [, a, b] = (location.hash.slice(1) || "/").split("/"), y = scrollY;
  const v = { product: () => detail(b), cart, checkout, orders, success: () => success(b) }[a] || home;
  $("#app").innerHTML = v();
  keep ? scrollTo(0, y) : scrollTo(0, 0);
  const q = $("#q");
  if (q) {
    q.oninput = () => {
      S.q = q.value;
      save();
      if ($("#grid")) {
        $("#grid").innerHTML = grid();
        document.querySelectorAll("[data-act=cat]").forEach((e) => e.classList.toggle("bg-brand", !S.q && e.dataset.v === S.cat));
      }
    };
    q.onkeydown = (e) => {
      if (e.key === "Enter" && !$("#grid")) {
        location.hash = "#/";
      }
    };
  }
  const s = $("#sort");
  if (s) s.onchange = () => {
    S.sort = s.value;
    save();
    $("#grid").innerHTML = grid();
  };
}

// Saat URL hash berubah, render ulang halaman
addEventListener("hashchange", () => {
  S.open = "";
  if (location.hash.startsWith("#/product")) S.qty = 1;
  render();
});

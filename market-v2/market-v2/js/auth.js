/* auth.js - Akun pengguna: register, login, logout, dan validasi form.
   Data akun disimpan di localStorage (tanpa server), jadi hanya untuk latihan/demo. */

const USERS_KEY = "BiruMart_users";
const SESSION_KEY = "BiruMart_session";

// ===== 1. DATA AKUN =====
const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
const currentUser = () => getUsers()[localStorage.getItem(SESSION_KEY)] || null; // null = tamu
const normPhone = (s) => s.replace(/[\s-]/g, "").replace(/^\+62/, "0");

// Password di-hash (SHA-256) sebelum disimpan; kalau browser tidak mendukung, pakai base64
async function hashPass(p) {
  if (!window.crypto || !crypto.subtle) return btoa(unescape(encodeURIComponent(p)));
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(p));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ===== 2. HELPER VALIDASI FORM =====
const val = (id) => document.getElementById(id).value.trim();
const raw = (id) => document.getElementById(id).value;
// Tulis pesan error di <p id="err-ID">; return true kalau tidak ada error
const setErr = (id, msg) => {
  document.getElementById("err-" + id).textContent = msg;
  return !msg;
};
// Setelah login, kembali ke halaman asal (hanya halaman lokal yang diizinkan)
function nextUrl() {
  const n = new URLSearchParams(location.search).get("next") || "";
  return /^[\w.-]+(#[\w\/.-]*)?$/.test(n) ? n : "shop.html";
}

// ===== 3. LOGIN =====
async function onLogin(e) {
  e.preventDefault();
  const acc = normPhone(val("acc")), pass = raw("pass");
  const ok = [
    setErr("acc", acc ? "" : "Account ID / nomor HP wajib diisi"),
    setErr("pass", pass ? "" : "Password wajib diisi"),
  ].every(Boolean);
  if (!ok) return;
  const u = getUsers()[acc];
  if (!u || u.pass !== (await hashPass(pass))) return setErr("form", "ID atau password salah");
  localStorage.setItem(SESSION_KEY, acc);
  location.href = nextUrl();
}

// ===== 4. REGISTER =====
async function onRegister(e) {
  e.preventDefault();
  const nama = val("nama"), hp = normPhone(val("hp")), pass = raw("pass"), pass2 = raw("pass2");
  const ok = [
    setErr("nama", nama.length >= 3 ? "" : "Nama minimal 3 karakter"),
    setErr("hp", /^08\d{8,12}$/.test(hp) ? "" : "Nomor HP tidak valid (contoh: 0812xxxxxxx)"),
    setErr("pass", pass.length >= 6 ? "" : "Password minimal 6 karakter"),
    setErr("pass2", pass2 === pass ? "" : "Konfirmasi password tidak sama"),
  ].every(Boolean);
  if (!ok) return;
  const users = getUsers();
  if (users[hp]) return setErr("hp", "Nomor ini sudah terdaftar");
  users[hp] = { name: nama, phone: hp, pass: await hashPass(pass) };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  alert("Registrasi berhasil! Silakan login. ID akun kamu: " + hp); // dialog ALERT
  location.href = "login.html" + location.search;
}

// ===== 5. PASANG EVENT (hanya jika elemennya ada di halaman) =====
document.getElementById("login-form")?.addEventListener("submit", onLogin);
document.getElementById("register-form")?.addEventListener("submit", onRegister);
document.getElementById("show")?.addEventListener("change", (e) => {
  document.querySelectorAll("input[data-pass]").forEach((i) => (i.type = e.target.checked ? "text" : "password"));
});
document.querySelectorAll("a[data-keep]").forEach((a) => (a.href += location.search)); // bawa parameter ?next=

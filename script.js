// Fitur interaktif: (1) mengetik otomatis, (2) scroll-spy menu, (3) lingkaran skill animasi,
// (4) tab pengalaman, (5) filter + pop-up portofolio, (6) mode gelap, (7) validasi form, (8) tombol ke atas.

// 1. Efek mengetik
const roles = ["mahasiswa Teknologi Informasi", "web developer pemula", "pembelajar UI di Figma"];
const typed = document.getElementById("typed");
let r = 0, c = 0, del = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1400); }
  if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 40 : 80);
}
type();

// 2. Scroll-spy menu + tombol ke atas
const links = [...document.querySelectorAll("#menu a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href")));
const up = document.getElementById("up");
addEventListener("scroll", () => {
  let cur = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
  links.forEach((a, i) => a.classList.toggle("on", i === cur));
  up.classList.toggle("show", scrollY > 400);
}, { passive: true });
up.onclick = () => scrollTo({ top: 0 });

// 3. Lingkaran skill
const skills = [["HTML",85],["Java",70],["Python",80],["Pembuatan Website",80],["Microsoft Excel",80],["Microsoft Word",85],["Desain UI di Figma",75]];
const rings = document.getElementById("rings");
rings.innerHTML = skills.map(([n, v]) =>
  `<div class="skill"><div class="dial" data-v="${v}"><span>0%</span></div><div>${n}</div></div>`).join("");
new IntersectionObserver((es, o) => es.forEach(e => {
  if (!e.isIntersecting) return;
  o.disconnect();
  rings.querySelectorAll(".dial").forEach(d => {
    const max = +d.dataset.v; let n = 0;
    const t = setInterval(() => {
      n = Math.min(n + 2, max);
      d.style.setProperty("--v", n);
      d.firstChild.textContent = n + "%";
      if (n === max) clearInterval(t);
    }, 20);
  });
}), { threshold: 0.3 }).observe(rings);

// 4. Tab pengalaman
document.getElementById("expTabs").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#expTabs button").forEach(x => x.classList.toggle("on", x === b));
  document.getElementById("exp").hidden = b.dataset.t !== "exp";
  document.getElementById("cert").hidden = b.dataset.t !== "cert";
});

// 5. Filter + pop-up portofolio
document.getElementById("filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(".work").forEach(w => w.hidden = b.dataset.f !== "all" && w.dataset.c !== b.dataset.f);
});
const dlg = document.getElementById("dlg");
document.getElementById("works").addEventListener("click", e => {
  const w = e.target.closest(".work"); if (!w) return;
  document.getElementById("dT").textContent = w.dataset.title;
  document.getElementById("dK").textContent = w.dataset.tech;
  document.getElementById("dD").textContent = w.dataset.desc;
  dlg.showModal();
});
document.getElementById("dX").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

// 6. Mode gelap
const themeBtn = document.getElementById("themeBtn");
themeBtn.onclick = () => {
  const d = document.body.classList.toggle("dark");
  themeBtn.textContent = d ? "Mode Terang" : "Mode Gelap";
};

// Menu HP
const sidebar = document.getElementById("sidebar");
document.getElementById("burger").onclick = () => sidebar.classList.toggle("open");
document.getElementById("menu").addEventListener("click", e => { if (e.target.tagName === "A") sidebar.classList.remove("open"); });

// 7. Validasi form kontak
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const n = document.getElementById("n").value.trim();
  const em = document.getElementById("e").value.trim();
  const m = document.getElementById("m").value.trim();
  const out = document.getElementById("status");
  if (!n || !m) return out.textContent = "Nama dan pesan wajib diisi.";
  if (!/^\S+@\S+\.\S+$/.test(em)) return out.textContent = "Format email belum benar.";
  out.textContent = "Terima kasih, " + n + ". Pesanmu sudah siap dikirim lewat aplikasi email.";
  location.href = "mailto:dewinurshaidah@gmail.com?subject=" + encodeURIComponent("Pesan dari " + n) +
    "&body=" + encodeURIComponent(m + "\n\nDari: " + n + " (" + em + ")");
});

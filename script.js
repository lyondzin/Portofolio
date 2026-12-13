const $ = id => document.getElementById(id);


const projects = [
  ["Bubblee","Web app laundry: pesan online, lihat harga sebelum konfirmasi, dan pantau progres cucian.","Web App Laundry","https://github.com/lyondzin/Bubblee","images/bubblee.png"],
  ["Pre-Order Kantin","Pesan makanan kantin kampus tanpa antre, bayar QRIS atau cash, cek estimasi, dan chat penjual.","Web App Kantin","https://github.com/lyondzin/Pre-Order-Kantin","images/kantin.png"]
];

const achievements = [
  ["Juara 1","LKS Cyber Security Jakarta Barat","Meraih juara 1 bidang Cyber Security tingkat Jakarta Barat.",""],
  ["Juara 1","Web Development, Oscar 1.0 (2024)","Kompetisi tim di STT Terpadu Nurul Fikri, Jakarta.","https://cintakasihtzuchi.sch.id/prestasi-web-development-smk-cinta-kasih-tzu-chi-juara-1-kompetisi-oscar-1-0-stt-terpadu-nurul-fikri-jakarta/"]
];


$("projectList").innerHTML = projects.map(([n,d,t,l,img]) => `
  <div class="reveal"><a href="${l}" target="_blank" rel="noopener" class="card block h-full">
    <img src="${img}" alt="Tampilan ${n}" class="w-full aspect-video object-cover object-top rounded-xl mb-4">
    <h3 class="text-xl font-bold">${n}</h3>
    <p class="my-3 text-slate-300">${d}</p>
    <small class="text-[#ffb454]">${t}</small></a></div>`).join("");

$("achievementList").innerHTML = achievements.map(([r,n,d,l]) => `
  <div class="reveal"><div class="card flex gap-6">
    <b class="text-[#ffb454] text-xl shrink-0">${r}</b>
    <div><h3 class="font-bold">${n}</h3><p class="text-slate-300">${d}</p>
    ${l ? `<a href="${l}" target="_blank" rel="noopener" class="underline text-[#ffb454]">Baca beritanya</a>` : ""}</div>
  </div></div>`).join("");
document.querySelectorAll("#skills h2, #skills ul").forEach(el => el.classList.add("reveal"));

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
}), {threshold:.15});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));



const sorot = document.createElement("div");
sorot.className = "sorot";
const progres = document.createElement("div");
progres.className = "progres";
document.body.append(sorot, progres);

addEventListener("pointermove", e => {
  sorot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

addEventListener("scroll", () => {
  const maks = document.documentElement.scrollHeight - innerHeight;
  progres.style.transform = `scaleX(${scrollY / maks})`;
}, { passive: true });

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener("pointerleave", () => card.style.transform = "");
});

const pantau = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  document.querySelectorAll("nav a").forEach(a =>
    a.classList.toggle("aktif", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section").forEach(s => pantau.observe(s));
// ===== JCK Inversiones Generales =====
const WHATSAPP = "51945835446";

// Header al hacer scroll
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll);
onScroll();

// Menú móvil
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  nav.classList.toggle("is-open");
  burger.classList.toggle("is-open");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  burger.classList.remove("is-open");
}));

// Enlace activo según sección
const links = document.querySelectorAll(".nav__link:not(.nav__cta)");
const sections = [...links].map(l => document.querySelector(l.getAttribute("href")));
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => s && sectionObserver.observe(s));

// Animación de aparición
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-visible"); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

// Contadores
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, start = performance.now(), dur = 1600;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObs.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach(el => counterObs.observe(el));

// Filtro de proyectos
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  const f = btn.dataset.filter;
  projects.forEach(p => p.classList.toggle("is-hidden", f !== "all" && p.dataset.cat !== f));
}));

// Formulario -> WhatsApp
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg =
    `Hola JCK Inversiones, soy ${d.get("nombre")}` +
    (d.get("empresa") ? ` de ${d.get("empresa")}` : "") +
    `.\nServicio: ${d.get("servicio")}\nCorreo: ${d.get("correo")}` +
    (d.get("telefono") ? `\nTeléfono: ${d.get("telefono")}` : "") +
    `\n\n${d.get("mensaje")}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  document.getElementById("formOk").hidden = false;
  e.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

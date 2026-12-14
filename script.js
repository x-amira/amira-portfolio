// ===== À COMPLÉTER : laissez "" tant que le lien n'existe pas =====
const CONFIG = {
  github: "",        // ex. "https://github.com/votre-pseudo"
  formEndpoint: "",  // ex. "https://formspree.io/f/xxxxxxx"
  projects: {
    airpodia:  { demo: "", code: "" },
    loopia:    { demo: "", code: "" },
    skillswap: { demo: "", code: "" }
  }
};

const root = document.documentElement;
root.classList.add("js");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Liens : un lien vide reste inactif et le signale
function setLink(link, url) {
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
  } else {
    link.setAttribute("aria-disabled", "true");
    link.title = "Link coming soon";
  }
}
document.querySelectorAll('[data-link="github"]').forEach(a => setLink(a, CONFIG.github));
document.querySelectorAll("[data-project]").forEach(card => {
  const links = CONFIG.projects[card.dataset.project] || {};
  card.querySelectorAll("[data-link]").forEach(a => setLink(a, links[a.dataset.link]));
});

// Menu mobile (plein écran, fermeture par lien, Échap ou clic sur le bouton)
const menu = document.querySelector("#menu");
const menuBtn = document.querySelector(".menu-btn");
const menuLabel = menuBtn.querySelector(".menu-label");
menu.querySelectorAll("li").forEach((li, i) => li.style.setProperty("--i", i));
function toggleMenu(open) {
  menu.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuLabel.textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { toggleMenu(false); menuBtn.focus(); } });
matchMedia("(min-width: 901px)").addEventListener("change", e => { if (e.matches) toggleMenu(false); });

// Thème clair / sombre
const themeBtn = document.querySelector(".theme-btn");
const themeMeta = document.querySelector('meta[name="theme-color"]');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  if (themeMeta) themeMeta.content = theme === "dark" ? "#1B0F14" : "#F7F3EB";
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Apparition au défilement
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  revealItems.forEach(s => observer.observe(s));
} else {
  revealItems.forEach(s => s.classList.add("visible"));
}

// Navigation : état au défilement, barre de progression, retour en haut, parallaxe
const header = document.querySelector(".header");
const progress = document.querySelector(".progress");
const toTop = document.querySelector(".to-top");
const parallax = reduceMotion ? [] : document.querySelectorAll("[data-parallax]");
let ticking = false;
function onScroll() {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle("scrolled", y > 24);
  progress.style.setProperty("--p", max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);
  toTop.classList.toggle("show", y > 500);
  if (y < innerHeight * 1.2) {
    parallax.forEach(el => el.style.setProperty("--py", (y * parseFloat(el.style.getPropertyValue("--s") || 0)).toFixed(1) + "px"));
  }
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Lien actif selon la section visible
const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + entry.target.id));
        navLinks.forEach(a => { if (a.hasAttribute("aria-current")) a.setAttribute("aria-current", "true"); });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });
}

// Heure locale à Tangier et année
const clock = document.querySelector("#clock");
function tick() {
  try { clock.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" }).format(new Date()); }
  catch (e) { clock.parentElement.textContent = "Tangier, Morocco"; }
}
tick();
setInterval(tick, 30000);
document.querySelector("#year").textContent = new Date().getFullYear();

// Copier l'adresse e-mail
const copyBtn = document.querySelector(".copy-btn");
const copyStatus = document.querySelector(".copy-status");
copyBtn.addEventListener("click", async () => {
  const text = copyBtn.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = "Email address copied.";
  } catch (e) {
    copyStatus.textContent = text;
  }
  clearTimeout(copyBtn.t);
  copyBtn.t = setTimeout(() => { copyStatus.textContent = ""; }, 3000);
});

// Formulaire : affiché seulement si un service est configuré
const form = document.querySelector(".form");
if (CONFIG.formEndpoint) {
  form.hidden = false;
  form.action = CONFIG.formEndpoint;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const status = form.querySelector(".status");
    status.textContent = "Sending…";
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      status.textContent = "Message sent. Thank you!";
    } catch (err) {
      status.textContent = "The message was not sent. Please email me instead.";
    }
  });
}

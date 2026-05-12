import gsap from "gsap";

// ─── SPINNER ──────────────────────────────────────────────────────────────
// Se crea dinámicamente y cubre toda la pantalla mientras la página carga
const spinnerOverlay = document.createElement("div");
spinnerOverlay.className = "spinner-overlay";
spinnerOverlay.innerHTML = `<div class="spinner"></div>`;
document.body.prepend(spinnerOverlay);

// ─── REFERENCIAS ──────────────────────────────────────────────────────────
const spans    = document.querySelectorAll(".preloader h1 span");
const overlay  = document.querySelector(".overlay");
const navLinks = document.querySelector("nav .links");
const navSides = document.querySelectorAll("nav > p");
const letters  = document.querySelectorAll(".letter");
const textPs   = document.querySelectorAll(".text-box p");
const icon     = document.querySelector(".text-box .icon");
const video    = document.querySelector(".vd-box video");

// ─── ESTADO INICIAL del contenido del overlay ─────────────────────────────
gsap.set([navSides, navLinks, letters, textPs, icon, video], {
  opacity: 0,
  y: 24,
});
gsap.set(navLinks, { x: "5vw" });

// ─── TIMELINE PRELOADER ───────────────────────────────────────────────────
function startPreloader() {
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete: () => {
      document.querySelector("main").style.overflow = "auto";
    },
  });

  // 1 — Palabras del preloader aparecen una a una
  tl.to(spans, {
    opacity: 1,
    duration: 0.5,
    stagger: 0.35,
  });

  // 2 — Pausa de lectura
  tl.to({}, { duration: 0.5 });

  // 3 — Overlay negro barre la pantalla desde arriba
  tl.to(overlay, {
    clipPath: "polygon(0 0, 100% 0%, 100% 100%, 0 100%)",
    duration: 1.1,
    ease: "power4.inOut",
  });

  // 4 — Nav lateral aparece mientras el overlay termina de abrir
  tl.to(navSides, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.15,
  }, "-=0.4");

  // 5 — Nav links se deslizan de 5vw → 0 en paralelo
  tl.to(navLinks, {
    opacity: 1,
    x: 0,
    y: 0,
    duration: 0.7,
  }, "<");

  // 6 — Letras del logo SVG en cascada
  tl.to(letters, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger: 0.04,
  }, "-=0.4");

  // 7 — Texto inferior + icono
  tl.to([textPs, icon], {
    opacity: 1,
    y: 0,
    duration: 0.5,
    stagger: 0.1,
  }, "-=0.2");

  // 8 — Video
  tl.to(video, {
    opacity: 1,
    y: 0,
    duration: 0.6,
  }, "-=0.2");
}

// ─── ARRANQUE ─────────────────────────────────────────────────────────────
// Usa DOMContentLoaded (rápido) + timeout de seguridad de 500ms.
// No esperamos window.load porque el video puede tardar mucho.
function launchWhenReady() {
  gsap.to(spinnerOverlay, {
    opacity: 0,
    duration: 0.4,
    ease: "power2.out",
    onComplete: () => {
      spinnerOverlay.remove();
      startPreloader();
    },
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(launchWhenReady, 500);
});

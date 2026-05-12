import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── SPINNER ──────────────────────────────────────────────────────────────
const spinner = document.createElement("div");
spinner.className = "spinner-overlay";
spinner.innerHTML = `<div class="spinner"></div>`;
document.body.prepend(spinner);

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    gsap.to(spinner, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
      onComplete: () => spinner.remove(),
    });
  }, 600);
});

// ─── WORD SPLIT en el h1 del hero ────────────────────────────────────────
const h1 = document.querySelector(".content-wrapper h1");
h1.innerHTML = h1.textContent
  .split(" ")
  .map((w) => `<span class="word-outer"><span class="word">${w}</span></span>`)
  .join(" ");

const style = document.createElement("style");
style.textContent = `
  .word-outer { display: inline-block; overflow: hidden; vertical-align: bottom; }
  .word       { display: inline-block; }
`;
document.head.appendChild(style);

// ─── ROTACIONES VÍA GSAP ─────────────────────────────────────────────────
gsap.set(".card1", { rotation: -3 });
gsap.set(".card2", { rotation:  3 });
gsap.set(".card3", { rotation: -3 });

// ─── HERO: palabras suben desde abajo con clip ────────────────────────────
const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

heroTl
  .from(".word", { yPercent: 110, duration: 1, stagger: 0.07 })
  .from(".content-wrapper p", { y: 30, opacity: 0, duration: 0.8 }, "-=0.4")
  .from(".badge-wrapper .badge", {
    scale: 0,
    opacity: 0,
    duration: 0.5,
    stagger: 0.12,
    ease: "back.out(2)",
  }, "-=0.5");

// ─── PARALLAX en el hero ──────────────────────────────────────────────────
gsap.to(".content-wrapper", {
  y: -120,
  ease: "none",
  scrollTrigger: {
    trigger: ".content-wrapper",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});

// ─── WRAPPER DE CARDS: escala al entrar ───────────────────────────────────
gsap.from(".wrapper", {
  scale: 0.85,
  opacity: 0,
  borderRadius: "60px",
  ease: "none",
  scrollTrigger: {
    trigger: ".wrapper",
    start: "top 90%",
    end: "top 40%",
    scrub: 1,
  },
});

// ─── CARDS: abanico progresivo con scrub ─────────────────────────────────
gsap.set([".card1", ".card2", ".card3"], { y: 80, opacity: 0, rotation: 0 });

const cardsTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".wrapper",
    start: "top 60%",
    end: "bottom 70%",
    scrub: 1.5,
  },
});

cardsTl
  .to(".card1", { y: 0, opacity: 1, rotation: -3, duration: 1 })
  .to(".card2", { y: 0, opacity: 1, rotation:  3, duration: 1 }, "-=0.6")
  .to(".card3", { y: 0, opacity: 1, rotation: -3, duration: 1 }, "-=0.6");

// ─── MARQUEE: loop infinito ───────────────────────────────────────────────
// Duplica el track para que el loop sea seamless (cuando termina el primer
// bloque, el segundo ya está en pantalla)
const track = document.querySelector(".marquee-track");
track.innerHTML += track.innerHTML;

// Anima el 50% del ancho total (= 1 copia), luego reinicia al inicio
gsap.to(track, {
  xPercent: -50,
  duration: 18,
  ease: "none",
  repeat: -1,
});

// ─── FEATURES: título + cards con stagger al hacer scroll ────────────────
// Título sube al entrar al viewport
gsap.from(".features-title", {
  y: 50,
  opacity: 0,
  duration: 0.9,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".features-section",
    start: "top 80%",
    toggleActions: "play none none reverse",
  },
});

// Cards del grid entran en cascada (stagger + ScrollTrigger)
// Combina lo aprendido en lecciones anteriores: timeline + stagger + scroll
const featuresTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".features-grid",
    start: "top 80%",
    toggleActions: "play none none reverse",
  },
});

featuresTl.from(".feature-card", {
  y: 60,
  opacity: 0,
  scale: 0.95,
  duration: 0.7,
  stagger: 0.12,
  ease: "power3.out",
});

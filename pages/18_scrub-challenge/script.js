import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── DUPLICAR IMÁGENES para loop seamless ────────────────────────────────
// Se duplica el contenido de cada fila para que cuando la primera copia
// salga por la izquierda, la segunda ya esté en pantalla → loop sin cortes
document.querySelectorAll(".marquee-line").forEach((line) => {
  line.innerHTML += line.innerHTML;
});

// Resetea el CSS transform — GSAP toma el control completo
gsap.set(".scroll-wrapper", { x: 0, xPercent: 0 });

// ─── HELPER: ancho de una copia (la mitad del total duplicado) ───────────
const halfWidth = (selector) =>
  document.querySelector(selector).scrollWidth / 2;

// ─── LOOPS CONTINUOS ─────────────────────────────────────────────────────
// Fila 1: se mueve a la IZQUIERDA (x: 0 → -halfWidth, repeat infinito)
const anim1 = gsap.to("#line1", {
  x: () => -halfWidth("#line1"),
  ease: "none",
  duration: 28,
  repeat: -1,
});

// Fila 2: se mueve a la DERECHA (x: -halfWidth → 0, repeat infinito)
// Al empezar en -halfWidth y terminar en 0, la dirección es opuesta
const anim2 = gsap.fromTo(
  "#line2",
  { x: () => -halfWidth("#line2") },
  { x: 0, ease: "none", duration: 24, repeat: -1 }
);

// Fila 3: se mueve a la IZQUIERDA, velocidad ligeramente distinta a fila 1
const anim3 = gsap.to("#line3", {
  x: () => -halfWidth("#line3"),
  ease: "none",
  duration: 32,
  repeat: -1,
});

// ─── VELOCIDAD DE SCROLL → timeScale ─────────────────────────────────────
// Se rastrea la velocidad manual del scroll frame a frame.
// Al scrollear, el timeScale sube (animación más rápida).
// Al dejar de scrollear, el velocity decae y vuelve a 1 (velocidad normal).
let prevScrollY = window.scrollY;
let velocity = 0;

window.addEventListener("scroll", () => {
  velocity = window.scrollY - prevScrollY;
  prevScrollY = window.scrollY;
});

gsap.ticker.add(() => {
  velocity *= 0.85; // decaimiento: cuanto más bajo, más rápido vuelve a la velocidad base

  // Convierte velocidad de scroll en multiplicador de speed (mín: 1, máx: 6)
  const speed = 1 + Math.min(Math.abs(velocity) * 0.1, 5);

  anim1.timeScale(speed);
  anim2.timeScale(speed); // misma aceleración, dirección ya está baked en el fromTo
  anim3.timeScale(speed);
});

// ─── TEXTO: animaciones de entrada ───────────────────────────────────────
gsap.from(".content-wrapper:first-of-type > *", {
  y: 40,
  opacity: 0,
  duration: 0.9,
  stagger: 0.15,
  ease: "power3.out",
});

gsap.from(".content-wrapper:last-of-type > *", {
  y: 40,
  opacity: 0,
  duration: 0.9,
  stagger: 0.15,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".content-wrapper:last-of-type",
    start: "top 80%",
    toggleActions: "play none none reverse",
  },
});

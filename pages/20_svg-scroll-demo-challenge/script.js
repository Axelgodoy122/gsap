import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────────────────
// TÉCNICA CENTRAL: stroke-dash animation
//   "0px, 999999px"  → path invisible  (dash=cero, gap=infinito)
//   "Xpx, 0.1px"     → path dibujado   (dash=longitud real del path, gap=mínimo)
//   strokeDashoffset: 0.001 evita artefacto visual en valor exactamente 0
// ─────────────────────────────────────────────────────────────────────────────

// ── Helper: construye pares {negro, color, length} ────────────────────────────
// La longitud se obtiene del SVG via getTotalLength() — sin magic numbers
function buildPairs(nodeList) {
  const paths = gsap.utils.toArray(nodeList);
  const half = paths.length / 2;
  return Array.from({ length: half }, (_, i) => {
    const black = paths[i];
    const color = paths[i + half];
    const length = Math.max(black.getTotalLength(), color.getTotalLength());
    return { black, color, length };
  });
}

// ── Helper: agrega tweens de dibujo a una timeline ────────────────────────────
function animarDibujo(tl, pairs, { duracion = 1, paso = 0.1 } = {}) {
  pairs.forEach(({ black, color, length }, i) => {
    tl.to(
      [black, color],
      { strokeDashoffset: 0, strokeDasharray: `${length}px, 0.1px`, duration: duracion },
      i * paso,
    );
  });
}

// ── Helper: agrega tweens de borrado (animación inversa al dibujo) ────────────
function animarBorrado(tl, pairs, { duracion = 2, paso = 0.2 } = {}) {
  pairs.forEach(({ black, color }, i) => {
    tl.to(
      [black, color],
      { strokeDashoffset: 0.001, strokeDasharray: "0px, 999999px", duration: duracion },
      i * paso,
    );
  });
}

// ── Toda la animación vive dentro de matchMedia ───────────────────────────────
// Si el usuario tiene prefers-reduced-motion activo, no se ejecuta nada
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {

  // ── SVG 1: arco iris vertical (primer segmento) ────────────────────────
  const paths = document.querySelectorAll(".ranbow-vertical__1-svg path");
  gsap.set(paths, { strokeDashoffset: 0.001, strokeDasharray: "0px, 999999px" });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".rainbow",
      start: "top center",
      end: "bottom center",
      scrub: 1,
    },
  });
  animarDibujo(tl, buildPairs(paths));

  // ── Rotación de imágenes laterales ────────────────────────────────────
  // CSS: .side-images rotate(-10deg) | .side-images img rotate(10deg)
  // Al hacer scroll, ambas capas van a rotation:0 → se "enderezan" juntas
  gsap.timeline({
    scrollTrigger: {
      trigger: ".black-wrapper",
      start: "20% 70%",
      end: "75% center",
      scrub: 1,
    },
  })
    .to(".side-images", { rotation: 0 })
    .to(".side-images img", { rotation: 0 }, "<");

  // ── SVG 2: arco iris en perspectiva (segundo segmento) ────────────────
  const paths2 = document.querySelectorAll(".ranbow-vertical__2-svg path");
  gsap.set(paths2, { strokeDashoffset: 0.001, strokeDasharray: "0px, 999999px" });

  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".transformed-rainbow",
      start: "top bottom",
      end: "center center",
      scrub: 1,
    },
  });
  animarDibujo(tl2, buildPairs(paths2));

  // ── SVG laterales: bordes izquierdo y derecho ─────────────────────────
  const leftPaths = document.querySelectorAll(".rainbow-sides__left path");
  const rightPaths = document.querySelectorAll(".rainbow-sides__right path");

  // Estado inicial: completamente dibujados con longitud dinámica por path
  gsap.utils.toArray(leftPaths).forEach((p) =>
    gsap.set(p, { strokeDashoffset: 0, strokeDasharray: `${p.getTotalLength()}px, 0.1px` }),
  );
  gsap.utils.toArray(rightPaths).forEach((p) =>
    gsap.set(p, { strokeDashoffset: 0, strokeDasharray: `${p.getTotalLength()}px, 0.1px` }),
  );

  // Izquierda: se borra mientras el contenedor está pinneado
  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".rainbow-sides-container",
      start: "top top",
      end: "bottom top",
      scrub: 1,
      pin: true,
    },
  });
  animarBorrado(tl3, buildPairs(leftPaths));

  // Derecha: mismo efecto sin pin (scroll libre)
  const tl4 = gsap.timeline({
    scrollTrigger: {
      trigger: ".rainbow-sides__right",
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
  });
  animarBorrado(tl4, buildPairs(rightPaths));

  // Limpieza si el usuario activa reduced-motion en caliente
  return () => ScrollTrigger.getAll().forEach((t) => t.kill());
});

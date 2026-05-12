import gsap from "gsap";

// Selecciona todas las cartas y los botones de control
const cards = document.querySelectorAll(".card");
const dealBtn = document.querySelector("#deal");
const resetBtn = document.querySelector("#reset");

// Controla si el mazo ya fue repartido para evitar doble clic
let isDealt = false;

// Posición final de cada carta al repartir: abanico simétrico
const spread = [
  { x: -240, y: 40,  rotation: -20 },
  { x: -120, y: -10, rotation: -10 },
  { x:    0, y: -30, rotation:   0 },
  { x:  120, y: -10, rotation:  10 },
  { x:  240, y:  40, rotation:  20 },
];

// ─── USO 1 DE gsap.set() ───────────────────────────────────────────────────
// Estado inicial: apila todas las cartas en el mismo punto sin ninguna animación.
// gsap.set() es instantáneo — no hay duración ni transición, solo posicionamiento puro.
gsap.set(cards, {
  x: 0,
  y: 0,
  rotation: 0,
  transformOrigin: "bottom center", // el punto de pivote para la rotación en abanico
  boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
});

// ─── REPARTIR ─────────────────────────────────────────────────────────────
dealBtn.addEventListener("click", () => {
  // Evita repartir si las cartas ya están en pantalla
  if (isDealt) return;
  isDealt = true;

  cards.forEach((card, i) => {
    gsap.to(card, {
      x: spread[i].x,         // desplaza cada carta a su posición horizontal
      y: spread[i].y,         // pequeño ajuste vertical para el arco
      rotation: spread[i].rotation, // ángulo de cada carta en el abanico
      duration: 0.5,
      ease: "back.out(1.4)",  // rebote suave al llegar
      delay: i * 0.1,         // stagger manual: cada carta sale 100ms después

      // ─── USO 2 DE gsap.set() ──────────────────────────────────────────
      // Cambio instantáneo de estado en medio de la secuencia.
      // Cuando cada carta termina de animarse, gsap.set() le aplica
      // un borde luminoso al instante, sin transición — puro snap visual.
      onComplete: () =>
        gsap.set(card, {
          boxShadow: "0 0 0 3px #6c5ce7, 0 8px 24px rgba(108,92,231,0.35)",
        }),
    });
  });
});

// ─── RESETEAR ─────────────────────────────────────────────────────────────
resetBtn.addEventListener("click", () => {
  // ─── USO 3 DE gsap.set() ────────────────────────────────────────────────
  // Reset instantáneo: teleporta todas las cartas de vuelta al mazo sin animación.
  // Esta es la diferencia clave con gsap.to(): no hay duración, no hay ease,
  // el cambio ocurre en el mismo frame. Ideal para reinicios de estado.
  gsap.set(cards, {
    x: 0,
    y: 0,
    rotation: 0,
    boxShadow: "0 4px 20px rgba(0,0,0,0.18)", // restaura la sombra original
  });

  // Permite volver a repartir
  isDealt = false;
});

import gsap from "gsap";

const cards = document.querySelectorAll(".card");
const cardArray = Array.from(cards);
const rotations = [-10, -5, 0, 5, 10];

// GSAP dueño del transform
gsap.set(cards, { rotation: (i) => rotations[i] });

// Guarda los centros X naturales de cada carta (sin transforms x).
// La rotación no desplaza el centro al usar transform-origin: center,
// así que este snapshot es exacto.
const naturalCenters = cardArray.map((card) => {
  const r = card.getBoundingClientRect();
  return r.left + r.width / 2;
});

// Offset x actual de cada carta (0 al inicio, se actualiza con cada shuffle)
let currentX = new Array(cardArray.length).fill(0);

// ─── ENTRADA ──────────────────────────────────────────────────────────────
const tl = gsap.timeline({ defaults: { duration: 0.9, ease: "back.out(1.6)" } });
tl.from(cards, { y: 220, opacity: 0, scale: 0.75, stagger: 0.1 })
  .to(cards, { y: -18, duration: 0.6, ease: "power2.out", stagger: -0.08 }, "<0.5")
  .to(cards, { y: 0, duration: 0.5, ease: "power2.inOut", stagger: 0.06 });

// ─── ESTADO ───────────────────────────────────────────────────────────────
let selectedCard = null;
let isAnimating = false;
let isSpread = false;
const spreadX = [-320, -160, 0, 160, 320];

// ─── BOTONES ──────────────────────────────────────────────────────────────
const controls = document.createElement("div");
controls.style.cssText =
  "position:fixed;bottom:32px;left:50%;transform:translateX(-50%);display:flex;gap:12px;z-index:100;";

const shuffleBtn = document.createElement("button");
shuffleBtn.textContent = "🔀 Shuffle";
const spreadBtn = document.createElement("button");
spreadBtn.textContent = "↔ Spread";

[shuffleBtn, spreadBtn].forEach((btn) => {
  btn.style.cssText =
    "padding:10px 24px;border-radius:8px;border:none;font-size:14px;font-weight:600;" +
    "background:#6c5ce7;color:#fff;cursor:pointer;";
});
controls.append(shuffleBtn, spreadBtn);
document.body.append(controls);

// ─── SHUFFLE ──────────────────────────────────────────────────────────────
shuffleBtn.addEventListener("click", () => {
  if (isAnimating) return;
  isAnimating = true;
  selectedCard = null;
  isSpread = false;
  spreadBtn.textContent = "↔ Spread";

  // Genera un orden aleatorio distinto al actual usando Fisher-Yates
  const order = [0, 1, 2, 3, 4];
  do {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  } while (order.every((v, i) => v === i)); // repite si salió el mismo orden

  // targetX[i] = desplazamiento para que la carta i aparezca en el slot de order[i]
  // Se calcula restando los centros naturales: cuánto hay que mover en x
  const targetX = cardArray.map((_, i) => naturalCenters[order[i]] - naturalCenters[i]);
  const newRotations = [...rotations].sort(() => Math.random() - 0.5);

  const shuffleTl = gsap.timeline({ onComplete: () => (isAnimating = false) });

  // Fase 1 — cartas salen volando hacia arriba con rotaciones aleatorias
  shuffleTl.to(cards, {
    y: -520,
    rotation: () => gsap.utils.random(-40, 40),
    opacity: 0,
    scale: 0.8,
    duration: 0.45,
    ease: "power2.in",
    stagger: { amount: 0.2, from: "random" },
  });

  // Fase 2 — se reposicionan debajo de pantalla con los nuevos x y rotaciones
  shuffleTl.set(cards, {
    y: 350,
    x: (i) => targetX[i], // cada carta va a su nuevo slot
    rotation: (i) => newRotations[i],
    opacity: 0,
    scale: 1,
  });

  // Fase 3 — entran desde abajo en oleada, ahora en posiciones intercambiadas
  shuffleTl.to(cards, {
    y: 0,
    opacity: 1,
    duration: 0.6,
    ease: "back.out(1.5)",
    stagger: 0.09,
    onComplete: () => {
      // Actualiza el estado para que hover/click usen las nuevas rotaciones y posiciones
      newRotations.forEach((r, i) => (rotations[i] = r));
      targetX.forEach((x, i) => (currentX[i] = x));
    },
  });
});

// ─── SPREAD ───────────────────────────────────────────────────────────────
spreadBtn.addEventListener("click", () => {
  if (isAnimating) return;
  isAnimating = true;
  selectedCard = null;

  if (!isSpread) {
    gsap.to(cards, {
      x: (i) => spreadX[i],
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.6,
      ease: "back.out(1.3)",
      stagger: 0.07,
      onComplete: () => (isAnimating = false),
    });
    isSpread = true;
    spreadBtn.textContent = "⬡ Fan";
  } else {
    gsap.to(cards, {
      x: (i) => currentX[i], // restaura posición del shuffle (no siempre x:0)
      rotation: (i) => rotations[i],
      scale: 1,
      duration: 0.6,
      ease: "back.out(1.3)",
      stagger: -0.07,
      onComplete: () => (isAnimating = false),
    });
    isSpread = false;
    spreadBtn.textContent = "↔ Spread";
  }
});

// ─── HOVER ────────────────────────────────────────────────────────────────
cardArray.forEach((card, i) => {
  card.addEventListener("mouseenter", () => {
    if (card === selectedCard || isAnimating) return;
    gsap.to(card, {
      y: -30,
      scale: 1.08,
      rotation: isSpread ? 3 : rotations[i] * 0.4,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  card.addEventListener("mouseleave", () => {
    if (card === selectedCard || isAnimating) return;
    gsap.to(card, {
      y: 0,
      scale: 1,
      rotation: isSpread ? 0 : rotations[i],
      duration: 0.35,
      ease: "power2.inOut",
    });
  });

  // ─── CLICK ──────────────────────────────────────────────────────────────
  card.addEventListener("click", () => {
    if (isAnimating) return;

    if (card === selectedCard) {
      gsap.to(card, {
        y: 0,
        scale: 1,
        rotation: isSpread ? 0 : rotations[i],
        zIndex: 0,
        duration: 0.45,
        ease: "back.out(1.4)",
      });
      selectedCard = null;
    } else {
      if (selectedCard) {
        const pi = cardArray.indexOf(selectedCard);
        gsap.to(selectedCard, {
          y: 0,
          scale: 1,
          rotation: isSpread ? 0 : rotations[pi],
          zIndex: 0,
          duration: 0.35,
          ease: "power2.inOut",
        });
      }
      gsap.to(card, {
        y: -90,
        scale: 1.18,
        rotation: 0,
        zIndex: 10,
        duration: 0.45,
        ease: "back.out(1.6)",
      });
      selectedCard = card;
    }
  });
});

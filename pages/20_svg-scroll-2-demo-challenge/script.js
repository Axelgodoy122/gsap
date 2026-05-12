import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── ARCOS LATERALES: entran desde afuera del viewport ───────────────────
gsap.fromTo(
  ".rainbow-sides__right",
  { x: 180, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    ease: "none",
    scrollTrigger: {
      trigger: "main",
      start: "top top",
      end: "+=600",
      scrub: 1,
    },
  }
);

gsap.fromTo(
  ".rainbow-sides__left",
  { x: -180, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    ease: "none",
    scrollTrigger: {
      trigger: "main",
      start: "top top",
      end: "+=600",
      scrub: 1,
    },
  }
);

// ─── RAINBOW VERTICAL 1: parallax + dibujo de paths ──────────────────────
// Parallax: el arco sube más rápido que el scroll (efecto de profundidad)
gsap.to(".rainbow", {
  y: -280,
  ease: "none",
  scrollTrigger: {
    trigger: ".wrapper",
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  },
});

// Dibujo de paths: usa getTotalLength() para obtener la longitud real
// y setProperty para forzar el override del inline style del HTML
const vr1Paths = [...document.querySelectorAll(".ranbow-vertical__1-svg path")];
if (vr1Paths.length) {
  const vr1Tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".wrapper",
      start: "top 70%",
      end: "bottom 30%",
      scrub: 1,
    },
  });

  vr1Paths.forEach((path, i) => {
    const length = path.getTotalLength ? path.getTotalLength() : 600;
    // setProperty fuerza el override del inline style que trae el HTML
    path.style.setProperty("stroke-dasharray", `${length}px`);
    path.style.setProperty("stroke-dashoffset", `${length}px`);

    vr1Tl.fromTo(
      path,
      { strokeDashoffset: length },
      { strokeDashoffset: 0, ease: "none", duration: 1 },
      i * 0.25
    );
  });
}

// ─── RAINBOW VERTICAL 2 (perspectiva 3D): parallax + dibujo ──────────────
gsap.to(".transformed-rainbow-wrapper", {
  y: -150,
  ease: "none",
  scrollTrigger: {
    trigger: ".transformed-rainbow",
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  },
});

const vr2Paths = [...document.querySelectorAll(".ranbow-vertical__2-svg path")];
if (vr2Paths.length) {
  const vr2Tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".transformed-rainbow",
      start: "top 90%",
      end: "bottom 20%",
      scrub: 1,
    },
  });

  vr2Paths.forEach((path, i) => {
    const length = path.getTotalLength ? path.getTotalLength() : 600;
    path.style.setProperty("stroke-dasharray", `${length}px`);
    path.style.setProperty("stroke-dashoffset", `${length}px`);

    vr2Tl.fromTo(
      path,
      { strokeDashoffset: length },
      { strokeDashoffset: 0, ease: "none", duration: 1 },
      i * 0.25
    );
  });
}

// ─── BANNER ───────────────────────────────────────────────────────────────
gsap.fromTo(
  ".banner",
  { y: -100, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    duration: 0.9,
    ease: "back.out(1.6)",
    scrollTrigger: {
      trigger: ".banner",
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
  }
);

// ─── CARD ─────────────────────────────────────────────────────────────────
gsap.fromTo(
  ".card img",
  { scale: 0.8, opacity: 0, y: 80 },
  {
    scale: 1,
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".card",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  }
);

// ─── MARQUEE ──────────────────────────────────────────────────────────────
const marquee = document.querySelector(".marquee-container");
if (marquee) {
  const inner = document.createElement("div");
  inner.style.cssText =
    "display:flex;gap:5vw;align-items:center;white-space:nowrap;flex-shrink:0;";
  inner.innerHTML = marquee.innerHTML + marquee.innerHTML;
  marquee.innerHTML = "";
  marquee.style.overflow = "hidden";
  marquee.style.justifyContent = "flex-start";
  marquee.appendChild(inner);

  gsap.to(inner, {
    x: () => -inner.scrollWidth / 2,
    ease: "none",
    duration: 25,
    repeat: -1,
  });
}

// ─── BLACK WRAPPER ────────────────────────────────────────────────────────
gsap.fromTo(
  ".side-images.left",
  { x: -80, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".black-wrapper",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
  }
);

gsap.fromTo(
  ".side-images.right",
  { x: 80, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".black-wrapper",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
  }
);

gsap.fromTo(
  ".what-is-flowfest-content > *",
  { y: 50, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    duration: 0.7,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".what-is-flowfest-content",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  }
);

// ─── TICKET ───────────────────────────────────────────────────────────────
gsap.fromTo(
  ".ticket-card",
  { scale: 0.9, opacity: 0, y: 60 },
  {
    scale: 1,
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".ticket-container",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  }
);

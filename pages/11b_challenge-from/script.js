import gsap from "gsap";

const card = document.querySelector("#card");

// Entrance animation
gsap.from(card, {
  y: 80,
  opacity: 0,
  rotateY: -15,
  duration: 0.9,
  ease: "back.out(1.4)",
});

card.addEventListener("mouseenter", () => {
  gsap.to(card, {
    rotateY: 180,
    duration: 0.7,
    ease: "power2.inOut",
    transformPerspective: 1000,
  });
});

card.addEventListener("mouseleave", () => {
  gsap.to(card, {
    rotateY: 0,
    duration: 0.7,
    ease: "power2.inOut",
    transformPerspective: 1000,
  });
});

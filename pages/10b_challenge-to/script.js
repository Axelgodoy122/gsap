import gsap from "gsap";

const toasts = document.querySelectorAll(".toast");

gsap.set(toasts, { y: 80, opacity: 0, scale: 0.9 });

const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

toasts.forEach((toast) => {
  tl
    // Slide in from below
    .to(toast, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" })
    // Pulse to grab attention
    .to(toast, { scale: 1.06, duration: 0.12, ease: "power1.inOut", yoyo: true, repeat: 1 })
    // Hold visible
    .to(toast, { duration: 1.2 })
    // Slide out upward
    .to(toast, { y: -60, opacity: 0, scale: 0.95, duration: 0.4, ease: "expo.in" })
    // Reset for next loop
    .set(toast, { y: 80, scale: 0.9 });
});

import gsap from "gsap";

// Selecciona todos los botones de reacción dentro de .reactions
const buttons = document.querySelectorAll(".reactions button");

// Recorre cada botón y le agrega un listener de clic
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    // Lee el emoji del atributo data-emoji del botón clickeado
    const emoji = button.dataset.emoji;

    // Obtiene la posición y tamaño del botón relativa al viewport
    const rect = button.getBoundingClientRect();

    // Crea un nuevo div que será la burbuja flotante
    const bubble = document.createElement("div");

    // Le aplica la clase .bubble (position: absolute, pointer-events: none, etc.)
    bubble.classList.add("bubble");

    // Pone el emoji como contenido de texto del div
    bubble.textContent = emoji;

    // Agrega la burbuja al body para que se posicione en coordenadas de pantalla
    document.body.appendChild(bubble);

    // Genera un desplazamiento horizontal aleatorio entre -20px y +20px
    const xDrift = (Math.random() - 0.5) * 40;

    // Posiciona la burbuja instantáneamente encima del botón (sin animación)
    gsap.set(bubble, {
      left: rect.left + rect.width / 2 + xDrift, // centro del botón + drift aleatorio
      top: rect.top,                               // misma altura que el botón
      xPercent: -50,                               // centra horizontalmente el div sobre ese punto
      yPercent: -50,                               // centra verticalmente el div sobre ese punto
    });

    // Anima la burbuja desde su estado inicial hasta su estado final
    gsap.fromTo(
      bubble,
      // Estado FROM: así luce al nacer (pequeña, visible, sin rotar)
      { y: 0, scale: 0.4, opacity: 1, rotation: 0 },
      // Estado TO: así termina (arriba, grande, girada y transparente)
      {
        y: -160,                              // sube 160px hacia arriba
        scale: 1.5,                           // crece 1.5x su tamaño original
        opacity: 0,                           // se desvanece hasta invisible
        rotation: (Math.random() - 0.5) * 45, // gira entre -22° y +22° de forma aleatoria
        duration: 1.2,                        // la animación dura 1.2 segundos
        ease: "power2.out",                   // empieza rápido y desacelera al final
        onComplete: () => bubble.remove(),    // elimina el div del DOM al terminar
      }
    );
  });
});

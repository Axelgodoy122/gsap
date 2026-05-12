import gsap from "gsap";

// Referencias al DOM
const cards = document.querySelectorAll(".card");
const detailPage = document.querySelector("#detailPage");
const closeBtn = document.querySelector("#closeBtn");
const detailImage = document.querySelector("#detailImage");
const detailTitle = document.querySelector("#detailTitle");
const detailContent = document.querySelector("#detailContent");

// Datos de cada tarjeta indexados por data-id
const data = {
  1: {
    title: "Swiss Alps",
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2940&auto=format&fit=crop",
  },
  2: {
    title: "Mount Fuji",
    src: "https://images.unsplash.com/photo-1491466424936-e304919aada7?q=80&w=2969&auto=format&fit=crop",
  },
};

// Escucha el clic en cada tarjeta
cards.forEach((card) => {
  card.addEventListener("click", () => {
    const id = card.dataset.id;

    // Carga la imagen y el título correspondientes a la tarjeta clickeada
    detailImage.src = data[id].src;
    detailTitle.textContent = data[id].title;

    // Hace visible el overlay (necesario antes de animarlo)
    detailPage.style.display = "flex";

    // ─── TIMELINE DE APERTURA ─────────────────────────────────────────────
    // gsap.timeline() secuencia las animaciones una tras otra de forma automática.
    // Sin timeline habría que calcular delays manualmente para cada gsap.to().
    const openTl = gsap.timeline();

    // Paso 1 — el overlay completo entra desde abajo con fade
    openTl.fromTo(
      detailPage,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
    );

    // Paso 2 — la imagen aparece con un leve zoom out (efecto de expansión)
    // "-=0.2" hace que empiece 200ms antes de que termine el paso 1 (overlap)
    openTl.fromTo(
      detailImage,
      { scale: 1.12, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.55, ease: "power2.out" },
      "-=0.2"
    );

    // Paso 3 — el contenido de texto sube desde abajo
    // "-=0.25" lo solapa con el final de la animación de la imagen
    openTl.fromTo(
      detailContent,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
      "-=0.25"
    );
  });
});

// ─── TIMELINE DE CIERRE ───────────────────────────────────────────────────
closeBtn.addEventListener("click", () => {
  // Nueva timeline para la secuencia de salida
  const closeTl = gsap.timeline({
    // onComplete se ejecuta cuando toda la timeline termina
    onComplete: () => {
      detailPage.style.display = "none";
    },
  });

  // Paso 1 — el contenido desaparece primero (orden inverso a la entrada)
  closeTl.to(detailContent, {
    y: 30,
    opacity: 0,
    duration: 0.3,
    ease: "power2.in",
  });

  // Paso 2 — el overlay completo se va hacia arriba con fade
  // "-=0.1" solapa ligeramente con el paso anterior para que no se sienta lento
  closeTl.to(
    detailPage,
    { opacity: 0, y: -30, duration: 0.35, ease: "power2.in" },
    "-=0.1"
  );
});

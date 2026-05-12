import gsap from 'gsap';

gsap.to('.box', {
    opacity: 1,
    rotation: 360,
    scale: 1.5,
    duration: 5,
    delay: 1,
    repeat: -1,
    ease: 'power1.out',
    background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
})
gsap.to('.card', {
  x: 100,
  duration: 1,
  opacity: 1,
  scale: 1,
  ease: 'back.out',
  delay: 1,
  yoyo: true,
//   repeat: -1,
  onComplete: () => {
    // alert('Animation completed');
    // console.log('Animation completed');
    gsap.to('.card', {
        x: 0,
        duration: 1,
        opacity: 0,
        scale: 1,
        ease: 'back.out',
        delay: 1,
        yoyo: true,
    })
  },
});


import gsap from "gsap";

const tabs = document.querySelectorAll('.tab');
const indicator = document.querySelector('.indicator');
const tabRow = document.querySelector('.tab-row');

const updateIndicator = (target) => {
    const tabBounds = target.getBoundingClientRect();
    const RowBounds = tabRow.getBoundingClientRect();

    const width = tabBounds.width;
    const offset = tabBounds.left - RowBounds.left;
    
    gsap.to(indicator, {
        x: offset,
        width: width,
        duration: 0.3,
        ease: "power2.out"
    })
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        updateIndicator(tab);
    })
});

updateIndicator(document.querySelector('.tab.active'));
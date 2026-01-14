function toggleInfo(id) {
    const el = document.getElementById(id);
    el.classList.toggle('open');
}

// Lógica de Carrusel Responsivo
let currentPos = 0;
const track = document.getElementById('carouselTrack');
const items = document.querySelectorAll('.carousel-item');

function moveCarousel(direction) {
    const isMobile = window.innerWidth < 768;
    const itemsToShow = isMobile ? 1 : 3;
    const totalItems = items.length;
    const maxPos = totalItems - itemsToShow;

    currentPos += direction;

    if (currentPos < 0) currentPos = maxPos;
    if (currentPos > maxPos) currentPos = 0;

    const gap = 20;
    const itemWidth = items[0].offsetWidth;
    const moveAmount = currentPos * (itemWidth + gap);
    
    track.style.transform = `translateX(-${moveAmount}px)`;
}

// Auto-reinicio al cambiar tamaño de ventana
window.addEventListener('resize', () => {
    currentPos = 0;
    track.style.transform = 'translateX(0)';
});
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. EFECTO FADE-OUT PARA EL HERO
    const heroContent = document.querySelector('.hero-content');
    
    window.addEventListener('scroll', () => {
        let scrollValue = window.scrollY;
        // Cambia la opacidad basándose en el scroll (150 es la sensibilidad)
        heroContent.style.opacity = 1 - scrollValue / 500;
        heroContent.style.transform = `translateY(${scrollValue * 0.4}px)`;
    });

    // 2. LÓGICA DEL SLIDER DE PROYECTOS
    const track = document.querySelector('.projects-track');
    const cards = document.querySelectorAll('.project-card');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    let counter = 0;

    function moveSlider() {
        const size = cards[0].clientWidth + 20; // Ancho de la tarjeta + gap
        track.style.transform = 'translateX(' + (-size * counter) + 'px)';
    }

    nextBtn.addEventListener('click', () => {
        if (counter >= cards.length - 3) { // Detenerse si llegamos al final (si se ven 3)
            counter = 0; // Opcional: vuelve al inicio
        } else {
            counter++;
        }
        moveSlider();
    });

    prevBtn.addEventListener('click', () => {
        if (counter <= 0) {
            counter = cards.length - 3; // Opcional: va al final
        } else {
            counter--;
        }
        moveSlider();
    });

});
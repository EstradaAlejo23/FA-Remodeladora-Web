document.addEventListener('DOMContentLoaded', () => {

    // ── MENÚ HAMBURGUESA ──────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    // Cierra el menú al hacer clic en un enlace
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    // ── FADE-IN AL HACER SCROLL ───────────────────────────
    const fadeEls = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Retraso escalonado para las tarjetas de servicio
                const delay = entry.target.closest('.services-grid')
                    ? Array.from(fadeEls).indexOf(entry.target) * 80
                    : 0;
                setTimeout(() => entry.target.classList.add('visible'), delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    fadeEls.forEach(el => observer.observe(el));

    // ── EFECTO PARALLAX HERO ─────────────────────────────
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            heroContent.style.opacity   = Math.max(0, 1 - y / 500);
            heroContent.style.transform = `translateY(${y * 0.3}px)`;
        }, { passive: true });
    }

    // ── SLIDER DE PROYECTOS ───────────────────────────────
    const track    = document.querySelector('.projects-track');
    const cards    = document.querySelectorAll('.project-card');
    const nextBtn  = document.querySelector('.next-btn');
    const prevBtn  = document.querySelector('.prev-btn');
    const dotsWrap = document.getElementById('slider-dots');

    if (!track || cards.length === 0) return;

    let counter      = 0;
    let visibleCount = getVisibleCount();
    let maxIndex     = cards.length - visibleCount;
    let isDragging   = false;
    let startX       = 0;
    let autoInterval;

    // Crea los puntos de navegación
    function buildDots() {
        dotsWrap.innerHTML = '';
        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement('button');
            dot.classList.add('dot');
            dot.setAttribute('aria-label', `Ir al proyecto ${i + 1}`);
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goTo(i));
            dotsWrap.appendChild(dot);
        }
    }

    function updateDots() {
        dotsWrap.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === counter);
        });
    }

    function getVisibleCount() {
        return window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    }

    function getCardWidth() {
        return cards[0].offsetWidth + 22; // ancho + gap
    }

    function goTo(index) {
        counter = Math.max(0, Math.min(index, maxIndex));
        track.style.transform = `translateX(-${getCardWidth() * counter}px)`;
        updateDots();
    }

    nextBtn.addEventListener('click', () => goTo(counter >= maxIndex ? 0 : counter + 1));
    prevBtn.addEventListener('click', () => goTo(counter <= 0 ? maxIndex : counter - 1));

    // Auto-avance cada 4 segundos
    function startAuto() {
        autoInterval = setInterval(() => goTo(counter >= maxIndex ? 0 : counter + 1), 4000);
    }
    function stopAuto() { clearInterval(autoInterval); }

    startAuto();
    track.closest('.slider-wrapper').addEventListener('mouseenter', stopAuto);
    track.closest('.slider-wrapper').addEventListener('mouseleave', startAuto);

    // Swipe táctil
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) diff > 0 ? goTo(counter + 1) : goTo(counter - 1);
    });

    // Reajuste al cambiar tamaño de pantalla
    window.addEventListener('resize', () => {
        visibleCount = getVisibleCount();
        maxIndex = Math.max(0, cards.length - visibleCount);
        buildDots();
        goTo(Math.min(counter, maxIndex));
    });

    buildDots();

    // ── FORMULARIO DE CONTACTO ────────────────────────────
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();

            const nombre   = form.querySelector('#nombre').value.trim();
            const telefono = form.querySelector('#telefono').value.trim();
            const servicio = form.querySelector('#servicio').value;
            const mensaje  = form.querySelector('#mensaje').value.trim();

            if (!nombre) { alert('Por favor ingresa tu nombre.'); return; }

            // Arma el mensaje para WhatsApp
            // CAMBIA EL NÚMERO: 573000000000 → 57 + tu número sin espacios
            const numero = '573000000000';
            const texto  = encodeURIComponent(
                `¡Hola! Soy *${nombre}* y quiero una cotización.\n\n` +
                `📋 *Servicio:* ${servicio || 'No especificado'}\n` +
                `📱 *Teléfono:* ${telefono || 'No indicado'}\n` +
                `💬 *Mensaje:* ${mensaje || 'Sin mensaje adicional'}`
            );

            window.open(`https://wa.me/${numero}?text=${texto}`, '_blank');
            form.reset();
        });
    }

});

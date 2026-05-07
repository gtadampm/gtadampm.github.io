// Sticky header shrink on scroll
const header = document.getElementById('siteHeader');
const onScroll = () => {
    if (window.scrollY > 40) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile nav when a link is clicked
mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (mainNav.classList.contains('open')) {
            mainNav.classList.remove('open');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
});

// Services carousel
(function initCarousel() {
    const carousel = document.getElementById('servicesCarousel');
    if (!carousel) return;

    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dotsContainer = carousel.querySelector('.carousel-dots');
    const total = slides.length;
    let index = 0;

    function slidesPerView() {
        const w = window.innerWidth;
        if (w <= 700) return 1;
        if (w <= 900) return 2;
        return 3;
    }

    function maxIndex() {
        return Math.max(0, total - slidesPerView());
    }

    function buildDots() {
        dotsContainer.innerHTML = '';
        const count = maxIndex() + 1;
        for (let i = 0; i < count; i++) {
            const btn = document.createElement('button');
            btn.className = 'carousel-dot' + (i === index ? ' active' : '');
            btn.setAttribute('aria-label', 'Go to slide ' + (i + 1));
            btn.addEventListener('click', () => goTo(i));
            dotsContainer.appendChild(btn);
        }
    }

    function update() {
        const slidePct = 100 / slidesPerView();
        track.style.transform = `translateX(-${index * slidePct}%)`;
        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index >= maxIndex();
    }

    function goTo(i) {
        index = Math.max(0, Math.min(i, maxIndex()));
        update();
    }

    prevBtn.addEventListener('click', () => goTo(index - 1));
    nextBtn.addEventListener('click', () => goTo(index + 1));

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (index > maxIndex()) index = maxIndex();
            buildDots();
            update();
        }, 120);
    });

    buildDots();
    update();
})();

// Contact form -> mailto
(function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.elements['name'].value.trim();
        const email = form.elements['email'].value.trim();
        const subject = form.elements['subject'].value.trim();
        const message = form.elements['message'].value.trim();

        if (!name || !email || !subject || !message) {
            alert('Please fill out all fields before sending.');
            return;
        }

        const body = `From: ${name} <${email}>\n\n${message}`;
        const mailto = 'mailto:robert.adam@adamtec-ltd.com'
            + '?subject=' + encodeURIComponent(subject)
            + '&body=' + encodeURIComponent(body);
        window.location.href = mailto;
    });
})();

/* ============================================
   STAR BACKGROUND
   ============================================ */
function createStars() {
    const canvas = document.getElementById('stars');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    const stars = [];
    const numStars = 300;

    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.5,
            opacity: Math.random(),
            speed: Math.random() * 0.02 + 0.005
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        stars.forEach(star => {
            star.opacity += star.speed;
            if (star.opacity > 1 || star.opacity < 0) {
                star.speed = -star.speed;
            }

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

createStars();

/* ============================================
   METEOR SHOWER
   ============================================ */
function createMeteors() {
    const container = document.getElementById('meteors');
    const numMeteors = 5;

    for (let i = 0; i < numMeteors; i++) {
        const meteor = document.createElement('div');
        meteor.className = 'meteor';
        meteor.style.left = `${Math.random() * 100}%`;
        meteor.style.animationDuration = `${Math.random() * 2 + 1}s`;
        meteor.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(meteor);
    }
}

createMeteors();

/* ============================================
   TYPEWRITER EFFECT
   ============================================ */
function typeWriter() {
    const phrases = [
        'Full Stack Developer',
        'Code Enthusiast',
        'Problem Solver',
        'Space Explorer',
        'Digital Creator'
    ];

    const element = document.getElementById('typewriter');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            element.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            element.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

typeWriter();

/* ============================================
   INTERACTIVE PLANET
   ============================================ */
function initPlanet() {
    const container = document.getElementById('planetContainer');
    const planet = document.getElementById('planet');
    const dragHint = document.getElementById('dragHint');

    let isDragging = false;
    let startX, startY;
    let rotationX = 20;
    let rotationY = 0;
    let currentRotationX = 20;
    let currentRotationY = 0;
    let velocityX = 0;
    let velocityY = 0;

    container.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        container.style.cursor = 'grabbing';
        dragHint.style.opacity = '0';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;

        velocityX = deltaY * 0.3;
        velocityY = deltaX * 0.3;

        rotationY = currentRotationY + deltaX * 0.5;
        rotationX = currentRotationX + deltaY * 0.3;

        rotationX = Math.max(-60, Math.min(60, rotationX));

        planet.style.transform = `
            translate(-50%, -50%)
            rotateX(${rotationX}deg)
            rotateY(${rotationY}deg)
        `;
    });

    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        container.style.cursor = 'grab';

        currentRotationX = rotationX;
        currentRotationY = rotationY;

        setTimeout(() => {
            applyMomentum();
        }, 50);
    });

    function applyMomentum() {
        const friction = 0.95;

        function animate() {
            if (Math.abs(velocityX) < 0.1 && Math.abs(velocityY) < 0.1) {
                return;
            }

            velocityX *= friction;
            velocityY *= friction;

            rotationX += velocityX * 0.3;
            rotationY += velocityY * 0.3;

            rotationX = Math.max(-60, Math.min(60, rotationX));

            planet.style.transform = `
                translate(-50%, -50%)
                rotateX(${rotationX}deg)
                rotateY(${rotationY}deg)
            `;

            currentRotationX = rotationX;
            currentRotationY = rotationY;

            requestAnimationFrame(animate);
        }

        animate();
    }

    // Touch events
    container.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        dragHint.style.opacity = '0';
    });

    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;

        const deltaX = e.touches[0].clientX - startX;
        const deltaY = e.touches[0].clientY - startY;

        rotationY = currentRotationY + deltaX * 0.5;
        rotationX = currentRotationX + deltaY * 0.3;

        rotationX = Math.max(-60, Math.min(60, rotationX));

        planet.style.transform = `
            translate(-50%, -50%)
            rotateX(${rotationX}deg)
            rotateY(${rotationY}deg)
        `;
    });

    document.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        currentRotationX = rotationX;
        currentRotationY = rotationY;
    });
}

initPlanet();

/* ============================================
   NAVIGATION
   ============================================ */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active link
        const sections = document.querySelectorAll('section');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Smooth scroll
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

initNavigation();

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate stats counters
                if (entry.target.classList.contains('about-stats')) {
                    animateCounters();
                }
            }
        });
    }, observerOptions);

    const elements = document.querySelectorAll('.about-card, .project-card, .contact-link, .about-stats');
    elements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        function updateCounter() {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        updateCounter();
    });
}

initScrollAnimations();

/* ============================================
   TILT EFFECT ON CARDS
   ============================================ */
function initTiltEffect() {
    const cards = document.querySelectorAll('[data-tilt]');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

initTiltEffect();

/* ============================================
   PARALLAX ON SCROLL
   ============================================ */
function initParallax() {
    const floatingPlanets = document.querySelectorAll('.floating-planet');
    const floatingStars = document.querySelectorAll('.floating-star');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        floatingPlanets.forEach((planet, i) => {
            const speed = (i + 1) * 0.05;
            planet.style.transform = `translateY(${scrollY * speed}px)`;
        });

        floatingStars.forEach((star, i) => {
            const speed = (i + 1) * 0.03;
            star.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });
}

initParallax();

/* ============================================
   PRELOADER (optional, can be removed)
   ============================================ */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});


document.addEventListener('DOMContentLoaded', () => {
    /* =========================================================================
       1. Fondo con efecto de partículas de lienzo con IA (solo para Hero)
       ========================================================================= */
    const canvas = document.getElementById('ai-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let w, h;

        const initCanvas = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = canvas.parentElement.offsetHeight;
        };

        // Cambiar el tamaño al cambiar la ventana
        window.addEventListener('resize', initCanvas);
        initCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.vx = (Math.random() - 0.5) * 1.5;
                this.vy = (Math.random() - 0.5) * 1.5;
                this.radius = Math.random() * 2 + 1;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > w) this.vx *= -1;
                if (this.y < 0 || this.y > h) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(96, 165, 250, 0.6)'; // Light blue
                ctx.fill();
            }
        }

        // Crear partículas
        const particleCount = Math.min(Math.floor(w / 15), 100);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const animateCanvas = () => {
            ctx.clearRect(0, 0, w, h);

            // dibujar conexiones
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(139, 92, 246, ${1 - dist / 150})`; // De púrpura a transparente
                        ctx.lineWidth = 1;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateCanvas);
        };
        animateCanvas();
    }

    /* =========================================================================
       2. Lógica de la barra de navegación y el desplazamiento
       ========================================================================= */
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        });
        // Comprobar la carga
        if (window.scrollY > 50) header.classList.add('scrolled');
    }

    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.replace('ph-list', 'ph-x');
            } else {
                icon.classList.replace('ph-x', 'ph-list');
            }
        });
    }

    /* =========================================================================
       3. Observadora de intersección (animaciones de fundido)
       ========================================================================= */
    const animElements = document.querySelectorAll('.fade-in, .fade-up');
    const animObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    animElements.forEach(el => animObserver.observe(el));

    /* =========================================================================
       4. Forms Logic (Admisiones y Verificar)
       ========================================================================= */
    const admissionForm = document.getElementById('admission-form');
    if (admissionForm) {
        admissionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                nombre: document.getElementById('fullname').value,
                cedula: document.getElementById('cedula').value,
                email: document.getElementById('email').value,
                telefono: document.getElementById('telefono').value,
                programa: document.getElementById('programa').value
            };

            // guardan en LocalStorage
            let solicitudes = JSON.parse(localStorage.getItem('admisiones_lista') || '[]');
            solicitudes.push(data);
            localStorage.setItem('admisiones_lista', JSON.stringify(solicitudes));

            const msg = document.getElementById('form-msg');
            msg.className = 'msg-box msg-success';
            msg.innerHTML = '<i class="ph ph-check-circle"></i> Solicitud enviada correctamente. Te contactaremos pronto.';
            admissionForm.reset();
        });
    }

    const verifyForm = document.getElementById('verify-form');
    if (verifyForm) {
        verifyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const documentId = document.getElementById('v-cedula').value;
            const res = document.getElementById('verify-result');
            res.classList.remove('hidden');

            // Simular verificación (quemar la lógica de datos según lo solicitado)
            if (documentId === "12345678" || documentId.startsWith("10")) {
                res.className = 'verify-alert msg-success mt-4';
                res.innerHTML = '<i class="ph-fill ph-seal-check"></i> <div><strong>Registro Válido</strong><br>Diploma técnico certificado por CECO.</div>';
            } else {
                res.className = 'verify-alert msg-error mt-4';
                res.innerHTML = '<i class="ph ph-warning-circle"></i> <div><strong>No encontrado</strong><br>No existen registros con este documento.</div>';
            }
        });
    }

    /* =========================================================================
       5. Testimonios de carrusel
       ========================================================================= */
    const track = document.getElementById('testimonial-track');
    if (track) {
        const slides = Array.from(track.children);
        const nextBtn = document.querySelector('.next-btn');
        const prevBtn = document.querySelector('.prev-btn');
        let currentSlideIndex = 0;

        const updateSlidePosition = () => {
            track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        };

        if (nextBtn) nextBtn.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex < slides.length - 1) ? currentSlideIndex + 1 : 0;
            updateSlidePosition();
        });

        if (prevBtn) prevBtn.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex > 0) ? currentSlideIndex - 1 : slides.length - 1;
            updateSlidePosition();
        });
    }
});

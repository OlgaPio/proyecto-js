// Variables globales
        let isMenuOpen = false;
        let skillsAnimated = false;

        // DOM Elements
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        const contactForm = document.getElementById('contactForm');
        const submitBtn = document.getElementById('submitBtn');
        const successMessage = document.getElementById('successMessage');

        // Menú hamburguesa
        hamburger.addEventListener('click', toggleMenu);

        function toggleMenu() {
            isMenuOpen = !isMenuOpen;
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        }

        // Cerrar menú al hacer click en un enlace
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (isMenuOpen) {
                    toggleMenu();
                }
            });
        });

        // Scroll suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Animación de scroll
        function animateOnScroll() {
            const elements = document.querySelectorAll('.fade-in');
            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('visible');
                }
            });

            // Animar habilidades cuando sean visibles
            const skillsSection = document.getElementById('habilidades');
            const skillsTop = skillsSection.getBoundingClientRect().top;
            
            if (skillsTop < window.innerHeight - 150 && !skillsAnimated) {
                animateSkills();
                skillsAnimated = true;
            }
        }

        // Animación de barras de habilidades
        function animateSkills() {
            const skillBars = document.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, 500);
            });
        }

        // Validación del formulario
        function validateField(field) {
            const value = field.value.trim();
            const formGroup = field.closest('.form-group');
            
            let isValid = true;
            
            if (field.hasAttribute('required') && !value) {
                isValid = false;
            }
            
            if (field.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                }
            }
            
            if (isValid) {
                formGroup.classList.remove('error');
            } else {
                formGroup.classList.add('error');
            }
            
            return isValid;
        }

        // Validación en tiempo real
        document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.closest('.form-group').classList.contains('error')) {
                    validateField(field);
                }
            });
        });

        // Envío del formulario
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const fields = this.querySelectorAll('input, textarea');
            let isFormValid = true;
            
            // Validar todos los campos
            fields.forEach(field => {
                if (!validateField(field)) {
                    isFormValid = false;
                }
            });
            
            if (isFormValid) {
                // Simular envío del formulario
                submitBtn.textContent = 'Enviando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    successMessage.style.display = 'block';
                    contactForm.reset();
                    submitBtn.textContent = 'Enviar Mensaje';
                    submitBtn.disabled = false;
                    
                    setTimeout(() => {
                        successMessage.style.display = 'none';
                    }, 5000);
                }, 1500);
            }
        });

        // Funciones para modal de proyectos
        function openProjectModal(projectId) {
            const modal = document.getElementById('projectModal');
            const modalTitle = document.getElementById('modalTitle');
            const modalDescription = document.getElementById('modalDescription');
            
            const projectData = {
                proyecto1: {
                    title: 'Sitio Web Corporativo',
                    description: 'Proyecto desarrollado para una empresa local que necesitaba renovar su presencia digital. Implementé un diseño moderno y responsivo utilizando HTML5 semántico, CSS3 con Flexbox y Grid, y JavaScript vanilla para las interacciones. El sitio incluye animaciones CSS, formularios de contacto funcionales, y optimización SEO.'
                },
                proyecto2: {
                    title: 'Aplicación Web Interactiva',
                    description: 'Una aplicación web completa para gestión de tareas desarrollada con JavaScript puro. Incluye funcionalidades como crear, editar y eliminar tareas, filtros dinámicos, almacenamiento local del navegador, y una interfaz intuitiva. El proyecto demuestra el manejo avanzado del DOM y eventos.'
                },
                proyecto3: {
                    title: 'Landing Page Creativa',
                    description: 'Una página de aterrizaje visualmente impactante con efectos de parallax y animaciones CSS avanzadas. Implementé transiciones suaves, animaciones on-scroll, y un diseño completamente responsivo. La página está optimizada para conversión y experiencia de usuario.'
                }
            };
            
            const project = projectData[projectId];
            modalTitle.textContent = project.title;
            modalDescription.textContent = project.description;
            
            modal.style.display = 'flex';
            modal.style.animation = 'fadeIn 0.3s ease-out';
        }

        function closeProjectModal() {
            const modal = document.getElementById('projectModal');
            modal.style.display = 'none';
        }

        // Cerrar modal al hacer click fuera
        document.getElementById('projectModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeProjectModal();
            }
        });

        // Efecto de typing en el hero
        function typeWriter() {
            const text = 'Desarrolladora Web apasionada por crear experiencias digitales increíbles';
            const heroP = document.querySelector('.hero p');
            let i = 0;
            
            heroP.textContent = '';
            
            function type() {
                if (i < text.length) {
                    heroP.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, 50);
                }
            }
            
            setTimeout(type, 1000);
        }

        // Contador animado para habilidades
        function animateCounters() {
            const percentages = document.querySelectorAll('.skill-percentage');
            
            percentages.forEach(percentage => {
                const target = parseInt(percentage.getAttribute('data-percentage'));
                let current = 0;
                const increment = target / 100;
                
                const counter = setInterval(() => {
                    if (current >= target) {
                        percentage.textContent = target + '%';
                        clearInterval(counter);
                    } else {
                        current += increment;
                        percentage.textContent = Math.ceil(current) + '%';
                    }
                }, 20);
            });
        }

        // Partículas flotantes en el hero
        function createParticles() {
            const hero = document.querySelector('.hero');
            const particleCount = 50;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
                    animation-delay: ${Math.random() * 2}s;
                `;
                hero.appendChild(particle);
            }
        }

        // Navegación activa
        function updateActiveNav() {
            const sections = document.querySelectorAll('section[id]');
            const navItems = document.querySelectorAll('.nav-links a');
            
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.getBoundingClientRect().top;
                const sectionHeight = section.clientHeight;
                if (sectionTop <= 100 && sectionTop + sectionHeight > 100) {
                    current = section.getAttribute('id');
                }
            });
            
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${current}`) {
                    item.classList.add('active');
                }
            });
        }

        // Efecto parallax simple
        function parallaxEffect() {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero::before');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }

        // Event Listeners
        window.addEventListener('scroll', () => {
            animateOnScroll();
            updateActiveNav();
            parallaxEffect();
        });

        window.addEventListener('load', () => {
            animateOnScroll();
            typeWriter();
            createParticles();
        });

        // Prevenir envío real del formulario en demo
        document.addEventListener('DOMContentLoaded', function() {
            // Mensaje informativo para demo
            console.log('Portfolio Demo - Formulario configurado para simulación');
            
            // Smooth reveal de elementos
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });

        // Optimización de rendimiento
        let ticking = false;
        
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(() => {
                    animateOnScroll();
                    updateActiveNav();
                    ticking = false;
                });
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestTick);

        // Accesibilidad mejorada
        document.addEventListener('keydown', function(e) {
            // Cerrar modal con Escape
            if (e.key === 'Escape') {
                closeProjectModal();
            }
            
            // Navegación con teclado para el menú
            if (e.key === 'Enter' && e.target.classList.contains('hamburger')) {
                toggleMenu();
            }
        });

        // Detección de dispositivos táctiles
        if ('ontouchstart' in window) {
            document.body.classList.add('touch-device');
        }
 
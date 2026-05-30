/* =============================================
   FANTA ESPAÑA – JAVASCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

    /* =============================================
       1. HEADER: SOMBRA AL HACER SCROLL
       ============================================= */
    const header = document.getElementById('header');

    function handleHeaderScroll() {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll();


    /* =============================================
       2. MENÚ HAMBURGUESA (MÓVIL)
       ============================================= */
    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav   = document.getElementById('mainNav');

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener('click', function () {
            burgerBtn.classList.toggle('active');
            mainNav.classList.toggle('open');
            const isOpen = mainNav.classList.contains('open');
            burgerBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', function (e) {
            if (!header.contains(e.target)) {
                burgerBtn.classList.remove('active');
                mainNav.classList.remove('open');
            }
        });

        // Cerrar menú al redimensionar a escritorio
        window.addEventListener('resize', function () {
            if (window.innerWidth > 768) {
                burgerBtn.classList.remove('active');
                mainNav.classList.remove('open');
                // Cerrar también los dropdowns abiertos
                document.querySelectorAll('.nav__item--dropdown.open').forEach(function (item) {
                    item.classList.remove('open');
                    const btn = item.querySelector('.nav__link--dropdown');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                });
            }
        });
    }


    /* =============================================
       3. MENÚS DESPLEGABLES (DESCUBRE / IMPACTO)
       ============================================= */
    const dropdownItems = document.querySelectorAll('.nav__item--dropdown');

    dropdownItems.forEach(function (item) {
        const btn = item.querySelector('.nav__link--dropdown');

        if (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();

                const isOpen = item.classList.contains('open');

                // Cerrar todos los demás dropdowns
                dropdownItems.forEach(function (other) {
                    if (other !== item) {
                        other.classList.remove('open');
                        const otherBtn = other.querySelector('.nav__link--dropdown');
                        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                    }
                });

                // Toggle del dropdown actual
                item.classList.toggle('open', !isOpen);
                btn.setAttribute('aria-expanded', String(!isOpen));
            });
        }

        // Cerrar al salir del dropdown con el ratón (solo escritorio)
        item.addEventListener('mouseleave', function () {
            if (window.innerWidth > 768) {
                item.classList.remove('open');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Cerrar dropdowns al hacer clic fuera
    document.addEventListener('click', function () {
        dropdownItems.forEach(function (item) {
            item.classList.remove('open');
            const btn = item.querySelector('.nav__link--dropdown');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    });


    /* =============================================
       4. ANIMACIONES REVEAL AL HACER SCROLL
       ============================================= */
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0) {

        // Usar IntersectionObserver si está disponible
        if ('IntersectionObserver' in window) {

            const revealObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            });

            revealElements.forEach(function (el) {
                revealObserver.observe(el);
            });

        } else {
            // Fallback para navegadores sin IntersectionObserver
            revealElements.forEach(function (el) {
                el.classList.add('visible');
            });
        }
    }


    /* =============================================
       5. ANIMACIÓN ESCALONADA EN GRIDS
       ============================================= */
    const gridSelectors = [
        '.flavors__grid .flavor-card',
        '.catalog__grid .can-card',
        '.impact__grid .impact__card',
        '.brand-values__grid .brand-values__card',
        '.brand-lines__grid .brand-lines__card'
    ];

    gridSelectors.forEach(function (selector) {
        const items = document.querySelectorAll(selector);
        items.forEach(function (item, index) {
            item.style.transitionDelay = (index * 0.08) + 's';
        });
    });


    /* =============================================
       6. SMOOTH SCROLL PARA ENLACES ANCLA
       ============================================= */
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetId = link.getAttribute('href');

            if (targetId === '#') return;

            const target = document.querySelector(targetId);

            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 70;
                const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetTop,
                    behavior: 'smooth'
                });

                // Cerrar menú móvil si está abierto
                if (burgerBtn && mainNav) {
                    burgerBtn.classList.remove('active');
                    mainNav.classList.remove('open');
                }
            }
        });
    });


    /* =============================================
       7. EFECTO PARALLAX SUAVE EN EL HERO
       ============================================= */
    const heroShapes = document.querySelectorAll('.shape, .deco-item');

    if (heroShapes.length > 0) {
        window.addEventListener('scroll', function () {
            const scrollY = window.scrollY;

            heroShapes.forEach(function (shape, index) {
                const speed  = 0.05 + (index % 3) * 0.03;
                const offset = scrollY * speed;
                shape.style.transform = 'translateY(' + offset + 'px)';
            });
        }, { passive: true });
    }


    /* =============================================
       8. EFECTO TILT SUAVE EN TARJETAS (ESCRITORIO)
       ============================================= */
    if (window.innerWidth > 768) {

        const tiltCards = document.querySelectorAll('.can-card, .flavor-card, .brand-values__card');

        tiltCards.forEach(function (card) {

            card.addEventListener('mousemove', function (e) {
                const rect   = card.getBoundingClientRect();
                const x      = e.clientX - rect.left;
                const y      = e.clientY - rect.top;
                const centerX = rect.width  / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -6;
                const rotateY = ((x - centerX) / centerX) *  6;

                card.style.transform =
                    'translateY(-10px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
            });

            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
            });
        });
    }


    /* =============================================
       9. FALLBACK DE IMÁGENES NO ENCONTRADAS
       ============================================= */
    const allImages = document.querySelectorAll('img');

    allImages.forEach(function (img) {
        img.addEventListener('error', function () {
            // Si la imagen no carga, mostrar un placeholder con el texto alternativo
            const altText  = img.getAttribute('alt') || 'Imagen no disponible';
            const wrapper  = img.parentElement;

            const placeholder = document.createElement('div');
            placeholder.style.cssText = [
                'display: flex',
                'align-items: center',
                'justify-content: center',
                'flex-direction: column',
                'width: 100%',
                'height: 100%',
                'min-height: 140px',
                'background: linear-gradient(135deg, #FFF0E0, #FFE0C0)',
                'border-radius: 12px',
                'padding: 1rem',
                'text-align: center',
                'gap: 0.5rem'
            ].join(';');

            const icon = document.createElement('span');
            icon.textContent = '🥤';
            icon.style.fontSize = '2.5rem';

            const label = document.createElement('span');
            label.textContent = altText;
            label.style.cssText = [
                'font-size: 0.8rem',
                'font-weight: 600',
                'color: #FF6B00',
                'line-height: 1.3'
            ].join(';');

            placeholder.appendChild(icon);
            placeholder.appendChild(label);

            if (wrapper) {
                wrapper.replaceChild(placeholder, img);
            }
        });
    });


    /* =============================================
       10. HIGHLIGHT DEL ENLACE ACTIVO EN EL NAV
       ============================================= */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks    = document.querySelectorAll('.nav__link:not(.nav__link--dropdown):not(.nav__link--cta)');

    navLinks.forEach(function (link) {
        const href = link.getAttribute('href');
        if (href && href === currentPage) {
            link.style.color = 'var(--color-primary)';
            link.style.fontWeight = '800';
        }
    });

    // Highlight especial para el CTA Latas
    const ctaLink = document.querySelector('.nav__link--cta');
    if (ctaLink) {
        const ctaHref = ctaLink.getAttribute('href');
        if (ctaHref && ctaHref === currentPage) {
            ctaLink.style.background = 'var(--color-accent)';
        }
    }

});

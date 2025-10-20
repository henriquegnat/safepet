document.addEventListener('DOMContentLoaded', () => {

    // --- Funcionalidade 1: Rolagem Suave (Links de Âncora) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId && targetId !== "#") {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // --- Funcionalidade 2: Alertas Simples (Login/Cadastro) ---
    const loginLink = document.getElementById('login-link');
    const cadastrarLink = document.getElementById('cadastrar-link');

    if (loginLink) {
        loginLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('A página de Login ainda está em construção!');
        });
    }

    if (cadastrarLink) {
        cadastrarLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('A página de Cadastro ainda está em construção!');
        });
    }


    // --- Funcionalidade 3: Animação de Fade-in ao Rolar ---
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1 
    };
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    };
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // --- Funcionalidade 4: Menu Hamburger ---
    const nav = document.querySelector('nav');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-links a'); 

    if (hamburgerBtn && navLinksContainer && nav && closeMenuBtn) {
        
        const toggleMenu = () => {
            nav.classList.toggle('active'); 
            const isActive = nav.classList.contains('active');
            hamburgerBtn.setAttribute('aria-expanded', isActive);

            if (isActive) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        };

        hamburgerBtn.addEventListener('click', toggleMenu);
        closeMenuBtn.addEventListener('click', toggleMenu);

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }
});
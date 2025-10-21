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

    // --- Funcionalidade 3: Animação de Fade-in ao Rolar (AJUSTADA) ---
    // Agora ela também cuida da animação escalonada (staggered)
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1 
    };
    
    // Um array para guardar os cards de benefícios e aplicar o delay
    const benefitCards = []; 

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Verifica se é um card de benefício
                if (entry.target.classList.contains('cardRastreamento') ||
                    entry.target.classList.contains('cardMonitoramento') ||
                    entry.target.classList.contains('cardAlerta')) {
                    
                    // Adiciona o card a um array temporário se ainda não estiver lá
                    if (!benefitCards.includes(entry.target)) {
                        benefitCards.push(entry.target);
                    }
                    
                    // Aplica o delay baseado na ordem em que aparecem no array
                    const delay = benefitCards.indexOf(entry.target) * 0.2; // 0s, 0.2s, 0.4s
                    entry.target.style.transitionDelay = `${delay}s`;
                }
                
                // Adiciona a classe 'visible' para disparar a animação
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
document.addEventListener('DOMContentLoaded', () => {

    // --- Funcionalidade 1: Rolagem Suave (Links de Âncora) ---
    // Esta funcionalidade foi movida para o CSS com 'scroll-behavior: smooth;'
    // Mas manteremos o JS para links que não são âncoras, se necessário,
    // ou para compatibilidade. O código de rolagem JS é mais robusto:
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


    // --- Funcionalidade 3: Animação de Fade-in ao Rolar (NOVO) ---
    
    // Seleciona todos os elementos que devem aparecer
    const fadeElements = document.querySelectorAll('.fade-in');

    // Configurações do IntersectionObserver
    const observerOptions = {
        root: null, // Observa em relação à viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% do elemento precisa estar visível
    };

    // O "callback" que será executado quando um elemento entrar na tela
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            // Se o elemento está visível
            if (entry.isIntersecting) {
                // Adiciona a classe 'visible' para ativar a animação CSS
                entry.target.classList.add('visible');
                
                // Para de observar o elemento para a animação não repetir
                observer.unobserve(entry.target);
            }
        });
    };

    // Cria o observador
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Manda o observador "assistir" cada elemento
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // --- ADICIONADO: Funcionalidade 4: Menu Hamburger ---
    
    const nav = document.querySelector('nav');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-links a'); // Pega todos os links

    if (hamburgerBtn && navLinksContainer && nav && closeMenuBtn) {
        
        // Função para abrir/fechar o menu
        const toggleMenu = () => {
            nav.classList.toggle('active'); // Adiciona/remove .active da <nav>
            
            // Atualiza ARIA para acessibilidade
            const isActive = nav.classList.contains('active');
            hamburgerBtn.setAttribute('aria-expanded', isActive);

            // Trava o scroll do body quando o menu está aberto
            if (isActive) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        };

        // Evento para abrir o menu
        hamburgerBtn.addEventListener('click', toggleMenu);

        // Evento para fechar o menu pelo botão 'X'
        closeMenuBtn.addEventListener('click', toggleMenu);

        // Evento para fechar o menu ao clicar em um link (útil para SPAs)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }
    // --- FIM DA FUNCIONALIDADE 4 ---

});
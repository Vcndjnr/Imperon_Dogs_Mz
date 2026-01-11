/* ============================================
   FUNCIONALIDADES JAVASCRIPT
   ============================================ */

// Número de WhatsApp do criador (substitua com o número real)
const WHATSAPP_NUMBER = '351XXXXXXXXX'; // Formato: país + número sem espaços ou símbolos

// Mensagem pré-preenchida para o WhatsApp
const WHATSAPP_MESSAGE = 'Olá! Gostaria de saber mais sobre o Pequeno Gigante. Pode ajudar-me?';

/* ============================================
   ABRIR WHATSAPP
   ============================================ */
function openWhatsApp() {
    const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

/* ============================================
   SCROLL SUAVE PARA WHATSAPP
   ============================================ */
function scrollToWhatsApp() {
    const ctaSection = document.getElementById('contato');
    if (ctaSection) {
        ctaSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ============================================
   ANIMAÇÕES AO SCROLL
   ============================================ */
document.addEventListener('DOMContentLoaded', function() {
    // Observador para animar elementos ao entrar em viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar todos os cards e seções
    const animatedElements = document.querySelectorAll(
        '.temperament-card, .ideal-card, .parent-card, .responsibility-item, .parent-gallery-item, .section-header'
    );
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.animationDelay = `${index * 0.1}s`;
        observer.observe(element);
    });

    // Adicionar efeito de hover aos links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remover classe ativa de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            // Adicionar classe ativa ao link clicado
            this.classList.add('active');
        });
    });

    // Highlight do link ativo baseado no scroll
    window.addEventListener('scroll', highlightActiveLink);
});

/* ============================================
   HIGHLIGHT DO LINK ATIVO
   ============================================ */
function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   EFEITO DE PARALLAX (OPCIONAL)
   ============================================ */
window.addEventListener('scroll', function() {
    const scrollPosition = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

/* ============================================
   VALIDAÇÃO E MELHORIAS DE UX
   ============================================ */

// Adicionar feedback visual ao clicar no botão WhatsApp
const whatsappBtn = document.getElementById('whatsappBtn');
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function() {
        // Adicionar feedback visual
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
    });
}



/* ============================================
   LAZY LOADING DE IMAGENS (FUTURO)
   ============================================ */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

/* ============================================
   ANALYTICS E TRACKING (OPCIONAL)
   ============================================ */

// Rastrear cliques no botão WhatsApp
function trackWhatsAppClick() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'event_category': 'engagement',
            'event_label': 'Pequeno Gigante WhatsApp Button'
        });
    }
}

// Rastrear scroll para seções específicas
function trackSectionView(sectionName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'section_view', {
            'event_category': 'engagement',
            'event_label': sectionName
        });
    }
}

/* ============================================
   MODO RESPONSIVO - MENU MOBILE (FUTURO)
   ============================================ */

// Função para toggle do menu mobile (se necessário adicionar no futuro)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

/* ============================================
   SMOOTH SCROLL ENHANCEMENT
   ============================================ */

// Melhorar o scroll suave para navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ============================================
   INICIALIZAÇÃO
   ============================================ */

// Log de inicialização (remover em produção)
console.log('Página Pequeno Gigante - Imperon Dogs carregada com sucesso!');
console.log('WhatsApp: ' + WHATSAPP_NUMBER);
console.log('Design atualizado com paleta de cores quentes e melhor legibilidade!');

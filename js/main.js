// Vanilla JS - Fonctionnalités du site
document.addEventListener('DOMContentLoaded', function() {
    
    // ============ Bouton retour en haut ============
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        // Afficher/masquer le bouton selon le scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 100) {
                backToTopButton.style.display = 'block';
                // Animation d'apparition
                backToTopButton.style.opacity = '1';
            } else {
                backToTopButton.style.opacity = '0';
                setTimeout(() => {
                    if (window.pageYOffset <= 100) {
                        backToTopButton.style.display = 'none';
                    }
                }, 300);
            }
        });
        
        // Action du clic - smooth scroll
        backToTopButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============ Marquer la page active dans la navigation ============
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        // Retirer la classe active de tous les liens
        link.classList.remove('active');
        
        // Ajouter la classe active au lien correspondant
        if (linkHref === currentPage) {
            link.classList.add('active');
        }
    });
    
    // ============ Smooth scroll pour les ancres ============
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#' && targetId !== '') {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ============ Animation des barres de progression ============
    const progressBars = document.querySelectorAll('.progress-bar');
    
    if (progressBars.length > 0) {
        const animateProgressBars = () => {
            progressBars.forEach(bar => {
                const rect = bar.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                
                if (rect.top < windowHeight && rect.bottom > 0) {
                    const width = bar.style.width;
                    if (!bar.classList.contains('animated')) {
                        bar.style.width = '0';
                        bar.classList.add('animated');
                        
                        setTimeout(() => {
                            bar.style.transition = 'width 1.5s ease-in-out';
                            bar.style.width = width;
                        }, 100);
                    }
                }
            });
        };
        
        // Vérifier au chargement et au scroll
        animateProgressBars();
        window.addEventListener('scroll', animateProgressBars);
    }
});
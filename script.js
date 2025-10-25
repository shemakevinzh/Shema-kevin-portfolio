        // ==========================================
        // NAVIGATION FUNCTIONALITY
        // ==========================================
        
        // Get DOM elements
        const navbar = document.getElementById('navbar');
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollTopBtn = document.getElementById('scrollTop');
        
        // Mobile menu toggle
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
        
        // ==========================================
        // SCROLL EFFECTS
        // ==========================================
        
        // Add shadow to navbar on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Show/hide scroll to top button
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        // Scroll to top functionality
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // ==========================================
        // ACTIVE NAVIGATION LINK
        // ==========================================
        
        // Highlight active section in navigation
        const sections = document.querySelectorAll('section');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (window.pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
        });
        
        // ==========================================
        // INTERSECTION OBSERVER FOR ANIMATIONS
        // ==========================================
        
        // Animate elements when they come into view
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);
        
        // Observe all cards and content sections
        const animateElements = document.querySelectorAll('.skill-card, .project-card, .stat-card, .about-text');
        animateElements.forEach(el => observer.observe(el));
        
        // ==========================================
        // DYNAMIC YEAR IN FOOTER
        // ==========================================
        
        // Update copyright year automatically
        const yearElement = document.querySelector('.footer p');
        if (yearElement) {
            const currentYear = new Date().getFullYear();
            yearElement.textContent = yearElement.textContent.replace('2024', currentYear);
        }
        
        // ==========================================
        // SMOOTH SCROLL POLYFILL FOR OLDER BROWSERS
        // ==========================================
        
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
        
        // ==========================================
        // PERFORMANCE OPTIMIZATION
        // ==========================================
        
        // Debounce scroll events for better performance
        let scrollTimeout;
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            if (scrollTimeout) {
                window.cancelAnimationFrame(scrollTimeout);
            }
            
            scrollTimeout = window.requestAnimationFrame(() => {
                lastScrollY = window.scrollY;
            });
        }, { passive: true });
        
        // ==========================================
        // ACCESSIBILITY ENHANCEMENTS
        // ==========================================
        
        // Add keyboard navigation support
        document.addEventListener('keydown', (e) => {
            // ESC key closes mobile menu
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
        
        // Trap focus in mobile menu when open
        navMenu.addEventListener('keydown', (e) => {
            if (e.key === 'Tab' && navMenu.classList.contains('active')) {
                const focusableElements = navMenu.querySelectorAll('a, button');
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        });
        
        // ==========================================
        // CONSOLE MESSAGE
        // ==========================================
        
        console.log('%c👋 Hey there, curious developer!', 'font-size: 20px; color: #667eea; font-weight: bold;');
        console.log('%cThanks for checking out the code. Want to collaborate? Let\'s connect!', 'font-size: 14px; color: #718096;');
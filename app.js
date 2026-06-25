/* ==========================================================================
   STDA Redesign Client Logic (app.js)
   Features: Lenis Smooth Scroll, IntersectionObserver Navigation,
             Tab Controls, Project Filters, Form Validations, Stats Counter
   ========================================================================== */

let lenisInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    initLenis();
    initNavigation();
    initScrollReveal();
    initAboutTabs();
    initProjectFilters();
    initContactForm();
    initStatsCounter();
});

/* --- Lenis Inertial Smooth Scrolling --- */
function initLenis() {
    if (typeof Lenis !== 'undefined') {
        lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // cubic-bezier matching deceleration
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1.0,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false
        });

        // Setup requestAnimationFrame loop for Lenis
        function raf(time) {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }
}

/* --- Mobile Menu & Header Scroll Effects --- */
function initNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.main-header');
    
    // Toggle mobile menu drawer
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    // Logo click handling with Lenis smooth scroll
    const logoLink = document.getElementById('logoLink');
    if (logoLink) {
        logoLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (lenisInstance) {
                lenisInstance.scrollTo('#home', { duration: 1.2 });
            } else {
                document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Intercept navigation links to trigger Lenis scroll animation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    if (lenisInstance) {
                        lenisInstance.scrollTo(targetElement, {
                            offset: -80, // offset matching navbar height
                            duration: 1.2
                        });
                    } else {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            }
            
            // Close mobile menu drawer
            mobileToggle.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });

    // Scrolled header background class toggle (uses Lenis callback if active, scroll listener otherwise)
    if (lenisInstance) {
        lenisInstance.on('scroll', (e) => {
            if (e.scroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    } else {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    // Highlight active link based on scroll position using IntersectionObserver (No layout thrashing)
    const sections = document.querySelectorAll('section');
    const navObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -55% 0px', // Triggers when section occupies the upper-middle viewing area
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentSectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentSectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));
}

/* --- Scroll Reveal Animations --- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

/* --- Tab Panel Switching (About Section) --- */
function initAboutTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Set active button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Show active pane
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.getAttribute('id') === targetTab) {
                    pane.classList.add('active');
                }
            });
        });
    });
}

/* --- Dynamic Projects Filtering --- */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.getAttribute('data-filter');

            // Update active state of button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter projects
            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Trigger smooth fade animation
                card.style.opacity = '0';
                card.style.transform = 'translate3d(0, 10px, 0) scale(0.98)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.classList.remove('hide');
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translate3d(0, 0, 0) scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hide');
                    }
                }, 200);
            });
        });
    });
}

/* --- Form Submissions & Custom Validations --- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const messageInput = document.getElementById('formMessage');
    const toast = document.getElementById('toastContainer');
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Reset validations on focus or typing
    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            input.parentElement.classList.remove('invalid');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Name Validation
        if (nameInput.value.trim() === '') {
            nameInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        // Email Validation
        if (!emailPattern.test(emailInput.value.trim())) {
            emailInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        // Message Validation
        if (messageInput.value.trim() === '') {
            messageInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (isValid) {
            const submitBtn = form.querySelector('.form-submit-btn');
            const originalBtnContent = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                // Show Glassmorphic Toast
                toast.classList.add('show');
                form.reset();

                setTimeout(() => {
                    toast.classList.remove('show');
                }, 4000);

            }, 1200);
        }
    });
}

/* --- Numeric Stats Counter Animation --- */
function initStatsCounter() {
    const statsSection = document.querySelector('.stats-container');
    const statNums = document.querySelectorAll('.stat-num');
    let animated = false;

    if (!statsSection) return;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                
                statNums.forEach(num => {
                    const targetVal = parseInt(num.getAttribute('data-val'), 10);
                    let currentVal = 0;
                    const increment = targetVal > 50 ? Math.ceil(targetVal / 30) : 1;
                    const intervalTime = 30;

                    const counter = setInterval(() => {
                        currentVal += increment;
                        if (currentVal >= targetVal) {
                            num.innerText = targetVal + (num.innerText.includes('+') ? '+' : (num.innerText.includes('%') ? '%' : ''));
                            clearInterval(counter);
                        } else {
                            num.innerText = currentVal + (num.innerText.includes('+') ? '+' : (num.innerText.includes('%') ? '%' : ''));
                        }
                    }, intervalTime);
                });
            }
        });
    }, {
        threshold: 0.3
    });

    statsObserver.observe(statsSection);
}

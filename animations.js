/* ═══════════════════════════════════════════════ */
/* PORTFOLIO - ANIMATIONS SYSTEM */
/* ═══════════════════════════════════════════════ */
/* Menggunakan GSAP + ScrollTrigger untuk animasi */
/* Reveal, parallax, stagger, dan scroll-based effects */
/* ═══════════════════════════════════════════════ */

// Pastikan GSAP dan ScrollTrigger tersedia
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

class AnimationController {
    constructor() {
        this.initialized = false;
        this.triggers = [];
        this.init();
    }

    init() {
        if (typeof gsap === 'undefined') {
            console.warn('GSAP not loaded. Animations disabled.');
            return;
        }

        this.initialized = true;

        // Initialize all animation systems
        this.initHeroAnimations();
        this.initSectionReveals();
        this.initParallaxEffects();
        this.initSkillAnimations();
        this.initPortfolioAnimations();
        this.initTimelineAnimations();
        this.initClosingAnimations();
        this.initNavbarBehavior();
        this.initMouseParallax();
    }

    /* ═══════════════════════════════════════════════ */
    /* HERO SECTION ANIMATIONS */
    /* ═══════════════════════════════════════════════ */

    initHeroAnimations() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        // Hero image reveal
        const heroImage = hero.querySelector('.hero-image-wrapper');
        if (heroImage) {
            gsap.fromTo(heroImage, 
                { opacity: 0, scale: 0.9, y: 40 },
                { 
                    opacity: 1, 
                    scale: 1, 
                    y: 0, 
                    duration: 1.2, 
                    ease: 'power3.out',
                    delay: 0.3
                }
            );
        }

        // Hero text elements stagger
        const heroTextElements = [
            hero.querySelector('.hero-greeting'),
            hero.querySelector('.hero-name'),
            hero.querySelector('.hero-typing-wrapper'),
            hero.querySelector('.hero-description'),
            hero.querySelector('.hero-cta')
        ].filter(el => el !== null);

        gsap.fromTo(heroTextElements,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
                delay: 0.5
            }
        );

        // Scroll indicator
        const scrollIndicator = hero.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            gsap.fromTo(scrollIndicator,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.6, delay: 1.5 }
            );
        }
    }

    /* ═══════════════════════════════════════════════ */
    /* SECTION REVEAL ANIMATIONS */
    /* ═══════════════════════════════════════════════ */

    initSectionReveals() {
        // Section headers
        const sectionHeaders = document.querySelectorAll('.section-header');

        sectionHeaders.forEach(header => {
            const label = header.querySelector('.section-label');
            const title = header.querySelector('.section-title');

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: header,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });

            if (label) {
                tl.fromTo(label, 
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
                );
            }

            if (title) {
                tl.fromTo(title,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                    '-=0.4'
                );
            }
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* PARALLAX EFFECTS */
    /* ═══════════════════════════════════════════════ */

    initParallaxEffects() {
        // Hero parallax on scroll
        const hero = document.querySelector('.hero');
        if (hero) {
            const heroVisual = hero.querySelector('.hero-visual');
            const heroText = hero.querySelector('.hero-text');

            if (heroVisual) {
                gsap.to(heroVisual, {
                    yPercent: -15,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: hero,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            }

            if (heroText) {
                gsap.to(heroText, {
                    yPercent: -8,
                    opacity: 0.3,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: hero,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            }
        }
    }

    /* ═══════════════════════════════════════════════ */
    /* MOUSE REACTIVE PARALLAX */
    /* ═══════════════════════════════════════════════ */

    initMouseParallax() {
        const heroImage = document.querySelector('.hero-image-wrapper');
        if (!heroImage) return;

        // Only on non-touch devices
        if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        const animate = () => {
            currentX += (mouseX - currentX) * 0.05;
            currentY += (mouseY - currentY) * 0.05;

            const rotateX = currentY * -8;
            const rotateY = currentX * 8;

            heroImage.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            requestAnimationFrame(animate);
        };

        animate();
    }

    /* ═══════════════════════════════════════════════ */
    /* SKILL CARDS ANIMATIONS */
    /* ═══════════════════════════════════════════════ */

    initSkillAnimations() {
        const cards = document.querySelectorAll('.skill-card');

        cards.forEach((card, index) => {
            // Entrance animation
            gsap.fromTo(card,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 90%',
                        toggleActions: 'play none none none'
                    },
                    delay: index * 0.1
                }
            );

            // Progress bar animation
            const progressBar = card.querySelector('.skill-progress-bar');
            if (progressBar) {
                const progress = progressBar.dataset.progress || 0;

                gsap.fromTo(progressBar,
                    { width: '0%' },
                    {
                        width: `${progress}%`,
                        duration: 1.5,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        },
                        delay: 0.3 + (index * 0.1)
                    }
                );
            }
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* PORTFOLIO CARDS ANIMATIONS */
    /* ═══════════════════════════════════════════════ */

    initPortfolioAnimations() {
        const cards = document.querySelectorAll('.portfolio-card');

        cards.forEach((card, index) => {
            gsap.fromTo(card,
                { opacity: 0, y: 50, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 90%',
                        toggleActions: 'play none none none'
                    },
                    delay: (index % 3) * 0.15
                }
            );
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* TIMELINE ANIMATIONS */
    /* ═══════════════════════════════════════════════ */

    initTimelineAnimations() {
        const timelineLine = document.querySelector('.timeline-line-glow');
        const items = document.querySelectorAll('.timeline-item');

        if (timelineLine) {
            // Animate line glow on scroll
            gsap.to(timelineLine, {
                height: '100%',
                ease: 'none',
                scrollTrigger: {
                    trigger: '.timeline',
                    start: 'top 80%',
                    end: 'bottom 60%',
                    scrub: true
                }
            });
        }

        items.forEach((item, index) => {
            gsap.fromTo(item,
                { opacity: 0, x: 40 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    },
                    delay: index * 0.15,
                    onComplete: () => item.classList.add('visible')
                }
            );
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* CLOSING SECTION ANIMATIONS */
    /* ═══════════════════════════════════════════════ */

    initClosingAnimations() {
        const closing = document.querySelector('.closing');
        if (!closing) return;

        const title = closing.querySelector('.closing-title');
        const subtitle = closing.querySelector('.closing-subtitle');
        const cta = closing.querySelector('.closing-cta');

        const elements = [title, subtitle, cta].filter(el => el !== null);

        gsap.fromTo(elements,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: closing,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            }
        );
    }

    /* ═══════════════════════════════════════════════ */
    /* NAVBAR BEHAVIOR */
    /* ═══════════════════════════════════════════════ */

    initNavbarBehavior() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        let lastScroll = 0;

        // Show/hide based on scroll
        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;

            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        }, { passive: true });

        // Active section indicator
        this.updateActiveNavLink();
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        if (typeof ScrollTrigger !== 'undefined') {
            sections.forEach(section => {
                ScrollTrigger.create({
                    trigger: section,
                    start: 'top 60%',
                    end: 'bottom 40%',
                    onEnter: () => this.setActiveLink(section.id),
                    onEnterBack: () => this.setActiveLink(section.id)
                });
            });
        }
    }

    setActiveLink(sectionId) {
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === sectionId) {
                link.classList.add('active');
            }
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* UTILITY METHODS */
    /* ═══════════════════════════════════════════════ */

    refresh() {
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }
    }

    destroy() {
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        }
        this.triggers = [];
    }
}

// Global instance
window.animationController = null;

// Initialize after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Delay to ensure all elements are ready
    setTimeout(() => {
        window.animationController = new AnimationController();
    }, 100);
});

// Refresh on resize
window.addEventListener('resize', () => {
    if (window.animationController) {
        window.animationController.refresh();
    }
});

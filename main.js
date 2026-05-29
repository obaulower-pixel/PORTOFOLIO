/* ═══════════════════════════════════════════════ */
/* PORTFOLIO - MAIN CONTROLLER */
/* ═══════════════════════════════════════════════ */
/* File utama yang mengontrol seluruh website */
/* Lenis smooth scroll, intro experience, typing effect, */
/* mouse trail, contact form, mobile menu, back to top */
/* ═══════════════════════════════════════════════ */

class PortfolioApp {
    constructor() {
        this.lenis = null;
        this.introPlayed = false;
        this.typingTexts = [
            'Creative Developer',
            'UI/UX Designer',
            'Motion Designer',
            'Digital Artist'
        ];
        this.typingIndex = 0;
        this.typingElement = null;
        this.isTyping = false;

        this.init();
    }

    init() {
        // Initialize Lenis smooth scroll
        this.initLenis();

        // Initialize intro experience
        this.initIntro();

        // Initialize typing effect
        this.initTypingEffect();

        // Initialize mouse trail
        this.initMouseTrail();

        // Initialize about stats counter
        this.initStatsCounter();

        // Initialize contact form
        this.initContactForm();

        // Initialize mobile menu
        this.initMobileMenu();

        // Initialize back to top
        this.initBackToTop();

        // Initialize smooth scroll for anchor links
        this.initSmoothScrollLinks();

        // Initialize about frame animation
        this.initAboutFrame();
    }

    /* ═══════════════════════════════════════════════ */
    /* LENIS SMOOTH SCROLL */
    /* ═══════════════════════════════════════════════ */

    initLenis() {
        if (typeof Lenis === 'undefined') {
            console.warn('Lenis not loaded. Using native scroll.');
            return;
        }

        this.lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        // Connect Lenis to GSAP ScrollTrigger
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            this.lenis.on('scroll', ScrollTrigger.update);

            gsap.ticker.add((time) => {
                this.lenis.raf(time * 1000);
            });

            gsap.ticker.lagSmoothing(0);
        }

        // Start animation loop
        const raf = (time) => {
            this.lenis.raf(time);
            requestAnimationFrame(raf);
        };

        requestAnimationFrame(raf);
    }

    /* ═══════════════════════════════════════════════ */
    /* INTRO EXPERIENCE */
    /* ═══════════════════════════════════════════════ */

    initIntro() {
        const introOverlay = document.getElementById('intro-overlay');
        const enterBtn = document.getElementById('enter-btn');
        const mainContent = document.getElementById('main-content');
        const navbar = document.getElementById('navbar');

        if (!introOverlay || !enterBtn) return;

        // Check if user already entered (session)
        const hasEntered = sessionStorage.getItem('portfolioEntered');

        if (hasEntered) {
            // Skip intro
            this.skipIntro();
            return;
        }

        // Prevent scroll during intro
        document.body.classList.add('intro-active');
        if (this.lenis) {
            this.lenis.stop();
        }

        // Enter button click
        enterBtn.addEventListener('click', () => {
            if (this.introPlayed) return;
            this.introPlayed = true;

            // Store session
            sessionStorage.setItem('portfolioEntered', 'true');

            // ═══ AUTO PLAY AUDIO SAAT MASUK ═══
            // Audio akan otomatis play dengan fade in smooth
            // File audio diatur di js/audio.js → const AUDIO_PATH
            if (window.audioSystem) {
                window.audioSystem.play();
            }

            // Cinematic transition sequence
            this.playIntroTransition(introOverlay, navbar);
        });
    }

    playIntroTransition(introOverlay, navbar) {
        // 1. Cinematic flash
        this.createCinematicFlash();

        // 2. Energy pulse
        this.createEnergyPulse();

        // 3. Blur reveal main content
        setTimeout(() => {
            // Fade out intro
            introOverlay.style.transition = 'opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1), transform 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
            introOverlay.style.opacity = '0';
            introOverlay.style.transform = 'scale(1.1)';

            // Enable scroll
            document.body.classList.remove('intro-active');
            if (this.lenis) {
                this.lenis.start();
            }

            // Show navbar
            if (navbar) {
                navbar.classList.add('visible');
            }

            // Show main content
            const mainContent = document.getElementById('main-content');
            if (mainContent) {
                mainContent.style.opacity = '1';
            }

            // Trigger hero animations
            this.triggerHeroAnimations();

            // Remove intro from DOM after transition
            setTimeout(() => {
                introOverlay.style.visibility = 'hidden';
                introOverlay.style.pointerEvents = 'none';
            }, 1500);

        }, 300);
    }

    skipIntro() {
        const introOverlay = document.getElementById('intro-overlay');
        const navbar = document.getElementById('navbar');
        const mainContent = document.getElementById('main-content');

        if (introOverlay) {
            introOverlay.style.opacity = '0';
            introOverlay.style.visibility = 'hidden';
            introOverlay.style.pointerEvents = 'none';
        }

        if (navbar) {
            navbar.classList.add('visible');
        }

        if (mainContent) {
            mainContent.style.opacity = '1';
        }

        document.body.classList.remove('intro-active');

        // Auto play audio (tanpa icon controller)
        if (window.audioSystem) {
            window.audioSystem.play();
        }

        // Trigger hero animations
        setTimeout(() => this.triggerHeroAnimations(), 100);
    }

    createCinematicFlash() {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.15);
            z-index: 10001;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(flash);

        requestAnimationFrame(() => {
            flash.style.opacity = '1';
            setTimeout(() => {
                flash.style.opacity = '0';
                setTimeout(() => flash.remove(), 300);
            }, 100);
        });
    }

    createEnergyPulse() {
        const pulse = document.createElement('div');
        pulse.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(107, 140, 174, 0.2) 0%, transparent 70%);
            z-index: 10000;
            pointer-events: none;
            transition: all 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        document.body.appendChild(pulse);

        requestAnimationFrame(() => {
            pulse.style.width = '200vmax';
            pulse.style.height = '200vmax';
            pulse.style.opacity = '0';
            setTimeout(() => pulse.remove(), 1200);
        });
    }

    triggerHeroAnimations() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const elements = [
            hero.querySelector('.hero-greeting'),
            hero.querySelector('.hero-name'),
            hero.querySelector('.hero-typing-wrapper'),
            hero.querySelector('.hero-description'),
            hero.querySelector('.hero-cta')
        ].filter(el => el !== null);

        elements.forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${0.2 + (i * 0.15)}s`;

            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 100);
        });

        // Hero image
        const heroImage = hero.querySelector('.hero-image-wrapper');
        if (heroImage) {
            heroImage.style.opacity = '0';
            heroImage.style.transform = 'scale(0.9) translateY(40px)';
            heroImage.style.transition = 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s';

            setTimeout(() => {
                heroImage.style.opacity = '1';
                heroImage.style.transform = 'scale(1) translateY(0)';
            }, 100);
        }
    }

    /* ═══════════════════════════════════════════════ */
    /* TYPING EFFECT */
    /* ═══════════════════════════════════════════════ */

    initTypingEffect() {
        this.typingElement = document.getElementById('hero-typing');
        if (!this.typingElement) return;

        this.typeNextText();
    }

    typeNextText() {
        if (!this.typingElement || this.isTyping) return;

        const text = this.typingTexts[this.typingIndex];
        this.isTyping = true;

        // Type text
        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
                this.typingElement.textContent = text.substring(0, charIndex + 1);
                charIndex++;
            } else {
                clearInterval(typeInterval);

                // Wait then delete
                setTimeout(() => {
                    this.deleteText(text);
                }, 2000);
            }
        }, 100);
    }

    deleteText(text) {
        let charIndex = text.length;

        const deleteInterval = setInterval(() => {
            if (charIndex > 0) {
                this.typingElement.textContent = text.substring(0, charIndex - 1);
                charIndex--;
            } else {
                clearInterval(deleteInterval);
                this.isTyping = false;

                // Move to next text
                this.typingIndex = (this.typingIndex + 1) % this.typingTexts.length;

                // Start typing next
                setTimeout(() => this.typeNextText(), 500);
            }
        }, 50);
    }

    /* ═══════════════════════════════════════════════ */
    /* MOUSE TRAIL EFFECT */
    /* ═══════════════════════════════════════════════ */

    initMouseTrail() {
        const trailContainer = document.getElementById('mouse-trail');
        if (!trailContainer) return;

        // Skip on touch devices
        if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

        let mouseX = 0;
        let mouseY = 0;
        let isMoving = false;
        let moveTimeout = null;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            isMoving = true;

            clearTimeout(moveTimeout);
            moveTimeout = setTimeout(() => {
                isMoving = false;
            }, 100);

            // Create trail dot
            this.createTrailDot(mouseX, mouseY, trailContainer);
        }, { passive: true });
    }

    createTrailDot(x, y, container) {
        const dot = document.createElement('div');
        dot.className = 'trail-dot';
        dot.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 4px;
            height: 4px;
            background: rgba(107, 140, 174, 0.6);
            border-radius: 50%;
            pointer-events: none;
            transform: translate(-50%, -50%);
            transition: opacity 1s ease-out, transform 1s ease-out;
        `;

        container.appendChild(dot);

        // Animate out
        requestAnimationFrame(() => {
            dot.style.opacity = '0';
            dot.style.transform = 'translate(-50%, -50%) scale(0)';
        });

        // Cleanup
        setTimeout(() => {
            if (dot.parentNode) dot.remove();
        }, 1000);
    }

    /* ═══════════════════════════════════════════════ */
    /* ABOUT STATS COUNTER */
    /* ═══════════════════════════════════════════════ */

    initStatsCounter() {
        const stats = document.querySelectorAll('.about-stat-number');
        if (!stats.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.count) || 0;
                    this.animateCounter(el, target);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));
    }

    animateCounter(element, target) {
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);

            element.textContent = current;
            element.classList.add('counting');

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
                element.classList.remove('counting');
            }
        };

        requestAnimationFrame(update);
    }

    /* ═══════════════════════════════════════════════ */
    /* CONTACT FORM */
    /* ═══════════════════════════════════════════════ */

    initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = form.querySelector('.form-submit');
            const name = form.querySelector('#name').value;
            const email = form.querySelector('#email').value;
            const message = form.querySelector('#message').value;

            if (!name || !email || !message) return;

            // Show loading state
            submitBtn.classList.add('loading');

            // Simulate sending (replace with actual API call)
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');
                submitBtn.querySelector('.form-submit-text').textContent = 'Message Sent!';

                // Reset form
                form.reset();

                // Reset button after delay
                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    submitBtn.querySelector('.form-submit-text').textContent = 'Send Message';
                }, 3000);

            }, 2000);
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* MOBILE MENU */
    /* ═══════════════════════════════════════════════ */

    initMobileMenu() {
        const hamburger = document.getElementById('nav-hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!hamburger || !navMenu) return;

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Prevent body scroll when menu open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* BACK TO TOP */
    /* ═══════════════════════════════════════════════ */

    initBackToTop() {
        const btn = document.getElementById('back-to-top');
        if (!btn) return;

        btn.addEventListener('click', () => {
            if (this.lenis) {
                this.lenis.scrollTo(0, { duration: 2 });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* SMOOTH SCROLL FOR ANCHOR LINKS */
    /* ═══════════════════════════════════════════════ */

    initSmoothScrollLinks() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();

                if (this.lenis) {
                    this.lenis.scrollTo(target, {
                        offset: -80,
                        duration: 1.5
                    });
                } else {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    /* ═══════════════════════════════════════════════ */
    /* ABOUT FRAME ANIMATION */
    /* ═══════════════════════════════════════════════ */

    initAboutFrame() {
        const frame = document.querySelector('.about-frame');
        if (!frame) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    frame.classList.add('active');
                    observer.unobserve(frame);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(frame);
    }
}

/* ═══════════════════════════════════════════════ */
/* INITIALIZE APP */
/* ═══════════════════════════════════════════════ */

let portfolioApp = null;

document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure all scripts loaded
    setTimeout(() => {
        portfolioApp = new PortfolioApp();
    }, 50);
});

/* ═══════════════════════════════════════════════ */
/* HANDLE VISIBILITY CHANGE */
/* ═══════════════════════════════════════════════ */

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause expensive animations when tab hidden
        if (window.particleSystems) {
            Object.values(window.particleSystems).forEach(system => {
                if (system && system.pause) system.pause();
            });
        }
    } else {
        // Resume animations
        if (window.particleSystems) {
            Object.values(window.particleSystems).forEach(system => {
                if (system && system.resume) system.resume();
            });
        }
    }
});

/* ═══════════════════════════════════════════════ */
/* HANDLE RESIZE */
/* ═══════════════════════════════════════════════ */

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Refresh ScrollTrigger on resize
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }
    }, 250);
});

/* ═══════════════════════════════════════════════ */
/* HANDLE ORIENTATION CHANGE (MOBILE) */
/* ═══════════════════════════════════════════════ */

window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }
    }, 300);
});

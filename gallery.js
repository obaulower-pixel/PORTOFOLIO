/* ═══════════════════════════════════════════════ */
/* PORTFOLIO - GALLERY SYSTEM */
/* ═══════════════════════════════════════════════ */
/* Gallery dengan parallax, ripple effect, */
/* dan cinematic zoom pada click */
/* ═══════════════════════════════════════════════ */

class GallerySystem {
    constructor() {
        this.items = [];
        this.container = null;
        this.init();
    }

    init() {
        this.container = document.querySelector('.gallery-grid');
        if (!this.container) return;

        this.items = Array.from(this.container.querySelectorAll('.gallery-item'));

        this.bindEvents();
        this.initParallax();
    }

    bindEvents() {
        this.items.forEach(item => {
            // Ripple effect on click
            item.addEventListener('click', (e) => this.createRipple(e, item));

            // Cinematic zoom on click
            item.addEventListener('click', () => this.cinematicZoom(item));
        });
    }

    createRipple(e, item) {
        // Remove existing ripple class
        item.classList.remove('ripple');

        // Force reflow
        void item.offsetWidth;

        // Add ripple class
        item.classList.add('ripple');

        // Energy pulse effect
        this.createEnergyPulse(e.clientX, e.clientY);

        // Remove ripple class after animation
        setTimeout(() => {
            item.classList.remove('ripple');
        }, 600);
    }

    createEnergyPulse(x, y) {
        const pulse = document.createElement('div');
        pulse.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(107, 140, 174, 0.3) 0%, transparent 70%);
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: all 0.8s ease-out;
        `;

        document.body.appendChild(pulse);

        // Trigger animation
        requestAnimationFrame(() => {
            pulse.style.width = '300px';
            pulse.style.height = '300px';
            pulse.style.opacity = '0';
        });

        // Cleanup
        setTimeout(() => pulse.remove(), 800);
    }

    cinematicZoom(item) {
        const img = item.querySelector('img');
        if (!img) return;

        // Create fullscreen overlay
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            backdrop-filter: blur(20px);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: zoom-out;
            opacity: 0;
            transition: opacity 0.5s ease;
        `;

        // Clone image for zoom
        const clonedImg = img.cloneNode();
        clonedImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
            border-radius: 8px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            transform: scale(0.8);
            transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        `;

        overlay.appendChild(clonedImg);
        document.body.appendChild(overlay);

        // Flash effect
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.1);
            z-index: 10001;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s;
        `;
        document.body.appendChild(flash);

        // Animate in
        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            flash.style.opacity = '1';

            requestAnimationFrame(() => {
                clonedImg.style.transform = 'scale(1)';
                flash.style.opacity = '0';
            });
        });

        // Close on click
        const closeOverlay = () => {
            overlay.style.opacity = '0';
            clonedImg.style.transform = 'scale(0.8)';

            setTimeout(() => {
                overlay.remove();
                flash.remove();
            }, 500);
        };

        overlay.addEventListener('click', closeOverlay);

        // Close on escape key
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                closeOverlay();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }

    initParallax() {
        // Parallax effect on scroll using GSAP ScrollTrigger
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        gsap.registerPlugin(ScrollTrigger);

        this.items.forEach(item => {
            const parallaxValue = parseFloat(item.dataset.parallax) || 1;
            const img = item.querySelector('img');

            if (img) {
                gsap.to(img, {
                    yPercent: (parallaxValue - 1) * 15,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            }
        });
    }

    destroy() {
        this.items = [];
    }
}

// ═══════════════════════════════════════════════
// PORTFOLIO MODAL SYSTEM
// ═══════════════════════════════════════════════

class PortfolioModal {
    constructor() {
        this.modal = null;
        this.backdrop = null;
        this.closeBtn = null;
        this.content = null;
        this.image = null;
        this.title = null;
        this.desc = null;
        this.isOpen = false;

        this.init();
    }

    init() {
        this.modal = document.getElementById('portfolio-modal');
        if (!this.modal) return;

        this.backdrop = this.modal.querySelector('.portfolio-modal-backdrop');
        this.closeBtn = this.modal.querySelector('.portfolio-modal-close');
        this.content = this.modal.querySelector('.portfolio-modal-content');
        this.image = document.getElementById('modal-image');
        this.title = document.getElementById('modal-title');
        this.desc = document.getElementById('modal-desc');

        // Bind close events
        this.closeBtn.addEventListener('click', () => this.close());
        this.backdrop.addEventListener('click', () => this.close());

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });

        // Bind card clicks
        this.bindCardClicks();
    }

    bindCardClicks() {
        const cards = document.querySelectorAll('.portfolio-card');

        cards.forEach(card => {
            card.addEventListener('click', () => {
                const img = card.querySelector('img');
                const title = card.querySelector('.portfolio-card-title');
                const desc = card.querySelector('.portfolio-card-desc');

                if (img && this.image) {
                    this.image.src = img.src;
                    this.image.alt = img.alt;
                }
                if (title && this.title) {
                    this.title.textContent = title.textContent;
                }
                if (desc && this.desc) {
                    this.desc.textContent = desc.textContent;
                }

                this.open();
            });
        });
    }

    open() {
        if (!this.modal || this.isOpen) return;

        this.isOpen = true;
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Lightning flash effect
        this.createLightningFlash();
    }

    close() {
        if (!this.modal || !this.isOpen) return;

        this.isOpen = false;
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    createLightningFlash() {
        const flash = document.createElement('div');
        flash.className = 'lightning-flash';
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.08);
            z-index: 10002;
            pointer-events: none;
            opacity: 0;
        `;

        document.body.appendChild(flash);

        // Trigger flash
        requestAnimationFrame(() => {
            flash.style.transition = 'opacity 0.15s ease';
            flash.style.opacity = '1';

            setTimeout(() => {
                flash.style.opacity = '0';
                setTimeout(() => flash.remove(), 150);
            }, 50);
        });
    }
}

// Global instances
window.gallerySystem = null;
window.portfolioModal = null;

// Initialize after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.gallerySystem = new GallerySystem();
    window.portfolioModal = new PortfolioModal();
});

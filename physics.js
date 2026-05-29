/* ═══════════════════════════════════════════════ */
/* PORTFOLIO - PHYSICS SYSTEM */
/* ═══════════════════════════════════════════════ */
/* Physics realistic untuk hanging photos */
/* Pendulum simulation dengan inertia dan damping */
/* ═══════════════════════════════════════════════ */

class PendulumPhysics {
    constructor(element, options = {}) {
        this.element = element;
        this.frame = element.querySelector('.hanging-frame');
        this.shadow = element.querySelector('.hanging-shadow');

        // Physics properties
        this.angle = options.angle || (Math.random() * 10 - 5); // Initial angle in degrees
        this.velocity = 0;
        this.acceleration = 0;

        // Physics constants
        this.gravity = options.gravity || 0.4;
        this.damping = options.damping || 0.985; // Air resistance
        this.length = options.length || 150; // Rope length in pixels
        this.mass = options.mass || 1;

        // Mouse interaction
        this.isDragging = false;
        this.dragStartX = 0;
        this.dragStartAngle = 0;

        // Animation
        this.animationId = null;
        this.isActive = false;

        this.init();
    }

    init() {
        if (!this.element || !this.frame) return;

        // Set initial transform
        this.updateTransform();

        // Bind mouse/touch events
        this.bindEvents();

        // Start animation loop
        this.isActive = true;
        this.animate();
    }

    bindEvents() {
        // Mouse events
        this.element.addEventListener('mousedown', (e) => this.onDragStart(e.clientX));
        document.addEventListener('mousemove', (e) => this.onDragMove(e.clientX));
        document.addEventListener('mouseup', () => this.onDragEnd());

        // Touch events
        this.element.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.onDragStart(e.touches[0].clientX);
        }, { passive: false });

        document.addEventListener('touchmove', (e) => {
            if (this.isDragging) {
                e.preventDefault();
                this.onDragMove(e.touches[0].clientX);
            }
        }, { passive: false });

        document.addEventListener('touchend', () => this.onDragEnd());
    }

    onDragStart(clientX) {
        this.isDragging = true;
        this.dragStartX = clientX;
        this.dragStartAngle = this.angle;
        this.velocity = 0;

        // Add grabbing cursor
        this.element.style.cursor = 'grabbing';
    }

    onDragMove(clientX) {
        if (!this.isDragging) return;

        const deltaX = clientX - this.dragStartX;
        // Convert pixel movement to angle (approximate)
        const newAngle = this.dragStartAngle + (deltaX * 0.3);

        // Limit angle to prevent unrealistic swings
        this.angle = Math.max(-60, Math.min(60, newAngle));
        this.velocity = 0;

        this.updateTransform();
    }

    onDragEnd() {
        if (!this.isDragging) return;

        this.isDragging = false;
        this.element.style.cursor = 'grab';

        // Add a little push based on last movement
        this.velocity += (Math.random() - 0.5) * 2;
    }

    animate() {
        if (!this.isActive) return;

        if (!this.isDragging) {
            // Pendulum physics formula
            // acceleration = -gravity * sin(angle)
            const angleRad = this.angle * (Math.PI / 180);
            this.acceleration = (-this.gravity / this.length) * Math.sin(angleRad) * 100;

            // Update velocity
            this.velocity += this.acceleration;

            // Apply damping (air resistance)
            this.velocity *= this.damping;

            // Update angle
            this.angle += this.velocity;

            // Stop very small movements
            if (Math.abs(this.angle) < 0.01 && Math.abs(this.velocity) < 0.001) {
                this.angle = 0;
                this.velocity = 0;
            }
        }

        this.updateTransform();

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    updateTransform() {
        if (!this.frame) return;

        // Apply rotation to frame
        this.frame.style.transform = `rotate(${this.angle}deg)`;

        // Update shadow based on swing
        if (this.shadow) {
            const shadowOffset = Math.sin(this.angle * Math.PI / 180) * 20;
            const shadowOpacity = 0.3 - Math.abs(this.angle) * 0.002;
            this.shadow.style.transform = `translateX(calc(-50% + ${shadowOffset}px))`;
            this.shadow.style.opacity = Math.max(0.1, shadowOpacity);
        }
    }

    destroy() {
        this.isActive = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }

    push(force = 5) {
        this.velocity += force;
    }
}

/* ═══════════════════════════════════════════════ */
/* HANGING PHOTOS MANAGER */
/* ═══════════════════════════════════════════════ */

class HangingPhotosManager {
    constructor() {
        this.photos = [];
        this.container = null;
        this.init();
    }

    init() {
        this.container = document.getElementById('hanging-container');
        if (!this.container) return;

        const photoElements = this.container.querySelectorAll('.hanging-photo');

        photoElements.forEach((el, index) => {
            // Stagger initial angles for natural look
            const initialAngle = (Math.random() * 6 - 3) + (index % 2 === 0 ? 2 : -2);

            const pendulum = new PendulumPhysics(el, {
                angle: initialAngle,
                gravity: 0.3 + Math.random() * 0.2,
                damping: 0.98 + Math.random() * 0.01,
                length: 100 + Math.random() * 50
            });

            this.photos.push(pendulum);
        });

        // Add subtle ambient wind effect
        this.startAmbientWind();
    }

    startAmbientWind() {
        // Random gentle pushes to simulate air movement
        setInterval(() => {
            this.photos.forEach(photo => {
                if (!photo.isDragging && Math.abs(photo.angle) < 15) {
                    const windForce = (Math.random() - 0.5) * 1.5;
                    photo.velocity += windForce;
                }
            });
        }, 3000 + Math.random() * 2000);
    }

    pushAll(force = 8) {
        this.photos.forEach((photo, index) => {
            setTimeout(() => {
                photo.push(force * (Math.random() > 0.5 ? 1 : -1));
            }, index * 100);
        });
    }

    destroy() {
        this.photos.forEach(photo => photo.destroy());
        this.photos = [];
    }
}

// Global instance
window.hangingPhotosManager = null;

// Initialize after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Delay initialization to ensure elements are ready
    setTimeout(() => {
        window.hangingPhotosManager = new HangingPhotosManager();
    }, 100);
});

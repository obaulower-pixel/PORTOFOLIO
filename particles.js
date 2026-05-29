/* ═══════════════════════════════════════════════ */
/* PORTFOLIO - PARTICLES SYSTEM */
/* ═══════════════════════════════════════════════ */
/* Sistem partikel untuk efek cinematic */
/* Support: intro particles, hero particles, closing particles */
/* ═══════════════════════════════════════════════ */

class ParticleSystem {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            count: options.count || 50,
            color: options.color || 'rgba(107, 140, 174, ',
            size: options.size || { min: 1, max: 3 },
            speed: options.speed || { min: 0.2, max: 0.8 },
            opacity: options.opacity || { min: 0.1, max: 0.6 },
            ...options
        };

        this.particles = [];
        this.animationId = null;
        this.isActive = false;

        this.init();
    }

    init() {
        if (!this.container) return;

        // Clear existing
        this.container.innerHTML = '';
        this.particles = [];

        // Create particles
        for (let i = 0; i < this.options.count; i++) {
            this.createParticle();
        }

        this.isActive = true;
        this.animate();
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = this.random(this.options.size.min, this.options.size.max);
        const opacity = this.random(this.options.opacity.min, this.options.opacity.max);
        const x = this.random(0, 100);
        const y = this.random(0, 100);
        const speedX = this.random(-this.options.speed.max, this.options.speed.max);
        const speedY = this.random(-this.options.speed.max, -this.options.speed.min);

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${this.options.color}${opacity});
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            pointer-events: none;
            will-change: transform, opacity;
        `;

        this.container.appendChild(particle);

        this.particles.push({
            element: particle,
            x: x,
            y: y,
            speedX: speedX,
            speedY: speedY,
            size: size,
            opacity: opacity,
            originalOpacity: opacity
        });
    }

    animate() {
        if (!this.isActive) return;

        this.particles.forEach(p => {
            // Update position
            p.x += p.speedX * 0.1;
            p.y += p.speedY * 0.1;

            // Wrap around
            if (p.x < -5) p.x = 105;
            if (p.x > 105) p.x = -5;
            if (p.y < -5) p.y = 105;
            if (p.y > 105) p.y = -5;

            // Subtle opacity pulse
            const pulse = Math.sin(Date.now() * 0.001 + p.x) * 0.2;
            const currentOpacity = Math.max(0.05, Math.min(0.8, p.originalOpacity + pulse));

            // Apply transform
            p.element.style.transform = `translate3d(0, 0, 0)`;
            p.element.style.left = `${p.x}%`;
            p.element.style.top = `${p.y}%`;
            p.element.style.opacity = currentOpacity;
        });

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    random(min, max) {
        return Math.random() * (max - min) + min;
    }

    destroy() {
        this.isActive = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.container) {
            this.container.innerHTML = '';
        }
        this.particles = [];
    }

    pause() {
        this.isActive = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }

    resume() {
        if (!this.isActive) {
            this.isActive = true;
            this.animate();
        }
    }
}

/* ═══════════════════════════════════════════════ */
/* FLOATING LIGHTS SYSTEM */
/* ═══════════════════════════════════════════════ */

class FloatingLights {
    constructor(container, count = 5) {
        this.container = container;
        this.count = count;
        this.lights = [];
        this.animationId = null;

        this.init();
    }

    init() {
        if (!this.container) return;

        for (let i = 0; i < this.count; i++) {
            this.createLight(i);
        }

        this.animate();
    }

    createLight(index) {
        const light = document.createElement('div');
        const size = 100 + Math.random() * 200;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = 15 + Math.random() * 20;
        const delay = Math.random() * -20;

        light.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(107, 140, 174, 0.08) 0%, transparent 70%);
            filter: blur(40px);
            left: ${x}%;
            top: ${y}%;
            pointer-events: none;
            animation: lightFloat ${duration}s ease-in-out ${delay}s infinite;
            opacity: 0.6;
        `;

        this.container.appendChild(light);
        this.lights.push(light);
    }

    animate() {
        // CSS handles the animation, this is just for cleanup
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        this.lights.forEach(light => light.remove());
        this.lights = [];
    }
}

/* ═══════════════════════════════════════════════ */
/* INITIALIZE PARTICLE SYSTEMS */
/* ═══════════════════════════════════════════════ */

// Global particle systems storage
window.particleSystems = {};

// Initialize after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Intro particles
    const introParticles = document.getElementById('intro-particles');
    if (introParticles) {
        window.particleSystems.intro = new ParticleSystem(introParticles, {
            count: 30,
            color: 'rgba(255, 255, 255, ',
            size: { min: 1, max: 2 },
            speed: { min: 0.1, max: 0.4 },
            opacity: { min: 0.1, max: 0.4 }
        });
    }

    // Hero particles
    const heroParticles = document.getElementById('hero-particles');
    if (heroParticles) {
        window.particleSystems.hero = new ParticleSystem(heroParticles, {
            count: 40,
            color: 'rgba(107, 140, 174, ',
            size: { min: 1, max: 3 },
            speed: { min: 0.2, max: 0.6 },
            opacity: { min: 0.1, max: 0.5 }
        });
    }

    // Closing particles
    const closingParticles = document.getElementById('closing-particles');
    if (closingParticles) {
        window.particleSystems.closing = new ParticleSystem(closingParticles, {
            count: 25,
            color: 'rgba(192, 192, 192, ',
            size: { min: 1, max: 2 },
            speed: { min: 0.1, max: 0.3 },
            opacity: { min: 0.05, max: 0.3 }
        });
    }
});

// Cleanup on page hide
window.addEventListener('pagehide', () => {
    Object.values(window.particleSystems).forEach(system => {
        if (system && system.destroy) system.destroy();
    });
});

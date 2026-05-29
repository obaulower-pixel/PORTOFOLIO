/* ═══════════════════════════════════════════════ */
/* PORTFOLIO - AUDIO SYSTEM */
/* ═══════════════════════════════════════════════ */
/* Sistem audio background - Auto play saat klik ENTER */
/* ═══════════════════════════════════════════════ */

/* ═══ CARA GANTI FILE AUDIO / MUSIK ═══ */
/* 1. Taruh file musik di folder yang sama dengan index.html */
/* 2. Ganti nama file di bawah ini */
/* 3. Format support: MP3, WAV, OGG */
/* 4. Contoh: const AUDIO_PATH = './lagu-saya.mp3'; */
/* ═══════════════════════════════════════════════ */

const AUDIO_PATH = './selamat.mp3';  // ← GANTI NAMA FILE MUSIK DI SINI

/* ═══ CARA GANTI VOLUME DEFAULT ═══ */
/* Ubah angka di bawah (0.0 = mute, 1.0 = max) */
const DEFAULT_VOLUME = 0.4;  // ← GANTI VOLUME DEFAULT DI SINI

/* ═══ CARA GANTI DURASI FADE IN/OUT ═══ */
/* Ubah angka di bawah (dalam milidetik) */
const FADE_IN_DURATION = 2000;   // ← Durasi fade in (2 detik)
const FADE_OUT_DURATION = 1500;  // ← Durasi fade out (1.5 detik)

class AudioSystem {
    constructor() {
        this.audio = null;
        this.isPlaying = false;
        this.isMuted = false;
        this.volume = DEFAULT_VOLUME;
        this.fadeInterval = null;

        this.init();
    }

    init() {
        // Create audio element
        this.audio = new Audio();
        this.audio.src = AUDIO_PATH;
        this.audio.loop = true;
        this.audio.volume = 0;

        // Handle audio errors gracefully
        this.audio.addEventListener('error', (e) => {
            console.warn('File audio tidak ditemukan atau tidak bisa diputar.');
            console.warn('Path yang dicari:', AUDIO_PATH);
            console.warn('Pastikan file audio ada di folder yang sama dengan index.html');
        });

        // Handle audio loaded
        this.audio.addEventListener('canplaythrough', () => {
            console.log('Audio ready:', AUDIO_PATH);
        });
    }

    /* Play audio dengan smooth fade in */
    play() {
        if (!this.audio) return;

        const playPromise = this.audio.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.isPlaying = true;
                this.fadeIn();
                console.log('Audio playing:', AUDIO_PATH);
            }).catch(err => {
                console.warn('Audio autoplay diblokir browser. Interaksi user diperlukan.');
                this.isPlaying = false;
            });
        }
    }

    /* Stop audio dengan smooth fade out */
    stop() {
        if (!this.audio || !this.isPlaying) return;

        this.fadeOut(() => {
            this.audio.pause();
            this.audio.currentTime = 0;
            this.isPlaying = false;
        });
    }

    /* Pause audio dengan fade out */
    pause() {
        if (!this.audio || !this.isPlaying) return;

        this.fadeOut(() => {
            this.audio.pause();
            this.isPlaying = false;
        });
    }

    /* Fade in audio volume */
    fadeIn(duration = FADE_IN_DURATION) {
        if (!this.audio) return;

        this.clearFade();
        const targetVolume = this.isMuted ? 0 : this.volume;
        const steps = 60;
        const stepTime = duration / steps;
        const stepVolume = targetVolume / steps;
        let currentStep = 0;

        this.fadeInterval = setInterval(() => {
            currentStep++;
            const newVolume = Math.min(targetVolume, stepVolume * currentStep);
            this.audio.volume = newVolume;

            if (currentStep >= steps) {
                this.clearFade();
            }
        }, stepTime);
    }

    /* Fade out audio volume */
    fadeOut(callback, duration = FADE_OUT_DURATION) {
        if (!this.audio) return;

        this.clearFade();
        const startVolume = this.audio.volume;
        const steps = 40;
        const stepTime = duration / steps;
        const stepVolume = startVolume / steps;
        let currentStep = 0;

        this.fadeInterval = setInterval(() => {
            currentStep++;
            const newVolume = Math.max(0, startVolume - (stepVolume * currentStep));
            this.audio.volume = newVolume;

            if (currentStep >= steps) {
                this.clearFade();
                if (callback) callback();
            }
        }, stepTime);
    }

    /* Clear fade interval */
    clearFade() {
        if (this.fadeInterval) {
            clearInterval(this.fadeInterval);
            this.fadeInterval = null;
        }
    }

    /* Set volume */
    setVolume(value) {
        this.volume = Math.max(0, Math.min(1, value));
        if (this.audio && this.isPlaying && !this.isMuted) {
            this.audio.volume = this.volume;
        }
    }

    /* Destroy audio system */
    destroy() {
        this.clearFade();
        if (this.audio) {
            this.audio.pause();
            this.audio.src = '';
            this.audio = null;
        }
    }
}

// Global audio instance
window.audioSystem = null;

// Initialize after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.audioSystem = new AudioSystem();
});

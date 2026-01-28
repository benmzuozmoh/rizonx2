/**
 * @project 7sabatii (Amen Profile)
 * @author Rizonx
 */

const CONFIG = {
    audio: {
        bgVolume: 0.4,
        clickSoundUrl: 'https://www.soundjay.com/buttons/sounds/button-09.mp3'
    },
    links: [
        { name: 'Instagram', type: 'instagram', url: 'https://www.instagram.com/rizonx2/' },
        { name: 'TikTok', type: 'tiktok', url: 'https://www.tiktok.com/@rizonx3' },
        { name: 'Pinterest', type: 'pinterest', url: 'https://www.pinterest.com/dssy70752/' }
    ],
    icons: {
        instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
        tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.88 2.89 2.89 0 0 1-2.88-2.88 2.89 2.89 0 0 1 2.88-2.88c.28 0 .54.04.79.1v-3.49a6.37 6.37 0 0 0-.79-.05c-3.49 0-6.33 2.84-6.33 6.33s2.84 6.33 6.33 6.33 6.33-2.84 6.33-6.33V9.6a8.27 8.27 0 0 0 4.77 1.52V7.67a4.82 4.82 0 0 1-1-.98z"/></svg>',
        pinterest: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 0 0-4.373 23.178c-.07-.633-.134-1.606.028-2.297l1.157-4.908s-.295-.591-.295-1.464c0-1.373.795-2.397 1.784-2.397.842 0 1.248.632 1.248 1.389 0 .846-.538 2.109-.816 3.281-.232.979.491 1.778 1.458 1.778 1.749 0 3.092-1.844 3.092-4.505 0-2.356-1.693-4.002-4.112-4.002-2.8 0-4.445 2.1-4.445 4.27 0 .846.325 1.753.732 2.245a.294.294 0 0 1 .068.282l-.273 1.118c-.043.182-.144.221-.332.134-1.24-.577-2.015-2.389-2.015-3.846 0-3.132 2.275-6.009 6.558-6.009 3.443 0 6.12 2.454 6.12 5.735 0 3.421-2.157 6.175-5.152 6.175-1.006 0-1.952-.523-2.276-1.14l-.619 2.358c-.224.862-.83 1.943-1.237 2.602A12 12 0 1 0 12 0z"/></svg>',
        arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>'
    }
};

class Core {
    constructor() {
        this.dom = {
            bgAudio: document.getElementById('bg-audio'),
            clickSound: document.getElementById('click-sound'),
            linksList: document.getElementById('links-list'),
            shareBtn: document.getElementById('share-btn'),
            visitorCount: document.getElementById('visitor-count'),
            snowCanvas: document.getElementById('snow-canvas')
        };
        this.init();
    }

    init() {
        this.handleAudio();
        this.handleLinks();
        this.handleShare();
        this.handleVisitorCounter();
        this.handleSnow();
    }

    handleAudio() {
        if (!this.dom.bgAudio) return;
        this.dom.bgAudio.volume = CONFIG.audio.bgVolume;
        const unlock = () => { if (this.dom.bgAudio.paused) this.dom.bgAudio.play().catch(() => { }); };
        window.addEventListener('click', unlock, { once: true });
        window.addEventListener('touchstart', unlock, { once: true });
    }

    playClick() {
        if (this.dom.clickSound) {
            this.dom.clickSound.currentTime = 0;
            this.dom.clickSound.play().catch(() => { });
        }
    }

    handleLinks() {
        if (!this.dom.linksList) return;
        CONFIG.links.forEach(link => {
            const a = document.createElement('a');
            a.href = link.url; a.className = 'link-item'; a.target = '_blank'; a.rel = 'noopener noreferrer';
            a.innerHTML = `
                <div class="link-icon ${link.type}">${CONFIG.icons[link.type]}</div>
                <span class="link-name">${link.name}</span>
                <span class="link-arrow">${CONFIG.icons.arrow}</span>
            `;
            a.addEventListener('click', (e) => { this.playClick(); this.ripple(e, a); });
            this.dom.linksList.appendChild(a);
        });
    }

    ripple(e, el) {
        const span = document.createElement('span');
        span.className = 'ripple';
        const rect = el.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        span.style.width = span.style.height = `${size}px`;
        span.style.left = `${e.clientX - rect.left - size / 2}px`;
        span.style.top = `${e.clientY - rect.top - size / 2}px`;
        el.appendChild(span);
        setTimeout(() => span.remove(), 600);
    }

    handleShare() {
        if (!this.dom.shareBtn) return;
        this.dom.shareBtn.addEventListener('click', () => {
            this.playClick();
            if (navigator.share) {
                navigator.share({ title: 'Амен', url: window.location.href });
            } else {
                navigator.clipboard.writeText(window.location.href);
                const old = this.dom.shareBtn.innerHTML;
                this.dom.shareBtn.textContent = 'Copied!';
                setTimeout(() => this.dom.shareBtn.innerHTML = old, 2000);
            }
        });
    }

    // --- PC UNIQUE VISITOR COUNTER ---
    async handleVisitorCounter() {
        const el = this.dom.visitorCount;
        if (!el) return;

        const NAMESPACE = 'rizonx_pc_unique_v2';
        const PC_ID = 'has_visted_amen';

        try {
            let response;
            // Only increment if this PC has never visited before
            if (!localStorage.getItem(PC_ID)) {
                response = await fetch(`https://api.counterapi.dev/v1/${NAMESPACE}/hits/up`);
                localStorage.setItem(PC_ID, 'true');
            } else {
                // Just get current count without incrementing
                response = await fetch(`https://api.counterapi.dev/v1/${NAMESPACE}/hits`);
            }

            const data = await response.json();
            if (data && data.count) {
                this.animate(el, data.count);
            }
        } catch (err) {
            el.textContent = "1";
        }
    }

    animate(el, target) {
        let current = 0;
        const inc = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
            current += inc;
            if (current >= target) {
                el.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                el.textContent = current.toLocaleString();
            }
        }, 30);
    }

    handleSnow() {
        const canvas = this.dom.snowCanvas;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let flakes = [];
        let m = { x: -100, y: -100 };
        const resize = () => {
            canvas.width = Math.max(window.innerWidth, document.documentElement.scrollWidth);
            canvas.height = Math.max(window.innerHeight, document.documentElement.scrollHeight);
        };
        window.addEventListener('resize', resize);
        if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
        resize();
        document.addEventListener('mousemove', (e) => { m.x = e.clientX; m.y = e.clientY; });
        for (let i = 0; i < 65; i++) {
            flakes.push({
                x: Math.random() * canvas.width, y: Math.random() * canvas.height,
                r: Math.random() * 2 + 0.5, s: Math.random() * 0.8 + 0.2,
                w: Math.random() * 0.3 - 0.15, o: Math.random() * 0.4 + 0.1
            });
        }
        const run = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            flakes.forEach(f => {
                const dx = f.x - m.x; const dy = f.y - m.y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < 100) { const frc = (100 - d) / 100; f.x += (dx / d) * frc * 3; f.y += (dy / d) * frc * 3; }
                ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${f.o})`; ctx.fill();
                f.y += f.s; f.x += f.w + Math.sin(f.y * 0.01) * 0.3;
                if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
            });
            requestAnimationFrame(run);
        };
        run();
    }
}

document.addEventListener('DOMContentLoaded', () => new Core());

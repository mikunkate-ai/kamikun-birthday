// ============================================================
// KAMIKUN 20th BIRTHDAY — SCRIPT
// ============================================================

// Always start at the top on page load / refresh
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

/* ---- NAVBAR ---- */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

// Consolidated Intro Splash handled below to avoid duplication

/* ============================================================
   DYNAMIC HERO TAGLINES
   ============================================================ */
(function() {
    const taglineEl = document.getElementById('hero-tagline');
    if (!taglineEl) return;

    const taglines = [
        "Happy Birthday, Kamikun: A Celebration of You.",
        "For the Girl Who Turns 'Hard Guy' into an Art Form.",
        "A Whole Website Dedicated to My Favorite Person.",
        "For Kamikun: Proof That You're Absolutely Everything.",
        "A Year of You: A Birthday Tribute."
    ];

    let currentIndex = 0;

    function cycleTagline() {
        setTimeout(() => {
            taglineEl.classList.add('fade-out');
            
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % taglines.length;
                taglineEl.textContent = taglines[currentIndex];
                taglineEl.classList.remove('fade-out');
                cycleTagline(); // Recursive call for next cycle
            }, 1000); // Wait for fade out to complete
        }, 4000); // Display time per tagline
    }

    cycleTagline();
})();
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});

/* ---- STAR CANVAS (HERO) ---- */
(function () {
    const canvas = document.getElementById('star-canvas');
    const ctx = canvas.getContext('2d');
    let W, H, stars = [];

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }

    function initStars() {
        stars = [];
        for (let i = 0; i < 220; i++) {
            stars.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: Math.random() * 1.8 + 0.3,
                a: Math.random(),
                speed: Math.random() * 0.004 + 0.001,
                twinkle: Math.random() * Math.PI * 2,
            });
        }
    }

    // small floating particles
    let particles = [];
    function initParticles() {
        particles = [];
        for (let i = 0; i < 40; i++) {
            particles.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: Math.random() * 3 + 1,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                color: ['#3b82f6', '#93c5fd', '#f5c518', '#1a3a8f'][Math.floor(Math.random() * 4)],
                alpha: Math.random() * 0.5 + 0.2,
            });
        }
    }

    function drawHero(ts) {
        ctx.clearRect(0, 0, W, H);

        // Gradient bg
        const grd = ctx.createLinearGradient(0, 0, 0, H);
        grd.addColorStop(0, '#050815');
        grd.addColorStop(1, '#0a0f2c');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);

        // Stars
        stars.forEach(s => {
            s.twinkle += s.speed;
            const alpha = 0.5 + 0.5 * Math.sin(s.twinkle);
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200,220,255,${alpha})`;
            ctx.fill();
        });

        // Particles
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
            if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
        });

        requestAnimationFrame(drawHero);
    }

    resize();
    initStars();
    initParticles();
    drawHero();
    window.addEventListener('resize', () => { resize(); initStars(); initParticles(); });
})();

/* ---- MOON CANVAS (WISH) ---- */
(function () {
    const canvas = document.getElementById('moon-canvas');
    const ctx = canvas.getContext('2d');
    let W, H, moonStars = [];

    function resize() {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }

    function init() {
        moonStars = [];
        for (let i = 0; i < 180; i++) {
            moonStars.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: Math.random() * 1.6 + 0.2,
                twinkle: Math.random() * Math.PI * 2,
                speed: Math.random() * 0.005 + 0.001,
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);

        const grd = ctx.createLinearGradient(0, 0, 0, H);
        grd.addColorStop(0, '#020614');
        grd.addColorStop(1, '#0a0f2c');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);

        moonStars.forEach(s => {
            s.twinkle += s.speed;
            const a = 0.4 + 0.6 * Math.sin(s.twinkle);
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200,218,255,${a})`;
            ctx.fill();
        });

        // Crescent moon
        const mx = W * 0.78, my = H * 0.18, moonR = Math.min(W, H) * 0.1;
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, moonR, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(253, 230, 138, 0.18)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(mx + moonR * 0.35, my - moonR * 0.1, moonR * 0.82, 0, Math.PI * 2);
        ctx.fillStyle = '#020614';
        ctx.fill();
        ctx.restore();

        requestAnimationFrame(draw);
    }

    resize(); init(); draw();
    window.addEventListener('resize', () => { resize(); init(); });
})();

/* ---- FLOATING BALLOONS ---- */
(function () {
    const colors = ['#3b82f6', '#93c5fd', '#f5c518', '#1a3a8f', '#6bb5ff'];
    const hero = document.getElementById('home');
    for (let i = 0; i < 8; i++) {
        const b = document.createElement('div');
        b.className = 'balloon';
        const size = 40 + Math.random() * 30;
        b.style.cssText = `
      left: ${Math.random() * 95}%;
      width: ${size}px;
      height: ${size * 1.2}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${8 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 5}s;
      border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
      opacity: 0.55;
    `;
        hero.appendChild(b);
    }
})();

/* ---- INTERSECTION OBSERVER — Generic Reveal ---- */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---- FACT CARDS STAGGER ---- */
const factObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const cards = e.target.querySelectorAll('.fact-card');
            cards.forEach((c, i) => {
                setTimeout(() => c.classList.add('visible'), i * 80);
            });
            factObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.05 });

const factsGrid = document.querySelector('.facts-grid');
if (factsGrid) factObserver.observe(factsGrid);

/* ---- TYPEWRITER LETTER ---- */
const letterBody = document.getElementById('letter-body');
const cursor = document.querySelector('.typewriter-cursor');

const LETTER_TEXT = `Hey Kamikun,

Happy Birthday. I wanted to make you something that felt as unique and amazing as you are, something that captured just a tiny fraction of what this past year with you has meant to me.

Going through our chats to build this, I was just… floored. It’s crazy to see how a simple "Hey Mikun" turned into a universe of inside jokes, late-night calls, and a bond I wouldn't trade for anything. I got to relive all the moments that make you, you.

I saw the "certified hard guy," who can shut down any of my attempts at toasting you with a single, well-timed sticker. But I also saw the person behind it, the one who listens to my rambles about nothing, who worries when I disappear for a few hours, and who sent a whole paragraph admitting she likes me back, even if it meant her "hard guy" status would take a hit. Seeing you let your guard down, even just for a moment, is something I’ll always cherish.

I saw the nerd, who gets way too excited about red velvet cake, watches eight different series at once, and was genuinely stressed about a cartoon rat in a practical class. I saw the incredibly thoughtful friend, who remembers the small things, who gives the best (and sometimes worst, but always honest) advice, and who sent me a message on the 17th of December that I've already read a hundred times.

But most of all, I saw you. The girl with the laugh that could fix anything, the one who fights for what she believes in, who has a perfect smile even she doesn't seem to fully realize, and who, despite all the "hard guy" protests, is the softest, sweetest, most amazing person I know.

This site is just a small collection of our year, a testament to how much you mean to me. You are, and always will be, my favorite notification.

Happy Birthday, babygirl.`;

let typewriterDone = false;
let typeIndex = 0;
let typeInterval = null;

function startTypewriter() {
    if (typewriterDone) return;
    typewriterDone = true;
    letterBody.textContent = '';
    typeIndex = 0;

    typeInterval = setInterval(() => {
        if (typeIndex < LETTER_TEXT.length) {
            letterBody.textContent += LETTER_TEXT[typeIndex];
            typeIndex++;
            // auto-scroll letter into view gently
            letterBody.parentElement.scrollTop = letterBody.parentElement.scrollHeight;
        } else {
            clearInterval(typeInterval);
            if (cursor) cursor.style.display = 'none';
        }
    }, 18);
}

/* ---- ENVELOPE CLICK → LETTER REVEAL ---- */
(function () {
    const trigger = document.getElementById('letter-trigger');
    const letterReveal = document.getElementById('letter-reveal');
    if (!trigger || !letterReveal) return;

    trigger.addEventListener('click', () => {
        // Bounce the envelope out
        trigger.style.transition = 'transform 0.25s ease, opacity 0.4s ease 0.15s';
        trigger.style.transform = 'scale(1.15)';
        setTimeout(() => {
            trigger.style.opacity = '0';
            trigger.style.transform = 'scale(0.8) translateY(-20px)';
        }, 80);

        // After animation, hide trigger and reveal letter
        setTimeout(() => {
            trigger.classList.add('hidden');
            letterReveal.classList.add('open');
            // Start typewriter
            startTypewriter();
        }, 500);
    });

    // Allow re-triggering if someone wants (just in case)
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') trigger.click();
    });
})();

/* ---- LIGHTBOX with Prev/Next ---- */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbCaption = document.getElementById('lightbox-caption');
const lbCounter = document.getElementById('lightbox-counter');
const lbClose = document.getElementById('lightbox-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');

const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    const card = galleryCards[index];
    const img = card.querySelector('img');
    const caption = card.querySelector('.gallery-overlay span');
    lbImg.src = img.src;
    lbCaption.textContent = caption ? caption.textContent : '';
    lbCounter.textContent = `${index + 1} / ${galleryCards.length}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function prevPhoto() { openLightbox((currentIndex - 1 + galleryCards.length) % galleryCards.length); }
function nextPhoto() { openLightbox((currentIndex + 1) % galleryCards.length); }

galleryCards.forEach((card, i) => {
    card.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', (e) => { e.stopPropagation(); prevPhoto(); });
lbNext.addEventListener('click', (e) => { e.stopPropagation(); nextPhoto(); });
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevPhoto();
    if (e.key === 'ArrowRight') nextPhoto();
});

/* ---- CONFETTI / WISH LOGIC is handled in the Cake section below ---- */

/* ============================================================
   INTRO SPLASH SCREEN
   ============================================================ */
const introScreen = document.getElementById('intro-screen');
if (introScreen) {
    const fadeOut = () => {
        if (!introScreen.classList.contains('hidden')) {
            introScreen.classList.add('hidden');
            setTimeout(() => introScreen.remove(), 1250);
        }
    };
    
    setTimeout(fadeOut, 3500);
    introScreen.addEventListener('click', fadeOut);
}

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
});

/* ============================================================
   CURSOR TRAIL — HEARTS & STARS
   ============================================================ */
(function () {
    const SYMBOLS = ['♥', '✦', '✧', '★', '♡', '✿', '·'];
    const COLORS = ['#f5c518', '#93c5fd', '#fde68a', '#ffffff', '#3b82f6'];
    let lastTrail = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTrail < 60) return; // throttle: 1 particle per 60ms
        lastTrail = now;

        const el = document.createElement('span');
        el.className = 'cursor-particle';
        el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        el.style.left = e.clientX + 'px';
        el.style.top = e.clientY + 'px';
        el.style.fontSize = (10 + Math.random() * 10) + 'px';
        el.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1150);
    });
})();

/* ============================================================
   GALLERY CARD — HOVER HEARTS BURST
   ============================================================ */
(function () {
    const HEART_SYMBOLS = ['♥', '♡', '✦', '✿'];
    document.querySelectorAll('.gallery-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    const rect = card.getBoundingClientRect();
                    const h = document.createElement('span');
                    h.className = 'hover-heart';
                    h.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];
                    h.style.left = (rect.left + 20 + Math.random() * (rect.width - 40)) + 'px';
                    h.style.top = (rect.top + rect.height * 0.6) + 'px';
                    h.style.fontSize = (12 + Math.random() * 12) + 'px';
                    h.style.color = Math.random() > 0.5 ? '#f5c518' : '#93c5fd';
                    h.style.animationDuration = (1.1 + Math.random() * 0.6) + 's';
                    document.body.appendChild(h);
                    setTimeout(() => h.remove(), 2000);
                }, i * 100);
            }
        });
    });
})();

/* ============================================================
   HERO NAME — PERIODIC SPARKLE BURST
   ============================================================ */
(function () {
    const nameEl = document.getElementById('kamikun-name');
    if (!nameEl) return;

    const SPARK = ['✦', '✧', '★', '·', '✿'];

    function spawnSparkle() {
        const rect = nameEl.getBoundingClientRect();
        const el = document.createElement('span');
        el.className = 'name-sparkle';
        el.textContent = SPARK[Math.floor(Math.random() * SPARK.length)];
        el.style.left = (rect.left + Math.random() * rect.width) + 'px';
        el.style.top = (rect.top + Math.random() * rect.height) + 'px';
        el.style.fontSize = (10 + Math.random() * 14) + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 950);
    }

    // Burst every 2.5 seconds: 3 sparkles in quick succession
    setInterval(() => {
        for (let i = 0; i < 3; i++) {
            setTimeout(spawnSparkle, i * 120);
        }
    }, 2500);
})();

/* ============================================================
   LETTER SECTION — AMBIENT FLOATING HEARTS
   ============================================================ */
(function () {
    const letterWrap = document.querySelector('.letter-wrap');
    if (!letterWrap) return;

    const HEARTS = ['♥', '♡', '✦'];
    let letterHeartInterval = null;

    const letterHeartObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting && !letterHeartInterval) {
                letterHeartInterval = setInterval(() => {
                    const h = document.createElement('span');
                    h.className = 'letter-heart';
                    h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
                    h.style.left = (5 + Math.random() * 90) + '%';
                    h.style.bottom = '-10px';
                    h.style.fontSize = (12 + Math.random() * 10) + 'px';
                    h.style.color = Math.random() > 0.6 ? '#1a3a8f' : 'rgba(147,197,253,0.4)';
                    h.style.animationDuration = (3 + Math.random() * 3) + 's';
                    letterWrap.appendChild(h);
                    setTimeout(() => h.remove(), 6000);
                }, 1200);
            } else if (!e.isIntersecting && letterHeartInterval) {
                clearInterval(letterHeartInterval);
                letterHeartInterval = null;
            }
        });
    }, { threshold: 0.2 });

    letterHeartObs.observe(letterWrap);
})();

/* ============================================================
   AMBIENT MUSIC PLAYER (Web Audio API — no file needed)
   ============================================================ */
(function () {
    const musicBtn = document.getElementById('music-toggle');
    if (!musicBtn) return;

    let audioCtx = null;
    let isPlaying = false;
    let melodyTimer = null;
    let noteIndex = 0;

    // Gentle C-major pentatonic arpeggio
    const NOTES = [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 261.63, 329.63];

    function getCtx() {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        return audioCtx;
    }

    function playNote(freq) {
        const ctx = getCtx();
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const reverb = ctx.createConvolver(); // we'll skip real reverb, just use gain
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.10, ctx.currentTime + 0.08);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.95);
    }

    function startMusic() {
        getCtx().resume();
        isPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.title = 'Pause music';
        playNote(NOTES[noteIndex % NOTES.length]);
        melodyTimer = setInterval(() => {
            noteIndex++;
            playNote(NOTES[noteIndex % NOTES.length]);
        }, 650);
    }

    function stopMusic() {
        clearInterval(melodyTimer);
        isPlaying = false;
        musicBtn.classList.remove('playing');
        musicBtn.title = 'Play ambient music';
    }

    musicBtn.addEventListener('click', () => {
        isPlaying ? stopMusic() : startMusic();
    });
})();

/* ============================================================
   PARALLAX — HERO CONTENT DRIFTS SLOWER ON SCROLL
   ============================================================ */
(function () {
    const heroContent = document.querySelector('.hero-content');
    const heroSection = document.getElementById('home');
    if (!heroContent || !heroSection) return;

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        const heroH = heroSection.offsetHeight;
        if (y < heroH) {
            heroContent.style.transform = `translateY(${y * 0.28}px)`;
        }
    }, { passive: true });
})();

/* ============================================================
   BIRTHDAY RIBBON — SHOW AFTER SCROLLING PAST HERO
   ============================================================ */
(function () {
    const ribbon = document.getElementById('bday-ribbon');
    if (!ribbon) return;
    const hero = document.getElementById('home');

    window.addEventListener('scroll', () => {
        const threshold = hero ? hero.offsetHeight * 0.6 : 200;
        ribbon.classList.toggle('visible', window.scrollY > threshold);
    }, { passive: true });
})();

/* ============================================================
   SIDE NAV DOTS — ACTIVE SECTION HIGHLIGHT
   ============================================================ */
(function () {
    const dots = Array.from(document.querySelectorAll('.side-dot'));
    const sections = dots.map(d => document.querySelector(d.getAttribute('href')));

    function updateDots() {
        const midY = window.scrollY + window.innerHeight * 0.45;
        let activeIdx = 0;
        sections.forEach((sec, i) => {
            if (sec && sec.offsetTop <= midY) activeIdx = i;
        });
        dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
    }

    window.addEventListener('scroll', updateDots, { passive: true });
    updateDots();
})();

/* ============================================================
   FLIP CARDS — TOUCH/CLICK TOGGLE ON MOBILE
   ============================================================ */
document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});

/* ============================================================
   COMPLIMENT WHEEL
   ============================================================ */
(function () {
    const COMPLIMENTS = [
        "Brilliant future doctor 🩺",
        "Creative content genius 🎬",
        "My absolute favorite person 💙",
        "The most beautiful soul ✨",
        "Real-life Hogwarts Head Girl 🧙‍♀️",
        "Money-making queen 💰",
        "The best laugh in the world 😂",
        "Abbott Elementary's biggest fan 📺",
        "Effortlessly stunning 👗",
        "The smartest person I know 🧠",
        "A heart of pure gold 💛",
        "My everyday magic 🌙",
        "Incredible taste in everything 🎵",
        "The reason I smile every day 😊",
        "Fiercely ambitious and unstoppable 🏆",
        "The warmest, kindest presence 🫂",
        "My perfect match 🧩",
        "Always knows exactly what to say 🎯",
        "Radiant from the inside out 🌟",
        "The best thing to ever happen to me 💌"
    ];
    const wheel = document.getElementById('wheel-element');
    const spinBtn = document.getElementById('spin-btn');
    const display = document.getElementById('compliment-display');

    if (!wheel || !spinBtn || !display) return;

    let currentRotation = 0;
    let isSpinning = false;
    let currentCompliment = "";

    function spawnGlitter() {
        const displayRect = display.getBoundingClientRect();

        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'glitter-particle';

                // Random position around the center of the display area
                const centerX = displayRect.left + displayRect.width / 2;
                const centerY = displayRect.top + displayRect.height / 2;

                particle.style.left = centerX + 'px';
                particle.style.top = centerY + 'px';

                // Random size
                const size = 3 + Math.random() * 6;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';

                // Random direction for animation
                const angle = Math.random() * Math.PI * 2;
                const distance = 50 + Math.random() * 100;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;

                particle.style.setProperty('--translate-end', `translate(${tx}px, ${ty}px)`);
                document.body.appendChild(particle);

                setTimeout(() => particle.remove(), 800);
            }, Math.random() * 200);
        }
    }

    spinBtn.addEventListener('click', () => {
        if (isSpinning) return;
        isSpinning = true;

        // Hide previous result
        display.classList.remove('show');
        spinBtn.disabled = true;

        // Calculate spin (3-5 extra full rotations + random segment)
        const extraSpins = 3 + Math.floor(Math.random() * 3);
        const segmentAngle = 360 / COMPLIMENTS.length;
        const randomSegmentIndex = Math.floor(Math.random() * COMPLIMENTS.length);

        // The pointer is at the top (0 degrees). 
        // We want the random segment to land at the top.
        const targetRotation = currentRotation + (extraSpins * 360) + (360 - (randomSegmentIndex * segmentAngle));

        wheel.style.transform = `rotate(${targetRotation}deg)`;
        currentRotation = targetRotation % 360;

        // When spin finishes
        setTimeout(() => {
            isSpinning = false;
            spinBtn.disabled = false;

            currentCompliment = COMPLIMENTS[randomSegmentIndex];
            display.textContent = currentCompliment;

            // Show result
            display.classList.add('show');

            // Fire glitter explosion
            spawnGlitter();

        }, 4000); // Matches CSS transition time
    });
})();

/* ============================================================
   FINANCIAL SECTION: PIGGY BANK & FLOATING BILLS
   ============================================================ */
(function () {
    // 1. Piggy Bank Interaction
    let currentWealth = 0;
    const maxWealth = 1000000;
    const piggyBank = document.getElementById('piggy-bank');
    const netWorthFill = document.getElementById('net-worth-fill');
    const netWorthText = document.getElementById('net-worth-text');
    const financeSection = document.getElementById('finance');

    if (piggyBank && netWorthFill && netWorthText) {
        piggyBank.addEventListener('click', (e) => {
            // Bounce anim
            piggyBank.classList.remove('bounce');
            void piggyBank.offsetWidth; // trigger reflow
            piggyBank.classList.add('bounce');

            // Floating Heart
            const heart = document.createElement('div');
            heart.className = 'piggy-heart';
            heart.textContent = ['💖', '💰', '✨'][Math.floor(Math.random() * 3)];

            // Position relative to piggy bank
            const rect = piggyBank.getBoundingClientRect();
            // Append to body, position fixed based on rect
            heart.style.position = 'fixed';
            heart.style.left = (rect.left + rect.width / 2) + (Math.random() * 40 - 20) + 'px';
            heart.style.top = (rect.top - 20) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.transition = 'all 1s ease-out';
            document.body.appendChild(heart);
            
            // Trigger animation
            setTimeout(() => {
                heart.style.transform = 'translateY(-100px) scale(1.5)';
                heart.style.opacity = '0';
            }, 10);
            
            setTimeout(() => heart.remove(), 1000);

            // Increment Wealth
            if (currentWealth < maxWealth) {
                currentWealth += 150000; // takes about 7 clicks
                if (currentWealth > maxWealth) currentWealth = maxWealth;

                const percentage = (currentWealth / maxWealth) * 100;
                netWorthFill.style.width = percentage + '%';

                if (currentWealth >= maxWealth) {
                    netWorthText.innerHTML = 'PRICELESS 💖';
                    netWorthText.classList.add('priceless');
                } else {
                    netWorthText.textContent = '$' + currentWealth.toLocaleString();
                }
            }
        });
    }

    // 2. Floating Bills Interaction
    const billsContainer = document.getElementById('bills-container');
    const popup = document.getElementById('bill-popup');
    const popupText = document.getElementById('bill-popup-text');
    const popupClose = document.getElementById('bill-popup-close');

    const MONEY_MESSAGES = [
        "You're my greatest investment. 📈",
        "Worth more than all the gold in the world. ✨",
        "Compound interest has nothing on my love for you. 💖",
        "My favorite asset is your smile. 😊",
        "You make me feel rich in happiness. 🏦",
        "With you, every day feels like hitting the jackpot. 🎰",
        "Your hugs are the only currency I need. 🪙",
        "I'd short everything to go long on us. 📈"
    ];

    if (billsContainer && popup && popupClose) {
        // Spawn a bill every 2.5 seconds if finance section is visible
        const billObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startBills();
                } else {
                    stopBills();
                }
            });
        }, { threshold: 0.1 });

        if (financeSection) billObserver.observe(financeSection);

        let billInterval;

        function startBills() {
            if (billInterval) return;
            // Immediate first spawn
            spawnBill();
            billInterval = setInterval(spawnBill, 3500);
        }

        function stopBills() {
            clearInterval(billInterval);
            billInterval = null;
        }

        function spawnBill() {
            const bill = document.createElement('div');
            bill.className = 'floating-bill';
            bill.textContent = '💵';

            // Random horizontal position within viewport width
            const leftPos = 10 + Math.random() * 80;
            bill.style.left = leftPos + '%';

            // Random descent duration
            const duration = 12 + Math.random() * 6;
            bill.style.animationDuration = duration + 's';

            bill.addEventListener('click', () => {
                // Remove bill
                bill.style.transform = 'scale(0)';
                setTimeout(() => bill.remove(), 300);

                // Show random message
                const msg = MONEY_MESSAGES[Math.floor(Math.random() * MONEY_MESSAGES.length)];
                popupText.textContent = msg;
                popup.classList.add('show');
            });

            billsContainer.appendChild(bill);

            // Cleanup after animation completes
            setTimeout(() => {
                if (billsContainer.contains(bill)) bill.remove();
            }, duration * 1000 + 1000);
        }

        popupClose.addEventListener('click', () => {
            popup.classList.remove('show');
        });
    }
})();

/* ============================================================
   INTERACTIVE CAKE SECTION
   ============================================================ */
(function () {
    const CANDLE_REASONS = [
        "Your contagious laugh 😂",
        "Your brilliant mind 🧠",
        "The way you care for others 🫂",
        "Your flawless style 👗",
        "Your dedication to medicine 🩺",
        "Your perfect music taste 🎵",
        "Your hidden humor 🤭",
        "How you handle pressure 💎",
        "Your ambitious spirit 🏆",
        "Your warm, kind heart 💛",
        "The way you light up a room ✨",
        "Your loyalty to your people 🤝",
        "Your Abbott Elementary commentary 📺",
        "Your Harry Potter expertise 🪄",
        "Your ability to make anywhere feel like home 🏡",
        "Your drive for success 💰",
        "The way you listen. Truly listen 👂",
        "Your effortless beauty 🌟",
        "Your incredible resilience 💪",
        "Because you are exactly who you are. 💙"
    ];

    const candlesContainer = document.getElementById('candles-container');
    const sliceBtn = document.getElementById('slice-btn');
    const cake = document.getElementById('birthday-cake');
    const wishMessage = document.getElementById('wish-message');

    const modal = document.getElementById('candle-modal');
    const modalClose = document.getElementById('candle-close');
    const modalTitle = document.getElementById('candle-title');
    const modalText = document.getElementById('candle-text');

    if (!candlesContainer || !sliceBtn) return;

    let extinguishedCount = 0;

    // Create 20 candles in a circle
    const numCandles = 20;
    const radiusX = 100; 
    const radiusY = 38; 

    for (let i = 0; i < numCandles; i++) {
        const candle = document.createElement('div');
        candle.className = 'candle';

        const angle = (i / numCandles) * Math.PI * 2;
        const x = Math.cos(angle) * radiusX;
        const y = Math.sin(angle) * radiusY;

        candle.style.left = `calc(50% + ${x}px - 4px)`;
        candle.style.top = `calc(50% + ${y}px - 30px)`;
        candle.style.zIndex = Math.floor(y + 100);

        const flame = document.createElement('div');
        flame.className = 'flame';
        flame.style.animationDelay = `${Math.random() * 0.5}s`;
        candle.appendChild(flame);

        candle.addEventListener('click', () => {
            if (!candle.classList.contains('extinguished')) {
                candle.classList.add('extinguished');
                extinguishedCount++;

                modalTitle.textContent = `Memory #${i + 1} of 20`;
                modalText.textContent = CANDLE_REASONS[i];
                modal.classList.add('show');

                sliceBtn.classList.add('active');
                sliceBtn.textContent = `Make a Wish & Cut the Cake 🔪 (${extinguishedCount}/20)`;
                
                if (extinguishedCount === 20) {
                    sliceBtn.innerHTML = "✨ All Wishes Ready! Cut the Cake ✨";
                    sliceBtn.style.background = "var(--gold)";
                    sliceBtn.style.color = "var(--navy)";
                }
            }
        });

        candlesContainer.appendChild(candle);
    }

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }

    sliceBtn.addEventListener('click', () => {
        if (!sliceBtn.classList.contains('active')) {
            alert("Click some candles first to make your wishes! ✨");
            return;
        }

        cake.classList.add('cut-open');
        sliceBtn.style.display = 'none';

        if (typeof confetti === 'function') {
            confetti({
                particleCount: 200,
                spread: 90,
                origin: { y: 0.7 },
                colors: ['#60a5fa', '#2563eb', '#facc15', '#ffffff']
            });
        }

        setTimeout(() => {
            wishMessage.classList.add('show');
            // Final burst
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 100,
                    startVelocity: 30,
                    spread: 360,
                    origin: { y: 0.5 }
                });
            }
        }, 800);
    });
})();

/* ============================================================
   FLOATING LANTERNS SECTION
   ============================================================ */
(function () {
    const WISHES = [
        "Pass all your exams 📚",
        "Hit 100K followers 📱",
        "Travel somewhere new ✈️",
        "Eat amazing food 🍜",
        "Laugh until you cry 😂",
        "Feel loved every single day 💖"
    ];

    const container = document.getElementById('lanterns-container');
    const counterDisplay = document.getElementById('lantern-counter');

    if (!container || !counterDisplay) return;

    let releasedCount = 0;
    const totalLanterns = WISHES.length;

    // Distribute lanterns evenly across the width
    WISHES.forEach((wishText, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'lantern-wrapper';

        // Calculate position: evenly spaced with some random offset
        const basePosition = (index / (totalLanterns - 1)) * 80 + 10; // 10% to 90%
        const randomOffset = (Math.random() * 6) - 3;
        wrapper.style.left = `${basePosition + randomOffset}%`;

        // Random bottom offset to make them look staggerd on the ground
        wrapper.style.bottom = `${10 + Math.random() * 20}px`;

        const body = document.createElement('div');
        body.className = 'lantern-body';

        const flame = document.createElement('div');
        flame.className = 'lantern-flame';

        const tassel = document.createElement('div');
        tassel.className = 'lantern-tassel';

        const wish = document.createElement('div');
        wish.className = 'lantern-wish-text';
        wish.textContent = wishText;

        body.appendChild(flame);
        wrapper.appendChild(wish);
        wrapper.appendChild(body);
        wrapper.appendChild(tassel);

        wrapper.addEventListener('click', function () {
            if (this.classList.contains('released')) return;

            this.classList.add('released');

            // Randomize float duration between 8s and 14s
            const duration = 8 + Math.random() * 6;
            this.style.setProperty('--duration', `${duration}s`);

            releasedCount++;
            counterDisplay.textContent = `Wishes Sent: ${releasedCount} / ${totalLanterns}`;

            if (releasedCount === totalLanterns) {
                counterDisplay.classList.add('complete');
                counterDisplay.textContent = "All wishes sent to the stars ✨";
            }
        });

        container.appendChild(wrapper);
    });
})();

/* ============================================================
   STAR CONSTELLATION SECTION (REBUILT)
   ============================================================ */
(function() {
    const area = document.getElementById('constellation-area');
    const svg = document.getElementById('constellation-svg');
    const message = document.getElementById('constellation-message');
    const resetBtn = document.getElementById('reset-stars-btn');
    const hint = document.getElementById('stars-hint');

    if (!area || !svg) return;

    // Fixed heart-ish shape coordinates (percent based)
    const STAR_COORDS = [
        { x: 50, y: 70 }, // Bottom point
        { x: 25, y: 45 }, // Left curve start
        { x: 30, y: 25 }, // Top left peak
        { x: 50, y: 35 }, // Center dip
        { x: 70, y: 25 }, // Top right peak
        { x: 75, y: 45 }, // Right curve start
        { x: 50, y: 70 }  // Back to bottom (to close heart)
    ];

    let currentStep = 0;
    let stars = [];

    function initConstellation() {
        // Clear previous
        area.querySelectorAll('.constellation-star').forEach(s => s.remove());
        svg.innerHTML = '';
        currentStep = 0;
        message.classList.remove('revealed');
        resetBtn.classList.remove('visible');
        hint.textContent = "Click the glowing star to begin...";
        hint.style.opacity = "1";

        // Create stars
        STAR_COORDS.forEach((coord, i) => {
            // No duplicate star for the closing point visually, but we use it for logic
            if (i === STAR_COORDS.length - 1) return;

            const star = document.createElement('div');
            star.className = 'constellation-star hidden';
            star.style.left = coord.x + '%';
            star.style.top = coord.y + '%';
            star.dataset.index = i;

            if (i === 0) star.classList.add('next');

            star.addEventListener('click', () => handleStarClick(i));
            area.appendChild(star);
            stars[i] = star;
        });
    }

    function handleStarClick(index) {
        if (index !== currentStep) return;

        const star = stars[index];
        star.classList.remove('hidden', 'next');
        star.classList.add('active');

        // Draw line if not the first star
        if (currentStep > 0) {
            drawLine(STAR_COORDS[currentStep - 1], STAR_COORDS[currentStep]);
        }

        currentStep++;

        // Handle the closing line for the heart
        if (currentStep === STAR_COORDS.length - 1) {
             // Delay the closing line a bit
             setTimeout(() => {
                drawLine(STAR_COORDS[currentStep - 1], STAR_COORDS[currentStep]);
                revealFinal();
             }, 500);
        } else {
            // Mark next star
            const nextStar = stars[currentStep];
            if (nextStar) {
                nextStar.classList.add('next');
                nextStar.classList.remove('hidden');
                hint.textContent = "Great! Continue the pattern...";
            }
        }
    }

    function drawLine(p1, p2) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", p1.x + "%");
        line.setAttribute("y1", p1.y + "%");
        line.setAttribute("x2", p2.x + "%");
        line.setAttribute("y2", p2.y + "%");
        svg.appendChild(line);
    }

    function revealFinal() {
        message.classList.add('revealed');
        resetBtn.classList.add('visible');
        hint.style.opacity = "0";

        // Celebration Confetti
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#3b82f6', '#facc15', '#ffffff']
            });
        }
    }

    resetBtn.addEventListener('click', initConstellation);

    // Run on init
    initConstellation();
})();

/* ============================================================
   NATHALIA ROJAS — script.js (Vanilla JS, sin jQuery)
   ============================================================ */

'use strict';

/* ── 1. CURSOR GLOW ── */
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top  = e.clientY + 'px';
  });
}

/* ── 2. NAV SCROLL EFFECT ── */
const mainNav = document.getElementById('mainNav');
if (mainNav) {
  window.addEventListener('scroll', () => {
    mainNav.classList.toggle('scrolled', window.scrollY > 60);
  });
}

/* ── 3. SCROLL REVEAL ── */
const revealEls = document.querySelectorAll(
  '.reveal-up, .reveal-left, .reveal-right'
);
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach((el) => revealObserver.observe(el));

/* ── 4. SKILL BARS ── */
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const val = entry.target.getAttribute('data-value') || '0';
      entry.target.style.width = val + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach((el) => skillObserver.observe(el));

/* ── 5. STATS COUNTER ── */
function animateCounter(el, target, duration = 1600) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + (el.dataset.suffix || '');
  };
  requestAnimationFrame(update);
}

const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.getAttribute('data-target'), 10) || 0;
      animateCounter(entry.target, target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach((el) => statsObserver.observe(el));

/* ── 6. HERO PARTICLES ── */
const heroParticles = document.getElementById('heroParticles');
if (heroParticles) {
  const colors = ['#ff4f81', '#ff9f45', '#ffb3c6', '#ffd0a0', '#ff7fab'];
  const count  = 28;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    const size   = Math.random() * 6 + 3;
    const color  = colors[Math.floor(Math.random() * colors.length)];
    const left   = Math.random() * 100;
    const delay  = Math.random() * 8;
    const dur    = Math.random() * 10 + 8;
    const opacity = Math.random() * 0.35 + 0.1;

    Object.assign(p.style, {
      position: 'absolute',
      left: left + '%',
      bottom: '-10px',
      width:  size + 'px',
      height: size + 'px',
      borderRadius: '50%',
      background: color,
      opacity: opacity,
      animation: `particleRise ${dur}s ${delay}s ease-in infinite`,
      pointerEvents: 'none',
    });
    heroParticles.appendChild(p);
  }

  // inject keyframes once
  if (!document.getElementById('particleKeyframes')) {
    const style = document.createElement('style');
    style.id = 'particleKeyframes';
    style.textContent = `
      @keyframes particleRise {
        0%   { transform: translateY(0) scale(1);   opacity: var(--op, 0.2); }
        50%  { opacity: 0.3; }
        100% { transform: translateY(-110vh) scale(0.4); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ── 7. SMOOTH SCROLL for nav links ── */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72; // nav height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });

      // close mobile nav if open
      const navMenu = document.getElementById('navMenu');
      if (navMenu && navMenu.classList.contains('show')) {
        const toggler = document.querySelector('.navbar-toggler');
        if (toggler) toggler.click();
      }
    }
  });
});

/* ── 8. ACTIVE NAV LINK on scroll ── */
const sections  = document.querySelectorAll('section[id], header[id], footer[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active-link');
        }
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach((s) => activeObserver.observe(s));

/* ── 9. CARD HOVER TILT (sutil) ── */
document.querySelectorAll('.value-card, .stack-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease, box-shadow 0.3s ease';
  });
});

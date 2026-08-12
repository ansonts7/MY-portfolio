/* ============================================
   SCRIPT.JS  –  Anson T S Portfolio
   ============================================ */

// ── Footer year ──────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Header scroll shadow ──────────────────────
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── Mobile nav toggle ─────────────────────────
const navToggle = document.getElementById('navToggle');
const mainNav   = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Close nav on outside click
document.addEventListener('click', e => {
  if (!header.contains(e.target)) {
    mainNav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// ── Active nav link on scroll ─────────────────
const sections = document.querySelectorAll('main section[id]');
const navLinks  = document.querySelectorAll('.main-nav a');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

// ── Scroll reveal with stagger ────────────────
//   Adds data-reveal & data-delay to elements,
//   then observes them for viewport entry.

const revealGroups = [
  // About
  { sel: '.about-lead',         reveal: 'left'  },
  { sel: '.about-body',         reveal: 'right' },
  // Education – stagger each item
  { sel: '.timeline-item',      reveal: 'up',   stagger: true },
  // Projects – stagger each card
  { sel: '.case-card',          reveal: 'up',   stagger: true },
  // Skills
  { sel: '.skill-group',        reveal: 'up',   stagger: true },
  { sel: '.certs-panel',        reveal: 'right' },
  // Contact
  { sel: '.contact-intro',      reveal: 'left'  },
  { sel: '.contact-card',       reveal: 'right', stagger: true },
  // Section tags & titles
  { sel: '.section-tag',        reveal: 'up'    },
  { sel: '.section-title',      reveal: 'up'    },
];

revealGroups.forEach(({ sel, reveal, stagger }) => {
  document.querySelectorAll(sel).forEach((el, i) => {
    // Map direction → data-reveal value
    const dir = reveal === 'up' ? '' : reveal;   // '' → default fadeUp
    el.setAttribute('data-reveal', dir);
    if (stagger) {
      const delay = Math.min(i * 120, 600);       // cap at 600ms
      el.setAttribute('data-delay', String(delay));
    }
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ── Typing effect for hero tagline ───────────
const tagline = document.querySelector('.hero-tagline');
if (tagline) {
  const full = tagline.textContent.trim();
  tagline.textContent = '';
  tagline.style.opacity = '1';   // override animation — we control it

  let i = 0;
  const speed = 28; // ms per char
  const startDelay = 900; // wait for hero entrance animation

  function typeChar() {
    if (i < full.length) {
      tagline.textContent += full[i++];
      setTimeout(typeChar, speed);
    }
  }
  setTimeout(typeChar, startDelay);
}

// ── Subtle parallax on hero title ─────────────
const heroTitle = document.querySelector('.hero-title');
if (heroTitle && window.matchMedia('(min-width: 769px)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroTitle.style.transform = `translateY(${y * 0.18}px)`;
    heroTitle.style.opacity   = Math.max(0, 1 - y / 500);
  }, { passive: true });
}

// ── Smooth card tilt on mouse move ────────────
document.querySelectorAll('.case-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width  / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-4px) rotateX(${-dy * 2.5}deg) rotateY(${dx * 2.5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── Contact card tilt ─────────────────────────
document.querySelectorAll('.contact-card:not(.contact-card--static)').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const dx   = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
    const dy   = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
    card.style.transform = `translateX(8px) rotateX(${-dy * 3}deg) rotateY(${dx * 3}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

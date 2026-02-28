/* =========================================
   PORTFOLIO SCRIPT.JS
   Animations, interactions & effects
   ========================================= */

// ── TYPEWRITER EFFECT ────────────────────
const roles = [
  'Frontend Developer',
  'IT Student @ KSRCT',
  'RPA Enthusiast',
  'Java Programmer',
  'Web Developer',
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  if (!typedEl) return;
  const current = roles[roleIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(type, delay);
}

// Start typing after a short delay
setTimeout(type, 800);


// ── NAVBAR: SCROLL STYLE + ACTIVE LINK ───
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a:not(.btn)');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  // Scroll style
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlight
  let currentSection = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      currentSection = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();


// ── HAMBURGER MENU ────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');

  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

function closeMenu() {
  mobileMenu.classList.remove('open');
  const spans = hamburger.querySelectorAll('span');
  spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}


// ── SCROLL REVEAL ─────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));


// ── CONTACT FORM ──────────────────────────
function handleFormSubmit(e) {
  e.preventDefault();
  const label = document.getElementById('send-label');
  const btn = e.target.querySelector('button[type="submit"]');

  btn.disabled = true;
  label.textContent = 'Sending…';

  setTimeout(() => {
    label.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #059669, #10b981)';

    // Reset form
    e.target.reset();

    setTimeout(() => {
      label.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1200);
}


// ── SMOOTH SCROLL ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// ── CURSOR GLOW TRAIL (desktop only) ─────
if (window.innerWidth > 900) {
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    width: 320px; height: 320px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    background: radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%);
    transition: left 0.18s ease-out, top 0.18s ease-out;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(trail);

  document.addEventListener('mousemove', (e) => {
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
  });
}


// ── CARD TILT EFFECT ─────────────────────
document.querySelectorAll('.glass-card').forEach(card => {
  // Skip tilt for the certificate hover card
  if (card.classList.contains('cert-hover-card')) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -5;
    const rotY = ((x - centerX) / centerX) * 5;
    card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ── NUMBER COUNT-UP ANIMATION ─────────────
function animateNumber(el) {
  const target = parseFloat(el.textContent);
  const isDecimal = el.textContent.includes('.');
  const duration = 1200;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = isDecimal ? current.toFixed(2) : Math.floor(current) + '+';
  }, step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.number, .stat-number');
      nums.forEach(n => {
        if (!n.dataset.animated) {
          n.dataset.animated = 'true';
          animateNumber(n);
        }
      });
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.about-stats, .hero-stat').forEach(el => {
  counterObserver.observe(el);
});

/* Queen Nail Alanya – Main JS */
'use strict';

// ─── Page Loader ──────────────────────────────────────────────────────────
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
    // Trigger hero animations
    document.querySelector('.hero').classList.add('hero-loaded');
  }, 900);
});

// ─── Navbar Scroll Behaviour ──────────────────────────────────────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = y;
}, { passive: true });

// ─── Mobile Menu ──────────────────────────────────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const mobileMenu  = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

function openMenu() {
  mobileMenu.classList.add('open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  menuToggle.classList.add('active');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  menuToggle.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});

mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

// Close on backdrop click
mobileMenu.querySelector('.mobile-menu-bg').addEventListener('click', closeMenu);

// ESC key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
});

// ─── Scroll Reveal (IntersectionObserver) ────────────────────────────────
const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObs.observe(el));

// ─── Smooth Scroll for Anchor Links ──────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── Gallery Lightbox ────────────────────────────────────────────────────
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox     = document.getElementById('lightbox');
const lbImg        = document.getElementById('lbImg');
const lbClose      = document.getElementById('lbClose');
const lbPrev       = document.getElementById('lbPrev');
const lbNext       = document.getElementById('lbNext');
const lbBackdrop   = document.getElementById('lbBackdrop');

let currentLbIndex = 0;

const galleryImages = Array.from(galleryItems).map(item => ({
  src: item.querySelector('img').src,
  alt: item.querySelector('img').alt,
}));

function openLightbox(index) {
  currentLbIndex = index;
  lbImg.src = galleryImages[index].src;
  lbImg.alt = galleryImages[index].alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lbClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function prevImage() {
  currentLbIndex = (currentLbIndex - 1 + galleryImages.length) % galleryImages.length;
  lbImg.style.opacity = '0';
  setTimeout(() => {
    lbImg.src = galleryImages[currentLbIndex].src;
    lbImg.alt = galleryImages[currentLbIndex].alt;
    lbImg.style.opacity = '1';
  }, 200);
}

function nextImage() {
  currentLbIndex = (currentLbIndex + 1) % galleryImages.length;
  lbImg.style.opacity = '0';
  setTimeout(() => {
    lbImg.src = galleryImages[currentLbIndex].src;
    lbImg.alt = galleryImages[currentLbIndex].alt;
    lbImg.style.opacity = '1';
  }, 200);
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); }
  });
});

lbImg.style.transition = 'opacity .2s ease';
lbClose.addEventListener('click', closeLightbox);
lbBackdrop.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', prevImage);
lbNext.addEventListener('click', nextImage);

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   prevImage();
  if (e.key === 'ArrowRight')  nextImage();
});

// Touch swipe in lightbox
let lbTouchX = 0;
lightbox.addEventListener('touchstart', e => { lbTouchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
  const diff = lbTouchX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? nextImage() : prevImage();
}, { passive: true });

// ─── Reviews Carousel ────────────────────────────────────────────────────
const track    = document.getElementById('reviewsTrack');
const prevBtn  = document.getElementById('prevReview');
const nextBtn  = document.getElementById('nextReview');
const dotsWrap = document.getElementById('revDots');

let revIndex   = 0;
let revPerView = getRevPerView();
let autoTimer  = null;

function getRevPerView() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640)  return 2;
  return 1;
}

function getTotalSlides() {
  return Math.ceil(track.children.length / revPerView);
}

function buildDots() {
  dotsWrap.innerHTML = '';
  const total = getTotalSlides();
  for (let i = 0; i < total; i++) {
    const btn = document.createElement('button');
    btn.className = 'rev-dot' + (i === revIndex ? ' active' : '');
    btn.setAttribute('aria-label', `Go to slide ${i + 1}`);
    btn.setAttribute('role', 'tab');
    btn.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(btn);
  }
}

function updateCarousel() {
  const cardWidth = track.children[0].getBoundingClientRect().width;
  const gap = 20;
  track.style.transform = `translateX(-${revIndex * (cardWidth + gap)}px)`;
  document.querySelectorAll('.rev-dot').forEach((d, i) => {
    d.classList.toggle('active', i === revIndex);
  });
}

function goToSlide(i) {
  const max = getTotalSlides() - 1;
  revIndex = Math.max(0, Math.min(i, max));
  updateCarousel();
}

prevBtn.addEventListener('click', () => {
  revIndex = revIndex === 0 ? getTotalSlides() - 1 : revIndex - 1;
  updateCarousel();
  resetAutoplay();
});
nextBtn.addEventListener('click', () => {
  revIndex = (revIndex + 1) % getTotalSlides();
  updateCarousel();
  resetAutoplay();
});

function startAutoplay() {
  autoTimer = setInterval(() => {
    revIndex = (revIndex + 1) % getTotalSlides();
    updateCarousel();
  }, 5000);
}

function resetAutoplay() {
  clearInterval(autoTimer);
  startAutoplay();
}

// Touch swipe
let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? nextBtn.click() : prevBtn.click();
  }
}, { passive: true });

window.addEventListener('resize', () => {
  revPerView = getRevPerView();
  revIndex   = 0;
  buildDots();
  updateCarousel();
});

buildDots();
updateCarousel();
startAutoplay();

// ─── Parallax (hero + reviews bg) ────────────────────────────────────────
const heroImg = document.querySelector('.hero-img');

window.addEventListener('scroll', () => {
  if (!heroImg) return;
  const y = window.scrollY;
  heroImg.style.transform = `scale(1) translateY(${y * 0.25}px)`;
}, { passive: true });

// ─── Navbar active link highlight ────────────────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: `-${navbar.offsetHeight + 20}px 0px -60% 0px` });

sections.forEach(sec => sectionObs.observe(sec));

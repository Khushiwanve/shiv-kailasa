/* ============================================================
   SHIV KAILASA — LUXURY REAL ESTATE
   script.js
   Vanilla JS — No frameworks, no libraries
   ============================================================ */

'use strict';

/* ── DOM REFERENCES ───────────────────────────────────────── */
const navbar      = document.getElementById('navbar');
const hamburger   = document.getElementById('hamburger');
const navMenu     = document.getElementById('navMenu');
const navLinks    = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTop');
const yearSpan    = document.getElementById('year');
const contactForm = document.getElementById('contactForm');
const revealEls   = document.querySelectorAll('[data-reveal]');
const sections    = document.querySelectorAll('section[id]');

/* ── YEAR ─────────────────────────────────────────────────── */
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

/* ── NAVBAR SCROLL BEHAVIOUR ──────────────────────────────── */
function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

/* ── SCROLL-TO-TOP BUTTON ─────────────────────────────────── */
function handleScrollTopVisibility() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── ACTIVE NAV LINK (SCROLL SPY) ────────────────────────── */
function handleScrollSpy() {
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop    = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId     = section.getAttribute('id');
    const matchingLink  = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (matchingLink) {
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        matchingLink.classList.add('active');
      }
    }
  });
}

/* ── UNIFIED SCROLL HANDLER ───────────────────────────────── */
function onScroll() {
  handleNavbarScroll();
  handleScrollTopVisibility();
  handleScrollSpy();
}

window.addEventListener('scroll', onScroll, { passive: true });

// Run once on load
handleNavbarScroll();
handleScrollTopVisibility();

/* ── MOBILE HAMBURGER MENU ────────────────────────────────── */
hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen.toString());
  // Prevent body scroll when menu is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close menu on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (
    navMenu.classList.contains('open') &&
    !navMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* ── SCROLL REVEAL (INTERSECTION OBSERVER) ────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling elements slightly
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.querySelectorAll('[data-reveal]'))
          : [];
        const index = siblings.indexOf(entry.target);
        const delay = Math.min(index * 80, 320); // max 320ms stagger

        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ── SMOOTH SCROLL FOR ANCHOR LINKS ──────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const navHeight = navbar.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

/* ── FORM VALIDATION & SUBMISSION ─────────────────────────── */
function validateField(input) {
  const id    = input.id;
  const value = input.value.trim();
  const errorEl = document.getElementById(`${id}-error`);

  if (!errorEl) return true;

  // Clear previous error
  errorEl.textContent = '';
  input.style.borderColor = '';

  if (input.required && value === '') {
    errorEl.textContent = 'This field is required.';
    input.style.borderColor = '#E07070';
    return false;
  }

  if (id === 'phone') {
    const phoneRegex = /^[\+]?[\d\s\-\(\)]{8,15}$/;
    if (!phoneRegex.test(value)) {
      errorEl.textContent = 'Please enter a valid phone number.';
      input.style.borderColor = '#E07070';
      return false;
    }
  }

  return true;
}

if (contactForm) {
  // Real-time validation on blur
  contactForm.querySelectorAll('input[required]').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.style.borderColor === 'rgb(224, 112, 112)') {
        validateField(input);
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput  = document.getElementById('fullName');
    const phoneInput = document.getElementById('phone');
    const unitSelect = document.getElementById('unit');
    const msgArea    = document.getElementById('message');

    const isNameValid  = validateField(nameInput);
    const isPhoneValid = validateField(phoneInput);

    if (!isNameValid || !isPhoneValid) return;

    // Collect values
    const name    = nameInput.value.trim();
    const phone   = phoneInput.value.trim();
    const unit    = unitSelect.value || 'Not specified';
    const message = msgArea.value.trim() || 'No message';

    // Build WhatsApp message
    const waNumber  = '917972096750'; // ← REPLACE with actual WhatsApp number
    const waMessage = encodeURIComponent(
      `Hello, I am interested in Shiv Kailasa.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Unit Preference: ${unit}\n` +
      `Message: ${message}\n\n` +
      `Please share project details and site visit availability.`
    );

    // Open WhatsApp
    window.open(`https://wa.me/${waNumber}?text=${waMessage}`, '_blank');

    // Show success state
    showFormSuccess();

    // Reset form after short delay
    setTimeout(() => {
      contactForm.reset();
    }, 2000);
  });
}

function showFormSuccess() {
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  if (!submitBtn) return;

  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '✓ Enquiry Sent — Opening WhatsApp';
  submitBtn.style.background = '#5A9E7A';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.innerHTML = originalText;
    submitBtn.style.background = '';
    submitBtn.disabled = false;
  }, 4000);
}

/* ── GALLERY: SIMPLE LIGHTBOX HINT ───────────────────────── */
/* When you add real images, enable this block for a lightbox effect:

const galleryItems = document.querySelectorAll('.gallery__item');
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img) return;

    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close" aria-label="Close">✕</button>
        <img src="${img.src}" alt="${img.alt}" />
      </div>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    overlay.addEventListener('click', (e) => {
      if (!e.target.closest('.lightbox-content img')) {
        overlay.remove();
        document.body.style.overflow = '';
      }
    });
  });
});

// Add these styles for the lightbox:
// .lightbox-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.92); z-index:2000; display:flex; align-items:center; justify-content:center; }
// .lightbox-content { position:relative; max-width:90vw; max-height:90vh; }
// .lightbox-content img { max-width:100%; max-height:90vh; border-radius:4px; }
// .lightbox-close { position:absolute; top:-40px; right:0; background:none; border:none; color:#fff; font-size:1.5rem; cursor:pointer; }
*/

/* ── PROPERTY CARDS: TILT HOVER (SUBTLE) ─────────────────── */
function addCardTilt() {
  const cards = document.querySelectorAll('.property-card, .amenity-card, .testimonial-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = (e.clientX - rect.left) / rect.width  - 0.5; // -0.5 to 0.5
      const y      = (e.clientY - rect.top)  / rect.height - 0.5;
      const tiltX  = y * -4; // max 4deg
      const tiltY  = x *  4;

      card.style.transform = `translateY(-6px) perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Only enable tilt on devices with hover support (not touch)
if (window.matchMedia('(hover: hover)').matches) {
  addCardTilt();
}

/* ── COUNTER ANIMATION (for hero stats) ───────────────────── */
function animateCounter(el, end, duration) {
  const start     = 0;
  const startTime = performance.now();
  const isFloat   = String(end).includes('.');

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const ease     = 1 - Math.pow(1 - progress, 3);
    const current  = start + (end - start) * ease;

    el.textContent = isFloat
      ? current.toFixed(1)
      : Math.floor(current);

    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}


// Observe hero stats section
const heroStats = document.querySelectorAll('.stat-number');
if (heroStats.length) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Animate each stat number
          heroStats.forEach(statEl => {
            const rawText = statEl.textContent.replace(/[^0-9.]/g, '');
            const endVal  = parseFloat(rawText);
            if (!isNaN(endVal) && endVal > 0) {
              const small = statEl.querySelector('small');
              const smallText = small ? small.textContent : '';
              animateCounter(statEl, endVal, 1800);
              // Re-append the <small> tag after animation completes
              if (small) {
                setTimeout(() => {
                  statEl.innerHTML = (String(endVal).includes('.') ? endVal.toFixed(1) : Math.floor(endVal)) + `<small>${smallText}</small>`;
                }, 1850);
              }
            }
          });
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  const heroSection = document.getElementById('home');
  if (heroSection) statsObserver.observe(heroSection);
}

/* ── KEYBOARD ACCESSIBILITY ────────────────────────────────── */
// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }
});

/* ── REDUCED MOTION RESPECT ───────────────────────────────── */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
  // Immediately reveal all elements without animation
  revealEls.forEach(el => {
    el.style.opacity    = '1';
    el.style.transform  = 'none';
    el.style.transition = 'none';
    el.classList.add('revealed');
  });
}

/* ================================================================
   RESIDENCE GALLERY MODAL
   ================================================================ */

/*
  HOW TO ADD YOUR IMAGES:
  Replace the placeholder objects below with real image paths.

  2 BHK images go in: images/2bhk/
  3 BHK images go in: images/3bhk/

  Example:
  { src: 'images/2bhk/living-room.jpg',   caption: 'Living Room'   }
  { src: 'images/2bhk/master-bedroom.jpg', caption: 'Master Bedroom' }
*/


const GALLERY_DATA = {
  '2bhk': [
    { src: 'images/2bhk1.png', caption: 'Floor Plan 1',    label: '2 BHK · Floor Plan 1'    },
    { src: 'images/2bhk2.png', caption: 'Floor Plan 2',    label: '2 BHK · Floor Plan 2'    },
    { src: 'images/2bhk3.png', caption: 'Interior View 1', label: '2 BHK · Interior View 1' },
    { src: 'images/2bhk4.png', caption: 'Interior View 2', label: '2 BHK · Interior View 2' },
  ],
  '3bhk': [
    { src: 'images/3bhk1.png', caption: 'Floor Plan 1',    label: '3 BHK · Floor Plan 1'    },
    { src: 'images/3bhk2.png', caption: 'Floor Plan 2',    label: '3 BHK · Floor Plan 2'    },
    { src: 'images/3bhk3.png', caption: 'Interior View 1', label: '3 BHK · Interior View 1' },
    { src: 'images/3bhk4.png', caption: 'Interior View 2', label: '3 BHK · Interior View 2' },
    { src: 'images/3bhk5.png', caption: 'Interior View 3', label: '3 BHK · Interior View 3' },
  ]
};

const MODAL_TITLES = {
  '2bhk': '2 BHK — Floor Plans & Interiors',
  '3bhk': '3 BHK — Floor Plans & Interiors'
};
/* ── STATE ─────────────────────────────────────────────────────── */
let currentType   = null;
let currentIndex  = 0;
let galleryImages = [];

/* ── DOM REFS ──────────────────────────────────────────────────── */
const resModal      = document.getElementById('resModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle    = document.getElementById('modalTitle');
const modalCounter  = document.getElementById('modalCounter');
const modalImgWrap  = document.getElementById('modalImgWrap');
const modalThumbs   = document.getElementById('modalThumbs');
const modalClose    = document.getElementById('modalClose');
const modalPrev     = document.getElementById('modalPrev');
const modalNext     = document.getElementById('modalNext');

/* ── OPEN MODAL ────────────────────────────────────────────────── */
function openModal(type) {
  currentType   = type;
  currentIndex  = 0;
  galleryImages = GALLERY_DATA[type] || [];

  modalTitle.textContent = MODAL_TITLES[type] || 'Interiors';
  document.body.style.overflow = 'hidden';

  resModal.removeAttribute('hidden');
  resModal.classList.add('opening');

  renderMainImage();
  renderThumbnails();
}

/* ── CLOSE MODAL ───────────────────────────────────────────────── */
function closeModal() {
  resModal.setAttribute('hidden', '');
  resModal.classList.remove('opening');
  document.body.style.overflow = '';
  currentType  = null;
  currentIndex = 0;
}

/* ── RENDER MAIN IMAGE ─────────────────────────────────────────── */
function renderMainImage() {
  const item = galleryImages[currentIndex];
  if (!item) return;

  // Update counter
  modalCounter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;

  // Update nav button states
  modalPrev.disabled = currentIndex === 0;
  modalNext.disabled = currentIndex === galleryImages.length - 1;

  // Build image or placeholder
  if (item.src) {
    const img = new Image();
    img.src     = item.src;
    img.alt     = item.label;
    img.loading = 'lazy';

    // Fade in on load
    modalImgWrap.innerHTML = '';
    img.classList.add('switching');
    modalImgWrap.appendChild(img);

    img.onload = () => img.classList.remove('switching');
    img.onerror = () => renderPlaceholder(item);
  } else {
    renderPlaceholder(item);
  }

  // Sync active thumbnail
  document.querySelectorAll('.res-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === currentIndex);
  });
}

/* ── PLACEHOLDER for missing images ───────────────────────────── */
function renderPlaceholder(item) {
  modalImgWrap.innerHTML = `
    <div class="modal-img-placeholder">
      <div class="ph-icon">🏠</div>
      <div class="ph-title">${item.caption}</div>
      <div class="ph-sub">
        Add your photo here:<br/>
        <code>images/${currentType}/${item.caption.toLowerCase().replace(/\s+/g,'-')}.jpg</code>
      </div>
    </div>`;
}

/* ── RENDER THUMBNAILS ─────────────────────────────────────────── */
function renderThumbnails() {
  modalThumbs.innerHTML = '';
  galleryImages.forEach((item, i) => {
    const thumb = document.createElement('div');
    thumb.className = 'res-thumb' + (i === 0 ? ' active' : '');
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('aria-label', item.caption);
    thumb.tabIndex = 0;

    if (item.src) {
      const img  = document.createElement('img');
      img.src     = item.src;
      img.alt     = item.caption;
      img.loading = 'lazy';
      thumb.appendChild(img);
    } else {
      thumb.textContent = item.caption;
    }

    thumb.addEventListener('click', () => goToSlide(i));
    thumb.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') goToSlide(i); });
    modalThumbs.appendChild(thumb);
  });
}

/* ── NAVIGATION ────────────────────────────────────────────────── */
function goToSlide(index) {
  if (index < 0 || index >= galleryImages.length) return;
  currentIndex = index;
  renderMainImage();
}

function prevSlide() { goToSlide(currentIndex - 1); }
function nextSlide() { goToSlide(currentIndex + 1); }

/* ── EVENT LISTENERS ───────────────────────────────────────────── */

// Close button
modalClose.addEventListener('click', closeModal);

// Backdrop click
modalBackdrop.addEventListener('click', closeModal);

// Prev / Next buttons
modalPrev.addEventListener('click', prevSlide);
modalNext.addEventListener('click', nextSlide);

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (!resModal || resModal.hasAttribute('hidden')) return;
  if (e.key === 'Escape')     closeModal();
  if (e.key === 'ArrowLeft')  prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});

// Touch swipe support
let touchStartX = 0;
if (modalImgWrap) {
  modalImgWrap.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  modalImgWrap.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
  }, { passive: true });
}

// Cards — click to open
document.querySelectorAll('.res-card, .res-card__gallery-btn').forEach(el => {
  el.addEventListener('click', function(e) {
    // Don't trigger if clicking enquire link
    if (e.target.closest('.res-card__enquire-btn')) return;
    const type = this.dataset.type || this.closest('[data-type]')?.dataset.type;
    if (type) openModal(type);
  });

  // Keyboard for cards
  if (el.classList.contains('res-card')) {
    el.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const type = this.dataset.type;
        if (type) openModal(type);
      }
    });
  }
});

/* ── MINI IMAGE CLICK → open modal at that index ─────────── */
document.querySelectorAll('.res-mini-img').forEach(el => {
  el.addEventListener('click', function(e) {
    e.stopPropagation();
    const type  = this.dataset.type;
    const index = parseInt(this.dataset.index) || 0;
    openModal(type);
    goToSlide(index);
  });
});

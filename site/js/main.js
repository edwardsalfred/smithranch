// =========================================================================
// Smith Ranch — main.js
// =========================================================================
(function () {
  'use strict';

  // ---------- NAV: scroll state ----------
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 24) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---------- NAV: mobile drawer ----------
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    const closeNav = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
      document.body.classList.remove('nav-open');
    };
    const openNav = () => {
      navToggle.setAttribute('aria-expanded', 'true');
      navLinks.classList.add('open');
      document.body.classList.add('nav-open');
    };
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      expanded ? closeNav() : openNav();
    });
    // Close on link tap (mobile)
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        if (window.innerWidth <= 720) closeNav();
      });
    });
    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });
    // Close when resizing above breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) closeNav();
    });
  }

  // ---------- HERO PARALLAX ----------
  const heroImg = document.querySelector('.hero-image img');
  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    const onScrollParallax = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY);
        if (y < window.innerHeight) {
          heroImg.style.transform = `scale(1.06) translateY(${y * 0.18}px)`;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScrollParallax, { passive: true });
  }

  // ---------- SCROLL REVEAL (3 layers of fallback) ----------
  const reveals = document.querySelectorAll('.reveal');

  // Layer 1: IntersectionObserver
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px 50px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Layer 2: 600ms timeout for anything within 2x viewport
  setTimeout(() => {
    const vh = window.innerHeight;
    reveals.forEach((el) => {
      if (el.classList.contains('in')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 2) el.classList.add('in');
    });
  }, 600);

  // Layer 3: 3s force-reveal everything
  setTimeout(() => {
    reveals.forEach((el) => el.classList.add('in'));
  }, 3000);

  // ---------- LIGHTBOX ----------
  const galleryLinks = document.querySelectorAll('[data-lightbox] a');
  if (galleryLinks.length) {
    // Build overlay
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = `
      <button class="lightbox-close" aria-label="Close">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6l-12 12"/></svg>
      </button>
      <button class="lightbox-prev" aria-label="Previous">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button class="lightbox-next" aria-label="Next">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
      </button>
      <img alt="">
      <div class="lightbox-counter"></div>
    `;
    document.body.appendChild(lb);

    const lbImg = lb.querySelector('img');
    const lbCounter = lb.querySelector('.lightbox-counter');
    const items = Array.from(galleryLinks).map((a) => ({
      src: a.getAttribute('href'),
      alt: a.querySelector('img')?.getAttribute('alt') || '',
    }));
    let idx = 0;

    const setSlide = (i) => {
      idx = (i + items.length) % items.length;
      lbImg.src = items[idx].src;
      lbImg.alt = items[idx].alt;
      lbCounter.textContent = `${idx + 1} / ${items.length}`;
      // preload neighbors
      [(idx + 1) % items.length, (idx - 1 + items.length) % items.length].forEach((j) => {
        const im = new Image();
        im.src = items[j].src;
      });
    };

    const open = (i) => {
      setSlide(i);
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    };

    galleryLinks.forEach((a, i) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        open(i);
      });
    });
    lb.querySelector('.lightbox-close').addEventListener('click', close);
    lb.querySelector('.lightbox-prev').addEventListener('click', () => setSlide(idx - 1));
    lb.querySelector('.lightbox-next').addEventListener('click', () => setSlide(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') setSlide(idx + 1);
      else if (e.key === 'ArrowLeft') setSlide(idx - 1);
    });
    // Touch swipe
    let tx = 0;
    lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 40) setSlide(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });
  }
})();

/**
 * ============================================================
 * TRAVEL WEBSITE - MAIN JAVASCRIPT
 * ============================================================
 */

/* ──────────────────────────────────────────────────────────
   HERO SLIDER (Main Page)
   ────────────────────────────────────────────────────────── */
(function() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const cNum = document.getElementById('cNum');
  const pbar = document.getElementById('pbar');
  const DELAY = 5000;
  
  if (!slides.length) return;
  
  let cur = 0, timer;

  function goTo(n) {
    slides[cur]?.classList.remove('active');
    dots[cur]?.classList.remove('active');
    cur = (n + slides.length) % slides.length;
    slides[cur]?.classList.add('active');
    dots[cur]?.classList.add('active');
    if (cNum) cNum.textContent = String(cur + 1).padStart(2, '0');
    if (pbar) {
      void pbar.offsetWidth;
      pbar.style.animation = `prog ${DELAY}ms linear infinite`;
    }
  }

  function startAuto() { timer = setInterval(() => goTo(cur + 1), DELAY); }
  function resetAuto() { clearInterval(timer); startAuto(); }

  // Navigation buttons
  document.getElementById('nextBtn')?.addEventListener('click', () => { goTo(cur + 1); resetAuto(); });
  document.getElementById('prevBtn')?.addEventListener('click', () => { goTo(cur - 1); resetAuto(); });
  
  // Dot navigation
  dots.forEach(d => d?.addEventListener('click', () => { goTo(+d.dataset.i); resetAuto(); }));

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { goTo(cur + 1); resetAuto(); }
    if (e.key === 'ArrowLeft')  { goTo(cur - 1); resetAuto(); }
  });

  // Pause on hover
  const heroEl = document.querySelector('.hero');
  heroEl?.addEventListener('mouseenter', () => clearInterval(timer));
  heroEl?.addEventListener('mouseleave', startAuto);

  // Touch swipe support
  let tx = 0;
  heroEl?.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
  heroEl?.addEventListener('touchend', e => {
    const d = tx - e.changedTouches[0].screenX;
    if (Math.abs(d) > 50) { d > 0 ? goTo(cur + 1) : goTo(cur - 1); resetAuto(); }
  }, { passive: true });

  startAuto();
})();


/* ──────────────────────────────────────────────────────────
   3D TIMELINE SLIDER (Blog Page)
   ────────────────────────────────────────────────────────── */
(function() {
  const blogSlides = document.querySelectorAll('.blog-slide');
  const blogDotsContainer = document.getElementById('blog-sliderDots');
  const blogPrevBtn = document.getElementById('blog-prevBtn');
  const blogNextBtn = document.getElementById('blog-nextBtn');
  const blogSliderWrapper = document.getElementById('blog-sliderWrapper');
  
  if (!blogSlides.length) return;
  
  let blogCurrentSlide = 0;
  const blogTotalSlides = blogSlides.length;

  // Initialize dots
  blogSlides.forEach((_, index) => {
    const blogDot = document.createElement('div');
    blogDot.classList.add('blog-dot');
    if (index === 0) blogDot.classList.add('blog-active');
    blogDot.addEventListener('click', () => blogGoToSlide(index));
    blogDotsContainer?.appendChild(blogDot);
  });

  const blogDots = document.querySelectorAll('.blog-dot');

  function blogUpdateSlides() {
    blogSlides.forEach((blogSlide, index) => {
      blogSlide.className = 'blog-slide';
      let blogDiff = index - blogCurrentSlide;
      
      if (blogDiff < -Math.floor(blogTotalSlides / 2)) blogDiff += blogTotalSlides;
      if (blogDiff > Math.floor(blogTotalSlides / 2)) blogDiff -= blogTotalSlides;
      
      if (blogDiff === 0) blogSlide.classList.add('blog-active');
      else if (blogDiff === 1) blogSlide.classList.add('blog-next');
      else if (blogDiff === -1) blogSlide.classList.add('blog-prev');
      else if (blogDiff === 2) blogSlide.classList.add('blog-next2');
      else if (blogDiff === -2) blogSlide.classList.add('blog-prev2');
      else blogSlide.classList.add('blog-hidden');
    });

    blogDots.forEach((blogDot, index) => {
      blogDot.classList.toggle('blog-active', index === blogCurrentSlide);
    });
  }

  function blogChangeSlide(direction) {
    blogCurrentSlide += direction;
    if (blogCurrentSlide >= blogTotalSlides) blogCurrentSlide = 0;
    else if (blogCurrentSlide < 0) blogCurrentSlide = blogTotalSlides - 1;
    blogUpdateSlides();
  }

  function blogGoToSlide(index) {
    blogCurrentSlide = index;
    blogUpdateSlides();
  }

  // Event listeners
  blogPrevBtn?.addEventListener('click', () => blogChangeSlide(-1));
  blogNextBtn?.addEventListener('click', () => blogChangeSlide(1));

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') blogChangeSlide(-1);
    if (e.key === 'ArrowRight') blogChangeSlide(1);
  });

  // Touch support
  let blogTouchStartX = 0, blogTouchEndX = 0;
  blogSliderWrapper?.addEventListener('touchstart', (e) => {
    blogTouchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  blogSliderWrapper?.addEventListener('touchend', (e) => {
    blogTouchEndX = e.changedTouches[0].screenX;
    if (blogTouchStartX - blogTouchEndX > 50) blogChangeSlide(1);
    if (blogTouchEndX - blogTouchStartX > 50) blogChangeSlide(-1);
  }, { passive: true });

  blogUpdateSlides();
})();


/* ──────────────────────────────────────────────────────────
   DESTINATION SLIDER (Stacked Cards)
   ────────────────────────────────────────────────────────── */
(function() {
  const cards = document.querySelectorAll('.slider-card');
  if (!cards.length) return;
  
  let currentIndex = 0;
  
  function rotateCards() {
    cards.forEach((card, index) => {
      const newPosition = (index - currentIndex + cards.length) % cards.length;
      const styles = {
        0: { z: '10', x: 0, s: 1, o: 1 },
        1: { z: '9', x: 60, s: 0.93, o: 0.9 },
        2: { z: '8', x: 110, s: 0.86, o: 0.75 },
        3: { z: '7', x: 150, s: 0.79, o: 0.6 },
        default: { z: '6', x: 180, s: 0.72, o: 0.45 }
      };
      const s = styles[newPosition] || styles.default;
      card.style.zIndex = s.z;
      card.style.transform = `translateX(${s.x}px) scale(${s.s})`;
      card.style.opacity = s.o;
    });
    currentIndex = (currentIndex + 1) % cards.length;
  }
  
  setInterval(rotateCards, 2000);
})();


/* ──────────────────────────────────────────────────────────
   TRIPS TABS WITH SLIDING INDICATOR
   ────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.trips-tab-bar');
  const tabs = nav?.querySelectorAll('.tab-btn');
  const indicator = nav?.querySelector('.tab-indicator');
  const panels = document.querySelectorAll('.trip-panel');

  if (!nav || !tabs?.length) return;

  function slideIndicator(tab) {
    if (!indicator) return;
    const rect = tab.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    indicator.style.width = `${rect.width}px`;
    indicator.style.transform = `translateX(${rect.left - navRect.left}px)`;
  }

  function switchTab(targetPanel) {
    panels.forEach(p => {
      if (p.id === targetPanel) {
        p.style.display = 'block';
        requestAnimationFrame(() => p.classList.add('active'));
      } else {
        p.classList.remove('active');
        setTimeout(() => p.style.display = 'none', 400);
      }
    });
    // Re-trigger reveals
    document.querySelectorAll(`#${targetPanel} .reveal`).forEach(card => {
      card.classList.remove('visible');
      setTimeout(() => card.classList.add('visible'), 60);
    });
  }

  // Init
  const activeTab = nav.querySelector('.tab-btn.active');
  if (activeTab) slideIndicator(activeTab);

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      slideIndicator(tab);
      switchTab(`panel-${tab.dataset.panel}`);
    });
  });

  // Handle resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const curr = nav.querySelector('.tab-btn.active');
      if (curr) slideIndicator(curr);
    }, 150);
  });
});


/* ──────────────────────────────────────────────────────────
   SCROLL REVEAL ANIMATIONS
   ────────────────────────────────────────────────────────── */
(function() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  
  reveals.forEach(el => obs.observe(el));
})();


/* ──────────────────────────────────────────────────────────
   MOBILE NAVIGATION TOGGLE
   ────────────────────────────────────────────────────────── */
(function() {
  // Main site mobile nav
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      menuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }));
  }

  // Blog page mobile nav (if separate)
  const blogMenuBtn = document.getElementById('blog-menuBtn');
  const blogMobileNav = document.getElementById('blog-mobileNav');
  
  if (blogMenuBtn && blogMobileNav) {
    blogMenuBtn.addEventListener('click', () => {
      blogMobileNav.style.display = blogMobileNav.style.display === 'block' ? 'none' : 'block';
    });
  }
})();


/* ──────────────────────────────────────────────────────────
   CONTACT FORM FEEDBACK
   ────────────────────────────────────────────────────────── */
(function() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('.btn-submit');
    if (!btn) return;
    
    const originalHTML = btn.innerHTML;
    const originalBg = btn.style.background;
    
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
    btn.style.background = '#2ecc71';
    
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = originalBg;
      this.reset();
    }, 3000);
  });
})();


/* ──────────────────────────────────────────────────────────
   EXPLORE CAROUSEL (Drag/Scroll)
   ────────────────────────────────────────────────────────── */
(function() {
  const track = document.querySelector('.explore-cards-track');
  const navArrow = document.querySelector('.explore-nav-arrow');
  if (!track) return;
  
  let isDown = false, startX, scrollLeft;
  
  // Arrow navigation
  navArrow?.addEventListener('click', () => {
    const card = track.querySelector('.explore-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 20;
    const scrollAmount = cardWidth * 2;
    
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  });
  
  // Mouse drag
  track.addEventListener('mousedown', (e) => {
    isDown = true;
    track.style.cursor = 'grabbing';
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mouseup', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeft - (x - startX) * 2;
  });
  
  // Touch support
  let touchStartX = 0, touchScrollLeft = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].pageX - track.offsetLeft;
    touchScrollLeft = track.scrollLeft;
  }, { passive: true });
  track.addEventListener('touchmove', (e) => {
    const x = e.touches[0].pageX - track.offsetLeft;
    track.scrollLeft = touchScrollLeft - (x - touchStartX) * 2;
  }, { passive: true });
})();


/* ──────────────────────────────────────────────────────────
   NAVBAR SCROLL EFFECT (Optional - Uncomment to Enable)
   ────────────────────────────────────────────────────────── */
// window.addEventListener('scroll', () => {
//   document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 40);
// }, { passive: true });
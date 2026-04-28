/* ============================================
   AURELIAN PEN CO. — Interactive JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // === SMOKE PARTICLE CANVAS ===
  const canvas = document.getElementById('smoke-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 3 + 1;
        this.speedY = -(Math.random() * 0.5 + 0.2);
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.life = 0;
        this.maxLife = Math.random() * 300 + 200;
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.life * 0.01) * 0.2;
        this.life++;
        if (this.life > this.maxLife * 0.7) {
          this.opacity -= 0.002;
        }
        if (this.y < -10 || this.opacity <= 0 || this.life > this.maxLife) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(100, 120, 180, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 60; i++) {
      const p = new Particle();
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }

    function animateSmoke() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animateSmoke);
    }
    animateSmoke();
  }

  // === HEADER SCROLL BEHAVIOR ===
  const header = document.getElementById('site-header');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // === MOBILE MENU ===
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');

  mobileMenuBtn?.addEventListener('click', () => mobileMenu.classList.add('active'));
  mobileMenuClose?.addEventListener('click', () => mobileMenu.classList.remove('active'));
  window.closeMobileMenu = () => mobileMenu.classList.remove('active');

  // === SEARCH OVERLAY ===
  const searchBtn = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose = document.getElementById('search-close');

  searchBtn?.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    document.getElementById('search-input')?.focus();
  });
  searchClose?.addEventListener('click', () => searchOverlay.classList.remove('active'));
  searchOverlay?.addEventListener('click', (e) => {
    if (e.target === searchOverlay) searchOverlay.classList.remove('active');
  });

  // === CART DRAWER ===
  const cartBtn = document.getElementById('cart-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartClose = document.getElementById('cart-close');
  const cartOverlay = document.getElementById('cart-overlay');

  cartBtn?.addEventListener('click', () => {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
  });
  const closeCart = () => {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
  };
  cartClose?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);

  // === VIDEO MODAL ===
  const watchBtn = document.getElementById('watch-craft-btn');
  const videoModal = document.getElementById('video-modal');
  const videoClose = document.getElementById('video-modal-close');

  watchBtn?.addEventListener('click', () => videoModal.classList.add('active'));
  videoClose?.addEventListener('click', () => videoModal.classList.remove('active'));
  videoModal?.addEventListener('click', (e) => {
    if (e.target === videoModal) videoModal.classList.remove('active');
  });

  // === PRODUCT FILTER ===
  const filterPills = document.querySelectorAll('.filter-pill');
  const productCards = document.querySelectorAll('.product-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.getAttribute('data-filter');
      productCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category')?.includes(filter)) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // === WISHLIST TOGGLE ===
  const wishlistBtns = document.querySelectorAll('.product-wishlist');
  const wishlistBadge = document.querySelector('#wishlist-btn .badge');
  let wishlistCount = 0;

  wishlistBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      if (btn.classList.contains('active')) {
        btn.querySelector('svg').setAttribute('fill', 'currentColor');
        wishlistCount++;
      } else {
        btn.querySelector('svg').setAttribute('fill', 'none');
        wishlistCount--;
      }
      if (wishlistBadge) wishlistBadge.textContent = wishlistCount;
    });
  });

  // === INK SWATCH CLICK ===
  document.querySelectorAll('.ink-swatches').forEach(swatchGroup => {
    swatchGroup.querySelectorAll('.ink-swatch').forEach(swatch => {
      swatch.addEventListener('click', () => {
        swatchGroup.querySelectorAll('.ink-swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
      });
    });
  });

  // === OCCASION CHIP TOGGLE ===
  document.querySelectorAll('.occasion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.occasion-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  // === NIB QUIZ ===
  const quizSteps = document.querySelectorAll('.quiz-step');
  const progressFill = document.getElementById('nib-progress-fill');
  const quizResult = document.getElementById('quiz-result');
  let currentStep = 1;
  let answers = {};

  const penResults = {
    default: { name: 'The Sovereign', nib: 'Fine Nib (F) · Flex', img: 'images/pen-1.png', desc: 'Your writing style calls for a pen that combines precision with professional elegance. The Sovereign\'s 18K gold flex nib adapts beautifully to your measured strokes.' },
    fast: { name: 'The Dusk Rose', nib: 'Medium Nib (M) · Smooth', img: 'images/pen-4.png', desc: 'For your fast, flowing style, the Dusk Rose\'s buttery-smooth medium nib keeps up effortlessly while leaving a satisfying ink trail.' },
    calligraphy: { name: 'The Bordeaux', nib: 'Broad Nib (B) · Flex', img: 'images/pen-2.png', desc: 'Your artistic calligraphy style demands a nib with dramatic line variation. The Bordeaux flex nib goes from hairline to broad with natural pressure.' },
    precise: { name: 'Emerald Artisan', nib: 'Extra Fine Nib (EF)', img: 'images/pen-3.png', desc: 'Your precise, architect\'s style pairs perfectly with the Emerald Artisan\'s ultra-fine nib. Precise lines, no compromises.' },
  };

  document.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', () => {
      const step = option.closest('.quiz-step');
      step.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
      answers[currentStep] = option.getAttribute('data-value');

      setTimeout(() => {
        if (currentStep < 3) {
          step.classList.remove('active');
          currentStep++;
          document.querySelector(`.quiz-step[data-step="${currentStep}"]`)?.classList.add('active');
          if (progressFill) progressFill.style.width = `${(currentStep - 1) / 3 * 100}%`;
        } else {
          step.classList.remove('active');
          if (progressFill) progressFill.style.width = '100%';
          showQuizResult();
        }
      }, 400);
    });
  });

  function showQuizResult() {
    let result = penResults.default;
    if (answers[1] === 'fast') result = penResults.fast;
    else if (answers[2] === 'calligraphy') result = penResults.calligraphy;
    else if (answers[1] === 'precise') result = penResults.precise;

    document.getElementById('quiz-result-img').src = result.img;
    document.getElementById('quiz-result-name').textContent = result.name;
    document.getElementById('quiz-result-nib').textContent = result.nib;
    document.getElementById('quiz-result-desc').textContent = result.desc;
    quizResult.classList.add('active');
  }

  document.getElementById('quiz-retake')?.addEventListener('click', () => {
    currentStep = 1;
    answers = {};
    quizResult.classList.remove('active');
    quizSteps.forEach(s => s.classList.remove('active'));
    quizSteps[0]?.classList.add('active');
    document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
    if (progressFill) progressFill.style.width = '0%';
  });

  // === INK SCROLL DRAG ===
  const inkScroll = document.getElementById('ink-scroll');
  if (inkScroll) {
    let isDown = false, startX, scrollLeft;
    inkScroll.addEventListener('mousedown', (e) => {
      isDown = true; inkScroll.style.cursor = 'grabbing';
      startX = e.pageX - inkScroll.offsetLeft;
      scrollLeft = inkScroll.scrollLeft;
    });
    inkScroll.addEventListener('mouseleave', () => { isDown = false; inkScroll.style.cursor = 'grab'; });
    inkScroll.addEventListener('mouseup', () => { isDown = false; inkScroll.style.cursor = 'grab'; });
    inkScroll.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - inkScroll.offsetLeft;
      inkScroll.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
  }

  // === SCROLL REVEAL ANIMATION ===
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // === COUNTER ANIMATION ===
  const counterValues = document.querySelectorAll('.counter-value');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        const isLarge = target > 1000;
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const current = target * easeOut;

          if (isDecimal) {
            el.textContent = current.toFixed(1);
          } else if (isLarge) {
            el.textContent = Math.floor(current).toLocaleString() + '+';
          } else {
            el.textContent = Math.floor(current) + '%';
          }

          if (progress < 1) requestAnimationFrame(updateCounter);
        }
        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counterValues.forEach(el => counterObserver.observe(el));

  // === SMOOTH SCROLL FOR NAV LINKS ===
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // === ESC KEY HANDLERS ===
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchOverlay?.classList.remove('active');
      videoModal?.classList.remove('active');
      mobileMenu?.classList.remove('active');
      closeCart();
    }
  });

});

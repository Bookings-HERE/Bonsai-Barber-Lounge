// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navInner = document.querySelector('.nav-inner');

if (navToggle && navInner) {
  navToggle.addEventListener('click', () => {
    const isOpen = navInner.classList.toggle('menu-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      navInner.classList.remove('menu-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Keep the spinning badge video playing no matter what (autoplay quirks, tab refocus, etc.)
(function keepSpinBadgeSpinning() {
  const video = document.querySelector('.spin-badge video');
  if (!video) return;

  const tryPlay = () => video.play().catch(() => {});

  tryPlay();
  video.addEventListener('pause', tryPlay);
  video.addEventListener('ended', tryPlay);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tryPlay();
  });
})();

// Scroll-expand hero (vanilla recreation of a scroll-jacked expanding media hero)
(function initScrollHero() {
  const section = document.getElementById('scrollHero');
  if (!section) return;

  const bg = document.getElementById('scrollHeroBg');
  const media = document.getElementById('scrollMedia');
  const mediaTint = document.getElementById('scrollMediaTint');
  const tag = document.getElementById('scrollTag');
  const hint = document.getElementById('scrollHint');
  const word1 = document.getElementById('scrollWord1');
  const word2 = document.getElementById('scrollWord2');
  const content = document.getElementById('scrollHeroContent');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let progress = 0;
  let expanded = false;
  let touchStartY = 0;

  const isMobile = () => window.innerWidth < 768;

  function render() {
    const mw = 300 + progress * (isMobile() ? 650 : 1250);
    const mh = 400 + progress * (isMobile() ? 200 : 400);
    const tx = progress * (isMobile() ? 45 : 36);

    media.style.width = mw + 'px';
    media.style.height = mh + 'px';
    bg.style.opacity = String(1 - progress);
    mediaTint.style.opacity = String(0.5 - progress * 0.3);

    word1.style.transform = `translateX(-${tx}vw)`;
    word2.style.transform = `translateX(${tx}vw)`;
    tag.style.transform = `translateX(-${tx}vw)`;
    hint.style.transform = `translateX(${tx}vw)`;

    content.classList.toggle('is-visible', progress >= 0.75);
  }

  function setProgress(p) {
    progress = Math.min(Math.max(p, 0), 1);
    if (progress >= 1) expanded = true;
    render();
  }

  if (prefersReducedMotion) {
    setProgress(1);
    return;
  }

  function onWheel(e) {
    if (expanded && e.deltaY < 0 && window.scrollY <= 5) {
      expanded = false;
      setProgress(0.98);
      e.preventDefault();
      return;
    }
    if (!expanded) {
      e.preventDefault();
      setProgress(progress + e.deltaY * 0.0009);
    }
  }

  function onTouchStart(e) {
    touchStartY = e.touches[0].clientY;
  }

  function onTouchMove(e) {
    if (!touchStartY) return;
    const y = e.touches[0].clientY;
    const delta = touchStartY - y;

    if (expanded && delta < -20 && window.scrollY <= 5) {
      expanded = false;
      setProgress(0.98);
      e.preventDefault();
      return;
    }
    if (!expanded) {
      e.preventDefault();
      const factor = delta < 0 ? 0.008 : 0.005;
      setProgress(progress + delta * factor);
      touchStartY = y;
    }
  }

  function onTouchEnd() {
    touchStartY = 0;
  }

  function onScroll() {
    if (!expanded) window.scrollTo(0, 0);
  }

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('touchstart', onTouchStart, { passive: false });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd);
  window.addEventListener('scroll', onScroll);
  window.addEventListener('resize', render);

  render();
})();

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

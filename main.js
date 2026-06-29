/* =====================================================================
   DISNEY CRUISE — "MAIDEN VOYAGE"  ·  Interactions
   Hand-rolled, dependency-free. All selectors guarded.
   ===================================================================== */

/* ---- Popup helpers (global — used by inline onclick handlers) ---- */
var show = function (id) { var el = document.getElementById(id); if (el) el.style.display = 'block'; };
var hide = function (id) { var el = document.getElementById(id); if (el) el.style.display = 'none'; };

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------- Hero entrance ----------------------- */
  var hero = document.getElementById('hero');
  if (hero) { requestAnimationFrame(function () { hero.classList.add('loaded'); }); }

  /* -------------- Header state + scroll progress --------------- */
  var header = document.getElementById('siteHeader');
  var progress = document.getElementById('scrollProgress');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 40);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------- Reveal on scroll ------------------------ */
  var revealEls = document.querySelectorAll('.reveal, .reveal-img');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* --------------- Indulgences horizontal gallery -------------- */
  var gallery = document.getElementById('gallery');
  if (gallery) {
    var prev = document.getElementById('galPrev');
    var next = document.getElementById('galNext');
    function step() {
      var card = gallery.querySelector('.g-card');
      var gap = parseInt(getComputedStyle(gallery).columnGap || '20', 10) || 20;
      return card ? card.getBoundingClientRect().width + gap : 320;
    }
    if (next) next.addEventListener('click', function () { gallery.scrollBy({ left: step(), behavior: 'smooth' }); });
    if (prev) prev.addEventListener('click', function () { gallery.scrollBy({ left: -step(), behavior: 'smooth' }); });

    /* drag-to-scroll */
    var isDown = false, startX, startScroll;
    gallery.addEventListener('mousedown', function (e) {
      isDown = true; gallery.classList.add('dragging');
      startX = e.pageX; startScroll = gallery.scrollLeft;
    });
    window.addEventListener('mouseup', function () { isDown = false; gallery.classList.remove('dragging'); });
    gallery.addEventListener('mouseleave', function () { isDown = false; gallery.classList.remove('dragging'); });
    gallery.addEventListener('mousemove', function (e) {
      if (!isDown) return; e.preventDefault();
      gallery.scrollLeft = startScroll - (e.pageX - startX) * 1.4;
    });
  }

  /* --------------- Staterooms auto gallery (fade/slide) -------- */
  var track = document.querySelector('.slider-track');
  if (track) {
    var slides = track.querySelectorAll('img');
    var indicators = document.querySelector('.rooms-gallery .indicators');
    var current = 0, timer = null;

    if (indicators && slides.length) {
      slides.forEach(function (_, i) {
        var dot = document.createElement('div');
        dot.className = 'indicator' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', function () { goTo(i); restart(); });
        indicators.appendChild(dot);
      });
    }
    function goTo(n) {
      current = (n + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      if (indicators) {
        indicators.querySelectorAll('.indicator').forEach(function (d, i) {
          d.classList.toggle('active', i === current);
        });
      }
    }
    function nextSlide() { goTo(current + 1); }
    function restart() { if (timer) clearInterval(timer); timer = setInterval(nextSlide, 4000); }
    if (slides.length > 1) restart();

    var gWrap = document.querySelector('.rooms-gallery');
    if (gWrap) {
      gWrap.addEventListener('mouseenter', function () { if (timer) clearInterval(timer); });
      gWrap.addEventListener('mouseleave', restart);
    }
  }

  /* ---------------------- Subtle hero parallax ----------------- */
  var heroInner = hero ? hero.querySelector('.hero-inner') : null;
  if (heroInner && window.matchMedia('(min-width: 760px)').matches) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      if (y < window.innerHeight) {
        heroInner.style.transform = 'translateY(' + (y * 0.18) + 'px)';
        heroInner.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.8)));
      }
    }, { passive: true });
  }

  /* --------------- Close popup on backdrop click --------------- */
  var popup = document.getElementById('popupk');
  if (popup) {
    popup.addEventListener('click', function (e) { if (e.target === popup) hide('popupk'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide('popupk'); });
  }
});

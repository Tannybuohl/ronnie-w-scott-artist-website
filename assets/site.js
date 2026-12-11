/* Ronnie W. Scott — interactions: mobile nav, GSAP reveals, stat counters, unwired form. */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Stat counters
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    var dur = 1200, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // GSAP reveals (graceful fallback if CDN fails)
  function revealFallback() {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('[data-count]').forEach(animateCount);
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.fromTo(el,
        { opacity: 0, y: 26 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
    });
    var heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      gsap.fromTo(heroTitle, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.15 });
    }
    document.querySelectorAll('[data-count]').forEach(function (el) {
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: function () { animateCount(el); }
      });
    });
  } else {
    revealFallback();
  }

  // Connect form — UNWIRED by design. Never pretend it sends.
  var form = document.getElementById('inquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var done = document.getElementById('form-done');
      form.style.display = 'none';
      if (done) done.style.display = 'block';
      if (done) done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();

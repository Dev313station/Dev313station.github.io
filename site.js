/* Dev313station site script — mobile nav, section tabs, language toggle, background meteors. */
(function () {
  'use strict';

  var DOT_SPACING = 32;
  var METEOR_COUNT = 4;

  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMenu() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });

    var links = nav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        setOpen(false);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  function initTabs() {
    var links = document.querySelectorAll('[data-nav-link]');
    if (!links.length) return;

    var byId = {};
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (href.charAt(0) === '#') byId[href.slice(1)] = links[i];
    }

    function setActive(id) {
      for (var key in byId) {
        if (!Object.prototype.hasOwnProperty.call(byId, key)) continue;
        var active = key === id;
        byId[key].classList.toggle('is-active', active);
        if (active) byId[key].setAttribute('aria-current', 'true');
        else byId[key].removeAttribute('aria-current');
      }
    }

    if (typeof IntersectionObserver === 'function') {
      var observer = new IntersectionObserver(
        function (entries) {
          for (var j = 0; j < entries.length; j++) {
            if (entries[j].isIntersecting) setActive(entries[j].target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
      );
      for (var id in byId) {
        if (!Object.prototype.hasOwnProperty.call(byId, id)) continue;
        var section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    }
  }

  function initLangToggle() {
    var button = document.getElementById('langToggle');
    if (!button || !window.D313i18n) return;
    button.addEventListener('click', function () {
      window.D313i18n.toggle();
    });
  }

  function initMeteors() {
    var host = document.getElementById('meteors');
    if (!host) return;
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    function spawn() {
      var cols = Math.max(1, Math.floor(window.innerWidth / DOT_SPACING));
      var rows = Math.max(1, Math.floor(window.innerHeight / DOT_SPACING));
      var column = Math.floor(Math.random() * cols);
      var startRow = Math.floor(Math.random() * Math.max(1, rows - 12));
      var distance = (5 + Math.floor(Math.random() * 5)) * DOT_SPACING;
      var duration = 1.5 + Math.random();

      var meteor = document.createElement('div');
      meteor.className = 'meteor';
      meteor.style.left = column * DOT_SPACING + 'px';
      meteor.style.top = startRow * DOT_SPACING + 'px';
      meteor.style.setProperty('--dist', distance + 'px');
      meteor.style.setProperty('--dur', duration.toFixed(2) + 's');
      host.appendChild(meteor);

      var done = false;
      var respawn = function () {
        if (done) return;
        done = true;
        if (meteor.parentNode) host.removeChild(meteor);
        setTimeout(spawn, 500 + Math.random() * 1500);
      };
      meteor.addEventListener('animationend', respawn, { once: true });
      setTimeout(respawn, (duration + 1.5) * 1000);
    }

    for (var i = 0; i < METEOR_COUNT; i++) {
      setTimeout(spawn, i * 400);
    }
  }

  function init() {
    initHeader();
    initMenu();
    initTabs();
    initLangToggle();
    initMeteors();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  if (typeof window !== 'undefined') {
    window.D313Site = { DOT_SPACING: DOT_SPACING, METEOR_COUNT: METEOR_COUNT };
  }
})();

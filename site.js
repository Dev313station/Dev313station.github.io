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

  var THEME_KEY = 'dev313station.theme';

  function initTheme() {
    var button = document.getElementById('themeToggle');
    if (!button) return;
    var root = document.documentElement;

    function current() {
      return root.dataset.theme === 'light' ? 'light' : 'dark';
    }

    function sync() {
      button.setAttribute('aria-pressed', current() === 'light' ? 'true' : 'false');
    }

    function apply(theme) {
      root.dataset.theme = theme === 'light' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_KEY, current());
      } catch (e) {}
      sync();
    }

    button.addEventListener('click', function () {
      apply(current() === 'light' ? 'dark' : 'light');
    });
    sync();
    window.D313Site = window.D313Site || {};
    window.D313Site.toggleTheme = function () {
      apply(current() === 'light' ? 'dark' : 'light');
    };
  }

  function initScrollProgress() {
    var bar = document.getElementById('scrollProgress');
    if (!bar) return;
    var update = function () {
      var scrollable = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (ratio < 0) ratio = 0;
      if (ratio > 1) ratio = 1;
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function initBackToTop() {
    var button = document.getElementById('backToTop');
    if (!button) return;
    var onScroll = function () {
      button.classList.toggle('is-visible', window.scrollY > 400);
    };
    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initFilters() {
    var inputs = document.querySelectorAll('[data-filter-input]');
    if (!inputs.length) return;

    function wire(input) {
      var section = input.closest('section');
      if (!section) return;
      var cards = section.querySelectorAll('.link-card');
      var empty = section.querySelector('.filter-empty');
      var groups = section.querySelectorAll('.link-group');

      function apply() {
        var query = input.value.trim().toLowerCase();
        var visible = 0;
        for (var i = 0; i < cards.length; i++) {
          var text = (cards[i].textContent || '').toLowerCase();
          var href = (cards[i].getAttribute('href') || '').toLowerCase();
          var match = !query || text.indexOf(query) !== -1 || href.indexOf(query) !== -1;
          cards[i].hidden = !match;
          if (match) visible++;
        }
        for (var g = 0; g < groups.length; g++) {
          var shown = groups[g].querySelectorAll('.link-card:not([hidden])').length;
          groups[g].hidden = shown === 0;
        }
        if (empty) empty.hidden = !(query && visible === 0);
      }

      input.addEventListener('input', apply);
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          input.value = '';
          apply();
        }
      });
      apply();
    }

    for (var i = 0; i < inputs.length; i++) wire(inputs[i]);

    document.addEventListener('keydown', function (event) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      var target = event.target;
      var tag = target && target.tagName ? target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || (target && target.isContentEditable)) return;
      event.preventDefault();
      inputs[0].focus();
    });
  }

  var toastTimer = null;

  function showToast() {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error('copy failed'));
      } catch (error) {
        reject(error);
      }
    });
  }

  function initCopyEmail() {
    var buttons = document.querySelectorAll('[data-copy-email]');
    for (var i = 0; i < buttons.length; i++) {
      (function (button) {
        button.addEventListener('click', function () {
          var email = button.getAttribute('data-copy-email') || '';
          if (!email) return;
          copyText(email)
            .then(showToast)
            .catch(function () {});
        });
      })(buttons[i]);
    }
  }

  function initPalette() {
    var host = document.getElementById('palette');
    var input = document.getElementById('paletteInput');
    var list = document.getElementById('paletteList');
    var emptyNote = document.getElementById('paletteEmpty');
    var openButton = document.getElementById('paletteButton');
    if (!host || !input || !list) return;

    var items = [];
    var filtered = [];
    var activeIndex = 0;

    function lang(key) {
      var api = window.D313i18n;
      return api ? api.t(api.getLang(), key) : key;
    }

    function addItem(label, kind, href, action) {
      items.push({ label: label, kind: kind, href: href || '', action: action || null });
    }

    var navLinks = document.querySelectorAll('[data-nav-link]');
    for (var n = 0; n < navLinks.length; n++) {
      (function (link) {
        addItem(link.textContent.trim(), 'section', link.getAttribute('href'));
      })(navLinks[n]);
    }

    var cards = document.querySelectorAll('.link-card');
    for (var c = 0; c < cards.length; c++) {
      (function (card) {
        var title = card.querySelector('h4');
        addItem((title ? title.textContent : card.textContent).trim(), 'link', card.getAttribute('href'));
      })(cards[c]);
    }

    var emailButton = document.querySelector('[data-copy-email]');
    var emailAddress = emailButton ? emailButton.getAttribute('data-copy-email') : '';

    function addAction(key, run) {
      addItem(lang(key), 'action', '', run);
    }

    addAction('nav.theme', function () {
      if (window.D313Site && window.D313Site.toggleTheme) window.D313Site.toggleTheme();
    });
    addAction('nav.langToggle', function () {
      if (window.D313i18n) window.D313i18n.toggle();
    });
    if (emailAddress) {
      addAction('contact.copyEmail', function () {
        copyText(emailAddress)
          .then(showToast)
          .catch(function () {});
      });
    }

    function render() {
      while (list.firstChild) list.removeChild(list.firstChild);
      if (!filtered.length) {
        if (emptyNote) emptyNote.hidden = false;
        return;
      }
      if (emptyNote) emptyNote.hidden = true;
      for (var i = 0; i < filtered.length; i++) {
        var item = filtered[i];
        var li = document.createElement('li');
        li.className = 'palette-item' + (i === activeIndex ? ' is-active' : '');
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', i === activeIndex ? 'true' : 'false');
        var label = document.createElement('span');
        label.textContent = item.label;
        var kind = document.createElement('span');
        kind.className = 'palette-item-kind';
        kind.textContent = item.kind;
        li.appendChild(label);
        li.appendChild(kind);
        (function (index) {
          li.addEventListener('mouseenter', function () {
            activeIndex = index;
            render();
          });
          li.addEventListener('click', function () {
            run(index);
          });
        })(i);
        list.appendChild(li);
      }
      var active = list.querySelector('.is-active');
      if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
    }

    function run(index) {
      var item = filtered[index];
      if (!item) return;
      close();
      if (item.action) {
        item.action();
        return;
      }
      var href = item.href;
      if (!href) return;
      if (href.charAt(0) === '#') {
        var target = document.getElementById(href.slice(1));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        if (window.history && window.history.replaceState) window.history.replaceState(null, '', href);
      } else if (/^https?:\/\//.test(href)) {
        window.open(href, '_blank', 'noopener');
      } else if (href.indexOf('mailto:') === 0) {
        window.location.href = href;
      }
    }

    function refresh() {
      var query = input.value.trim().toLowerCase();
      filtered = [];
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var label = item.label.toLowerCase();
        if (!query || label.indexOf(query) !== -1) filtered.push(item);
      }
      activeIndex = 0;
      render();
    }

    function isOpen() {
      return !host.hidden;
    }

    function open() {
      host.hidden = false;
      if (openButton) openButton.setAttribute('aria-expanded', 'true');
      input.value = '';
      refresh();
      input.focus();
    }

    function close() {
      host.hidden = true;
      if (openButton) openButton.setAttribute('aria-expanded', 'false');
      if (openButton && openButton.focus) openButton.focus();
    }

    if (openButton) {
      openButton.addEventListener('click', function () {
        if (isOpen()) close();
        else open();
      });
    }

    host.addEventListener('click', function (event) {
      if (event.target === host) close();
    });

    input.addEventListener('input', refresh);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (filtered.length) activeIndex = (activeIndex + 1) % filtered.length;
        render();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (filtered.length) activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
        render();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        run(activeIndex);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    });

    document.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && (event.key === 'k' || event.key === 'K')) {
        event.preventDefault();
        if (isOpen()) close();
        else open();
      } else if (event.key === 'Escape' && isOpen()) {
        close();
      }
    });

    refresh();
  }

  function initServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  function init() {
    initHeader();
    initMenu();
    initTabs();
    initLangToggle();
    initMeteors();
    initTheme();
    initFilters();
    initPalette();
    initCopyEmail();
    initScrollProgress();
    initBackToTop();
    initServiceWorker();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  if (typeof window !== 'undefined') {
    window.D313Site = window.D313Site || {};
    window.D313Site.DOT_SPACING = DOT_SPACING;
    window.D313Site.METEOR_COUNT = METEOR_COUNT;
  }
})();

/* Dev313station site script — mobile nav, section tabs, language toggle, background meteors. */
(function () {
  'use strict';

  var DOT_SPACING = 32;
  var METEOR_COUNT = 4;
  var THEME_KEY = 'dev313station.theme';
  var DENSITY_KEY = 'dev313station.density';
  var FAV_KEY = 'dev313station.favorites';
  var RECENT_KEY = 'dev313station.palette.recent';
  var PAGE_URL = 'https://dev313station.github.io/';

  var favorites = {};
  var filterAppliers = [];

  function langKey(key) {
    var api = window.D313i18n;
    return api ? api.t(api.getLang(), key) : key;
  }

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

  function loadFavorites() {
    try {
      var raw = localStorage.getItem(FAV_KEY);
      if (!raw) return;
      var list = JSON.parse(raw);
      if (!Array.isArray(list)) return;
      for (var i = 0; i < list.length; i++) {
        if (typeof list[i] === 'string' && list[i]) favorites[list[i]] = true;
      }
    } catch (e) {}
  }

  function persistFavorites() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(Object.keys(favorites)));
    } catch (e) {}
  }

  function reapplyFilters() {
    for (var i = 0; i < filterAppliers.length; i++) filterAppliers[i]();
  }

  function initFavorites() {
    loadFavorites();
    var cards = document.querySelectorAll('.link-card');
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var href = card.getAttribute('href') || '';
        if (!href) return;

        var item = document.createElement('div');
        item.className = 'link-item';
        card.parentNode.insertBefore(item, card);
        item.appendChild(card);

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'fav-btn';
        button.setAttribute('data-fav', href);
        button.textContent = '★';

        function sync() {
          var on = !!favorites[href];
          button.setAttribute('aria-pressed', on ? 'true' : 'false');
          button.setAttribute('data-i18n-aria-label', on ? 'fav.remove' : 'fav.add');
          button.setAttribute('aria-label', langKey(on ? 'fav.remove' : 'fav.add'));
          button.classList.toggle('is-active', on);
        }

        button.addEventListener('click', function () {
          if (favorites[href]) delete favorites[href];
          else favorites[href] = true;
          persistFavorites();
          sync();
          reapplyFilters();
        });

        item.appendChild(button);
        sync();
      })(cards[i]);
    }

    var toggles = document.querySelectorAll('[data-fav-filter]');
    for (var t = 0; t < toggles.length; t++) {
      (function (toggle) {
        toggle.setAttribute('aria-pressed', 'false');
        toggle.addEventListener('click', function () {
          var on = toggle.getAttribute('aria-pressed') !== 'true';
          toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
          toggle.classList.toggle('is-active', on);
          reapplyFilters();
        });
      })(toggles[t]);
    }
  }

  function initDensity() {
    var root = document.documentElement;
    try {
      if (localStorage.getItem(DENSITY_KEY) === 'compact') root.dataset.density = 'compact';
    } catch (e) {}

    window.D313Site = window.D313Site || {};
    window.D313Site.toggleDensity = function () {
      var compact = root.dataset.density === 'compact';
      if (compact) root.removeAttribute('data-density');
      else root.dataset.density = 'compact';
      try {
        localStorage.setItem(DENSITY_KEY, compact ? 'comfortable' : 'compact');
      } catch (e) {}
    };
  }

  function initShare() {
    var dialog = document.getElementById('qrDialog');
    var shareButton = document.getElementById('shareButton');
    var copyLink = document.getElementById('qrCopyLink');
    var closeButton = document.getElementById('qrClose');

    function openQr() {
      if (!dialog) return;
      dialog.hidden = false;
      if (closeButton && closeButton.focus) closeButton.focus();
    }

    function closeQr() {
      if (!dialog || dialog.hidden) return;
      dialog.hidden = true;
      if (shareButton && shareButton.focus) shareButton.focus();
    }

    function share() {
      var data = { title: 'Dev313station', url: PAGE_URL };
      if (navigator.share) {
        var result = navigator.share(data);
        if (result && result.catch) {
          result.catch(function (error) {
            if (error && error.name === 'AbortError') return;
            openQr();
          });
        }
        return;
      }
      openQr();
    }

    if (shareButton) {
      shareButton.addEventListener('click', function () {
        share();
      });
    }

    if (copyLink) {
      copyLink.addEventListener('click', function () {
        copyText(PAGE_URL)
          .then(function () {
            showToast('share.copied');
          })
          .catch(function () {});
      });
    }

    if (closeButton) closeButton.addEventListener('click', closeQr);

    if (dialog) {
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog) closeQr();
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeQr();
      });
    }

    window.D313Site = window.D313Site || {};
    window.D313Site.openQr = openQr;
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
      var favToggle = section.querySelector('[data-fav-filter]');

      function setHidden(card, hidden) {
        card.hidden = hidden;
        var parent = card.parentNode;
        if (parent && parent.classList && parent.classList.contains('link-item')) {
          parent.hidden = hidden;
        }
      }

      function apply() {
        var query = input.value.trim().toLowerCase();
        var favOnly = !!favToggle && favToggle.getAttribute('aria-pressed') === 'true';
        var visible = 0;
        for (var i = 0; i < cards.length; i++) {
          var text = (cards[i].textContent || '').toLowerCase();
          var href = cards[i].getAttribute('href') || '';
          var matchQuery =
            !query || text.indexOf(query) !== -1 || href.toLowerCase().indexOf(query) !== -1;
          var matchFav = !favOnly || !!favorites[href];
          var match = matchQuery && matchFav;
          setHidden(cards[i], !match);
          if (match) visible++;
        }
        for (var g = 0; g < groups.length; g++) {
          var shown = groups[g].querySelectorAll('.link-card:not([hidden])').length;
          groups[g].hidden = shown === 0;
        }
        if (empty) empty.hidden = !((query || favOnly) && visible === 0);
      }

      input.addEventListener('input', apply);
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          input.value = '';
          apply();
        }
      });
      filterAppliers.push(apply);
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

    var initial = '';
    try {
      initial = new URLSearchParams(window.location.search).get('q') || '';
    } catch (e) {}
    if (initial) {
      for (var q = 0; q < inputs.length; q++) {
        inputs[q].value = initial;
        inputs[q].dispatchEvent(new Event('input', { bubbles: true }));
      }
      var firstSection = inputs[0].closest('section');
      if (firstSection && firstSection.scrollIntoView) firstSection.scrollIntoView();
    }
  }

  var toastTimer = null;

  function showToast(key) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    var text = toast.querySelector('span') || toast;
    if (key) text.textContent = langKey(key);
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
            .then(function () {
              showToast();
            })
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
          .then(function () {
            showToast();
          })
          .catch(function () {});
      });
    }
    addAction('palette.share', function () {
      var dialog = document.getElementById('qrDialog');
      if (navigator.share) {
        var result = navigator.share({ title: 'Dev313station', url: PAGE_URL });
        if (result && result.catch) {
          result.catch(function (error) {
            if (error && error.name === 'AbortError') return;
            if (dialog) dialog.hidden = false;
          });
        }
      } else if (dialog) {
        dialog.hidden = false;
      }
    });
    addAction('palette.qr', function () {
      var dialog = document.getElementById('qrDialog');
      if (dialog) dialog.hidden = false;
    });
    addAction('palette.print', function () {
      window.print();
    });
    addAction('palette.density', function () {
      if (window.D313Site && window.D313Site.toggleDensity) window.D313Site.toggleDensity();
    });

    function loadRecent() {
      try {
        var list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
        if (!Array.isArray(list)) return [];
        var out = [];
        for (var i = 0; i < list.length; i++) {
          if (typeof list[i] === 'string' && list[i]) out.push(list[i]);
        }
        return out;
      } catch (e) {
        return [];
      }
    }

    function rememberRecent(href) {
      if (!href || !/^https?:\/\//.test(href)) return;
      var list = loadRecent().filter(function (item) {
        return item !== href;
      });
      list.unshift(href);
      if (list.length > 5) list.length = 5;
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(list));
      } catch (e) {}
    }

    function findByHref(href) {
      for (var i = 0; i < items.length; i++) {
        if (items[i].href === href && items[i].kind === 'link') return items[i];
      }
      return null;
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
      if (item.kind === 'link' || item.kind === 'recent') rememberRecent(href);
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
      var raw = input.value.trim();
      var query = raw.toLowerCase();
      var mode = 'all';
      if (raw.startsWith('>')) {
        mode = 'commands';
        query = raw.slice(1).trim().toLowerCase();
      } else if (raw.startsWith('@')) {
        mode = 'sections';
        query = raw.slice(1).trim().toLowerCase();
      }
      filtered = [];
      var recentHrefs = raw ? [] : loadRecent();
      var recentSet = {};
      for (var r = 0; r < recentHrefs.length; r++) {
        var found = findByHref(recentHrefs[r]);
        if (found) {
          recentSet[found.href] = true;
          filtered.push({
            label: lang('palette.recent') + ' · ' + found.label,
            kind: 'recent',
            href: found.href,
            action: null,
          });
        }
      }
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (mode === 'commands' && item.kind !== 'action') continue;
        if (mode === 'sections' && item.kind !== 'section') continue;
        if (recentSet[item.href]) continue;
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
    initDensity();
    initShare();
    initFavorites();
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

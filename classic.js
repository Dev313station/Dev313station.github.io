/* Dev313station template switcher — toggles between the modern and classic skins. */
(function () {
  'use strict';

  var STORAGE_KEY = 'dev313station.template';
  var root = document.documentElement;

  function normalize(value) {
    return value === 'classic' ? 'classic' : 'modern';
  }

  function current() {
    return normalize(root.dataset.template);
  }

  function labelFor(template) {
    var key = template === 'classic' ? 'nav.templateModern' : 'nav.templateClassic';
    var api = window.D313i18n;
    if (api) return api.t(api.getLang(), key);
    return template === 'classic' ? 'Modern' : 'Classic';
  }

  function sync(template) {
    var active = normalize(template || current());
    var button = document.getElementById('templateToggle');
    if (!button) return;
    button.setAttribute('aria-pressed', active === 'classic' ? 'true' : 'false');
    var label = button.querySelector('.template-toggle-label');
    if (label) label.textContent = labelFor(active);
  }

  function apply(template, persist) {
    var next = normalize(template);
    root.dataset.template = next;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      try {
        if (window.history && window.history.replaceState) {
          var url = new URL(window.location.href);
          url.searchParams.set('template', next);
          window.history.replaceState(null, '', url.toString());
        }
      } catch (e) {}
    }
    sync(next);
    return next;
  }

  function toggle() {
    return apply(current() === 'classic' ? 'modern' : 'classic', true);
  }

  function init() {
    apply(current(), false);
    var button = document.getElementById('templateToggle');
    if (button) {
      button.addEventListener('click', toggle);
    }
    document.addEventListener('d313:langchange', function () {
      sync();
    });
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
    window.D313Site.getTemplate = current;
    window.D313Site.toggleTemplate = toggle;
  }
})();

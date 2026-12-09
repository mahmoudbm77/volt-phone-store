/* theme.js — light/dark toggle. Persists the choice; defaults to the OS setting. */
window.Store = window.Store || {};

Store.theme = (function () {
  var root = document.documentElement;
  var KEY = Store.config.storageKeys.theme;

  function current() {
    var explicit = root.getAttribute('data-theme');
    if (explicit) return explicit;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function set(theme) {
    root.setAttribute('data-theme', theme);
    Store.utils.storage.set(KEY, theme);
    var meta = Store.utils.$('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#090909' : '#E50914');
  }

  function init() {
    var btn = Store.utils.$('#theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () { set(current() === 'dark' ? 'light' : 'dark'); });
  }

  return { init: init, set: set, current: current };
})();

/* theme-init.js — runs in <head> before first paint.
   Restores the saved theme so the page never flashes the wrong colors. */
(function () {
  try {
    var saved = localStorage.getItem('store-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) { /* storage unavailable: fall back to OS preference */ }
})();

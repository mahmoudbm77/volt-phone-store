/* toast.js — tiny transient message at the bottom of the screen. */
window.Store = window.Store || {};

Store.toast = (function () {
  var timer = null;

  function show(text) {
    var el = Store.utils.$('#toast');
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    // restart the CSS animation
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    clearTimeout(timer);
    timer = setTimeout(function () { el.hidden = true; }, 2200);
  }

  return { show: show };
})();

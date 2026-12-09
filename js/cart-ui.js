/* cart-ui.js — drawer open/close, rendering cart lines, checkout form. */
window.Store = window.Store || {};

Store.cartUI = (function () {
  var u = Store.utils;
  var els = {};
  var lastFocus = null;

  function lineHTML(l) {
    var p = l.product;
    return '' +
      '<li class="cart-item" data-id="' + u.escapeHTML(p.id) + '">' +
        '<img src="' + u.escapeHTML(p.image) + '" alt="" width="64" height="64">' +
        '<div>' +
          '<div class="cart-item-name">' + u.escapeHTML(p.name) + '</div>' +
          '<div class="cart-item-price">' + u.formatPrice(p.price) + '</div>' +
          '<div class="qty">' +
            '<button type="button" data-act="dec" aria-label="تقليل الكمية">−</button>' +
            '<span aria-live="polite">' + l.qty + '</span>' +
            '<button type="button" data-act="inc" aria-label="زيادة الكمية">+</button>' +
          '</div>' +
        '</div>' +
        '<button class="remove-btn" type="button" data-act="remove" aria-label="حذف ' + u.escapeHTML(p.name) + '">' +
          '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>' +
        '</button>' +
      '</li>';
  }

  function render(state) {
    els.list.innerHTML = state.lines.map(lineHTML).join('');
    els.total.textContent = u.formatPrice(state.total);
    els.empty.hidden = state.lines.length > 0;
    els.foot.setAttribute('data-empty', state.lines.length === 0);

    els.count.textContent = state.count;
    var hadItems = !els.count.hidden;
    els.count.hidden = state.count === 0;
    if (state.count > 0 && hadItems) {
      els.count.classList.remove('bump'); void els.count.offsetWidth; els.count.classList.add('bump');
    }
  }

  function open() {
    lastFocus = document.activeElement;
    els.overlay.hidden = false;
    requestAnimationFrame(function () { els.overlay.classList.add('open'); els.drawer.classList.add('open'); });
    els.drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    els.close.focus();
  }

  function close() {
    els.overlay.classList.remove('open');
    els.drawer.classList.remove('open');
    els.drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    setTimeout(function () { els.overlay.hidden = true; }, 250);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function showError(msg) {
    els.error.textContent = msg;
    els.error.hidden = !msg;
    els.nameField.classList.toggle('invalid', !!msg);
  }

  function onSubmit(e) {
    e.preventDefault();
    var state = Store.cart.getState();
    if (!state.lines.length) return;

    var name = els.name.value.trim();
    if (name.length < 2) { showError('من فضلك اكتب اسمك الكامل.'); els.name.focus(); return; }
    showError('');

    Store.whatsapp.sendOrder(state, { name: name, note: els.note.value.trim() });
    Store.toast.show('جارٍ فتح واتساب لإرسال طلبك...');
  }

  function init() {
    els.drawer = u.$('#cart-drawer');
    els.overlay = u.$('#overlay');
    els.list = u.$('#cart-list');
    els.empty = u.$('#cart-empty');
    els.total = u.$('#cart-total');
    els.count = u.$('#cart-count');
    els.foot = u.$('#checkout-form');
    els.close = u.$('#cart-close');
    els.name = u.$('#customer-name');
    els.nameField = els.name.closest('.field');
    els.note = u.$('#customer-note');
    els.error = u.$('#form-error');

    u.$('#cart-open').addEventListener('click', open);
    els.close.addEventListener('click', close);
    els.overlay.addEventListener('click', close);
    u.$('#cart-browse').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && els.drawer.classList.contains('open')) close(); });

    // One delegated listener for quantity / remove buttons
    els.list.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      var id = btn.closest('.cart-item').getAttribute('data-id');
      var line = Store.cart.getState().lines.filter(function (l) { return l.product.id === id; })[0];
      var act = btn.getAttribute('data-act');
      if (act === 'inc') Store.cart.setQty(id, line.qty + 1);
      else if (act === 'dec') Store.cart.setQty(id, line.qty - 1);
      else if (act === 'remove') Store.cart.remove(id);
    });

    u.$('#cart-clear').addEventListener('click', function () {
      if (window.confirm('هل تريد تفريغ السلة؟')) Store.cart.clear();
    });

    els.name.addEventListener('input', function () { showError(''); });
    els.foot.addEventListener('submit', onSubmit);

    Store.cart.subscribe(render);
  }

  return { init: init, open: open, close: close };
})();

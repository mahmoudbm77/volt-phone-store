/* catalog.js — renders category chips + product grid, handles search/filter. */
window.Store = window.Store || {};

Store.catalog = (function () {
  var u = Store.utils;
  var ALL = 'الكل';
  var state = { category: ALL, query: '' };
  var els = {};

  function categories() {
    var seen = [ALL];
    Store.products.forEach(function (p) { if (seen.indexOf(p.category) === -1) seen.push(p.category); });
    return seen;
  }

  function renderFilters() {
    els.filters.innerHTML = categories().map(function (c) {
      return '<button class="chip" type="button" role="tab" data-cat="' + u.escapeHTML(c) + '" aria-selected="' + (c === state.category) + '">' + u.escapeHTML(c) + '</button>';
    }).join('');
  }

  function matches(p) {
    var inCat = state.category === ALL || p.category === state.category;
    var q = state.query.trim().toLowerCase();
    var inText = !q || (p.name + ' ' + p.description + ' ' + p.category).toLowerCase().indexOf(q) !== -1;
    return inCat && inText;
  }

  function cardHTML(p) {
    var badge = p.badge ? '<span class="badge">' + u.escapeHTML(p.badge) + '</span>' : '';
    var old = p.oldPrice ? '<del>' + u.formatPrice(p.oldPrice) + '</del>' : '';
    return '' +
      '<article class="product">' +
        '<div class="product-media">' + badge +
          '<img src="' + u.escapeHTML(p.image) + '" alt="' + u.escapeHTML(p.name) + '" loading="lazy" width="400" height="400">' +
        '</div>' +
        '<div class="product-body">' +
          '<span class="product-cat">' + u.escapeHTML(p.category) + '</span>' +
          '<h3 class="product-name">' + u.escapeHTML(p.name) + '</h3>' +
          '<p class="product-desc">' + u.escapeHTML(p.description) + '</p>' +
          '<div class="product-foot">' +
            '<span class="price">' + old + u.formatPrice(p.price) + '</span>' +
            '<button class="add-btn" type="button" data-add="' + u.escapeHTML(p.id) + '">أضف للسلة</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderGrid() {
    var list = Store.products.filter(matches);
    els.grid.innerHTML = list.map(cardHTML).join('');
    els.empty.hidden = list.length > 0;
  }

  function init() {
    els.filters = u.$('#filters');
    els.grid = u.$('#product-grid');
    els.empty = u.$('#empty-state');
    var search = u.$('#search');

    renderFilters();
    renderGrid();

    els.filters.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.getAttribute('data-cat');
      renderFilters();
      renderGrid();
    });

    search.addEventListener('input', function () { state.query = search.value; renderGrid(); });

    // Event delegation: one listener for every "add to cart" button
    els.grid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-add]');
      if (!btn) return;
      var id = btn.getAttribute('data-add');
      Store.cart.add(id, 1);
      var p = Store.products.filter(function (x) { return x.id === id; })[0];
      Store.toast.show('تمت إضافة «' + p.name + '» إلى السلة');
    });
  }

  return { init: init };
})();

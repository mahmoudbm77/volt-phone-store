/* cart.js — cart state + persistence. No DOM access here.
   Other modules subscribe to changes instead of polling. */
window.Store = window.Store || {};

Store.cart = (function () {
  var KEY = Store.config.storageKeys.cart;
  var items = load();          // [{ id, qty }]
  var listeners = [];

  function load() {
    try {
      var data = JSON.parse(Store.utils.storage.get(KEY) || '[]');
      if (!Array.isArray(data)) return [];
      return data.filter(function (i) { return i && i.id && i.qty > 0 && Store.products.some(function (p) { return p.id === i.id; }); });
    } catch (e) { return []; }
  }

  function save() {
    Store.utils.storage.set(KEY, JSON.stringify(items));
    listeners.forEach(function (fn) { fn(getState()); });
  }

  function find(id) { return items.filter(function (i) { return i.id === id; })[0]; }
  function product(id) { return Store.products.filter(function (p) { return p.id === id; })[0]; }

  function add(id, qty) {
    if (!product(id)) return;
    var line = find(id);
    if (line) line.qty += qty || 1; else items.push({ id: id, qty: qty || 1 });
    save();
  }

  function setQty(id, qty) {
    var line = find(id);
    if (!line) return;
    if (qty <= 0) { remove(id); return; }
    line.qty = Math.min(qty, 99);
    save();
  }

  function remove(id) {
    items = items.filter(function (i) { return i.id !== id; });
    save();
  }

  function clear() { items = []; save(); }

  /* Returns lines joined with product data, plus totals. */
  function getState() {
    var lines = items.map(function (i) {
      var p = product(i.id);
      return { product: p, qty: i.qty, subtotal: p.price * i.qty };
    });
    return {
      lines: lines,
      count: lines.reduce(function (n, l) { return n + l.qty; }, 0),
      total: lines.reduce(function (n, l) { return n + l.subtotal; }, 0)
    };
  }

  function subscribe(fn) { listeners.push(fn); fn(getState()); }

  return { add: add, setQty: setQty, remove: remove, clear: clear, getState: getState, subscribe: subscribe };
})();

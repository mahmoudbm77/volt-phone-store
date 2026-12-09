/* utils.js — small, stateless helpers shared by every module. */
window.Store = window.Store || {};

Store.utils = (function () {
  var cfg = Store.config;

  function $(selector, scope) { return (scope || document).querySelector(selector); }
  function $$(selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); }

  function formatPrice(value) {
    var n = Number(value) || 0;
    var text = n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    return text + ' ' + cfg.currency;
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function safeStorage() {
    return {
      get: function (key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
      set: function (key, val) { try { localStorage.setItem(key, val); } catch (e) { /* ignore */ } }
    };
  }

  return { $: $, $$: $$, formatPrice: formatPrice, escapeHTML: escapeHTML, storage: safeStorage() };
})();

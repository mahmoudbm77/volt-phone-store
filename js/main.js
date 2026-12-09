/* main.js — entry point. Wires modules together; contains no business logic. */
(function () {
  var u = Store.utils;
  var cfg = Store.config;

  function fillSiteInfo() {
    u.$$('[data-store-name]').forEach(function (el) { el.textContent = cfg.storeName; });
    u.$$('[data-store-hours]').forEach(function (el) { el.textContent = cfg.hours; });
    u.$$('[data-store-city]').forEach(function (el) { el.textContent = cfg.city; });
    u.$('#year').textContent = new Date().getFullYear();
    u.$('#footer-whatsapp').setAttribute('href', Store.whatsapp.contactUrl());
    document.title = cfg.storeName + ' | ملحقات الهواتف الذكية';
  }

  function start() {
    fillSiteInfo();
    Store.theme.init();
    Store.catalog.init();
    Store.cartUI.init();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

/* whatsapp.js — builds the order message and the wa.me link. */
window.Store = window.Store || {};

Store.whatsapp = (function () {
  var cfg = Store.config;
  var fmt = Store.utils.formatPrice;

  function buildMessage(state, customer) {
    var out = [];
    out.push('مرحباً ' + cfg.storeName + '، أودّ تقديم الطلب التالي:');
    out.push('');
    state.lines.forEach(function (l, i) {
      out.push((i + 1) + '. ' + l.product.name + ' × ' + l.qty + ' = ' + fmt(l.subtotal));
    });
    out.push('');
    out.push('الإجمالي: ' + fmt(state.total));
    out.push('');
    out.push('الاسم: ' + customer.name);
    if (customer.note) out.push('العنوان/ملاحظات: ' + customer.note);
    return out.join('\n');
  }

  function buildUrl(message) {
    return 'https://wa.me/' + cfg.whatsappNumber + '?text=' + encodeURIComponent(message);
  }

  function contactUrl() { return 'https://wa.me/' + cfg.whatsappNumber; }

  function sendOrder(state, customer) {
    var url = buildUrl(buildMessage(state, customer));
    window.open(url, '_blank', 'noopener');
  }

  return { buildMessage: buildMessage, buildUrl: buildUrl, contactUrl: contactUrl, sendOrder: sendOrder };
})();

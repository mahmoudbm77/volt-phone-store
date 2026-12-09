/* config.js — the only file you need to edit to rebrand the store. */
window.Store = window.Store || {};

Store.config = {
  storeName: 'فولت',

  // WhatsApp number in international format, digits only (no +, no spaces).
  // Example (Libya): 218 91 1234567  ->  '218911234567'
  whatsappNumber: '2189########',

  currency: 'د.ل',

  city: 'طرابلس، ليبيا',
  hours: 'يومياً من 9 صباحاً حتى 10 مساءً',

  // localStorage keys
  storageKeys: {
    cart: 'store-cart',
    theme: 'store-theme'
  }
};

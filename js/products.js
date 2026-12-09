/* products.js — product data only. Add, remove or edit items here.
   image: path to a file inside assets/img/products/
   oldPrice / badge are optional. */
window.Store = window.Store || {};

Store.products = [
  { id: 'case-armor',   name: 'جراب حماية مقوّى',          category: 'جرابات',   price: 45,  oldPrice: 60,  badge: 'خصم',     image: 'assets/img/products/case.svg',
    description: 'حماية ضد السقوط مع حواف مرتفعة للشاشة والكاميرا.' },
  { id: 'charger-65w',  name: 'شاحن سريع 65 واط',          category: 'شواحن',    price: 95,  badge: 'الأكثر مبيعاً', image: 'assets/img/products/charger.svg',
    description: 'منفذان USB-C وUSB-A لشحن الهاتف واللابتوب معاً.' },
  { id: 'cable-braided',name: 'كيبل USB-C مجدول 2 متر',    category: 'كوابل',    price: 25,  image: 'assets/img/products/cable.svg',
    description: 'نايلون مجدول مقاوم للقطع ويدعم الشحن السريع.' },
  { id: 'earbuds-pro',  name: 'سماعات لاسلكية Pro',        category: 'سماعات',   price: 180, oldPrice: 220, badge: 'جديد',    image: 'assets/img/products/earbuds.svg',
    description: 'عزل ضوضاء وبطارية تدوم حتى 30 ساعة مع العلبة.' },
  { id: 'powerbank-20k',name: 'باوربانك 20000 mAh',        category: 'باوربانك', price: 130, image: 'assets/img/products/powerbank.svg',
    description: 'شحن سريع ومنفذين، يكفي لعدة شحنات كاملة.' },
  { id: 'glass-9h',     name: 'حامي شاشة زجاج 9H',         category: 'حمايات',   price: 15,  image: 'assets/img/products/screen.svg',
    description: 'زجاج مقوّى مضاد للخدوش وبصمات الأصابع.' },
  { id: 'car-holder',   name: 'حامل هاتف للسيارة مغناطيسي', category: 'حوامل',   price: 40,  image: 'assets/img/products/holder.svg',
    description: 'تثبيت قوي على التكييف مع دوران 360 درجة.' },
  { id: 'wireless-pad', name: 'قاعدة شحن لاسلكي 15 واط',   category: 'شواحن',    price: 70,  image: 'assets/img/products/wireless.svg',
    description: 'شحن لاسلكي سريع متوافق مع أغلب الهواتف الحديثة.' }
];

/* KYRGYZ WORK — progressive enhancements. Safe on every page. */
(function () {
  'use strict';

  var year = document.getElementById('kw-year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Mark the current page in the navigation.
  var isLocalPreview = location.protocol === 'file:' || location.protocol === 'oc-preview:' ||
    /(?:index|preview)\.html$/.test(location.pathname);
  var path = isLocalPreview ? '/' : ((location.pathname || '/').replace(/\/$/, '') || '/');
  var links = document.querySelectorAll('.navlinks a');
  Array.prototype.forEach.call(links, function (a) {
    var href = (a.getAttribute('href') || '/').replace(/\/$/, '') || '/';
    if (href === path || (path.indexOf('/help') === 0 && href === '/help')) {
      a.setAttribute('aria-current', 'page');
    }
  });

  // Keep the floating WhatsApp control labelled in the active language.
  var wa = document.querySelector('.floatwa');
  if (wa) {
    var labels = {
      en: 'Contact us on WhatsApp',
      ur: 'واٹس ایپ پر رابطہ کریں',
      ru: 'Написать в WhatsApp'
    };
    var update = function () {
      var lang = document.documentElement.lang || 'en';
      wa.setAttribute('aria-label', labels[lang] || labels.en);
    };
    update();
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.addEventListener('click', function () { window.setTimeout(update, 0); });
    });
  }
})();

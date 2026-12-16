/* KYRGYZ WORK — progressive enhancements. Safe on every page. */
(function () {
  'use strict';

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

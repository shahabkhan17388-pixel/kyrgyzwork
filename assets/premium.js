/* KYRGYZ WORK — premium progressive enhancement. Safe on every page. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reveal on scroll */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.kw-reveal'));
  function showAll() {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
  }
  if (!reveals.length) {
    // nothing to do
  } else if (reduce || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  /* Make worker registration reachable from every page's existing navigation */
  var nav = document.querySelector('.navlinks');
  if (nav && !nav.querySelector('a[href="/worker-registration/"]')) {
    var link = document.createElement('a');
    link.href = '/worker-registration/';
    link.innerHTML = '<span data-locale="en">Worker Registration</span>' +
      '<span data-locale="ur">کارکن رجسٹریشن</span>' +
      '<span data-locale="ru">Регистрация работника</span>';
    var jobsLink = nav.querySelector('a[href="/jobs/"]');
    if (jobsLink && jobsLink.nextSibling) nav.insertBefore(link, jobsLink.nextSibling);
    else nav.appendChild(link);
    var currentLang = document.documentElement.lang || 'en';
    Array.prototype.forEach.call(link.querySelectorAll('[data-locale]'), function (span) {
      span.hidden = span.getAttribute('data-locale') !== currentLang;
    });
  }

  /* Subtle header state on scroll */
  var header = document.querySelector('body > header');
  if (header) {
    var updateHeader = function () {
      header.classList.toggle('kw-scrolled', (window.pageYOffset || document.documentElement.scrollTop) > 8);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* Localized placeholders and option labels */
  var placeholderMap = {
    en: 'data-ph-en', ur: 'data-ph-ur', ru: 'data-ph-ru'
  };
  var textMap = {
    en: 'data-text-en', ur: 'data-text-ur', ru: 'data-text-ru'
  };
  function localizeDynamicText() {
    var lang = document.documentElement.lang || 'en';
    if (!placeholderMap[lang]) lang = 'en';
    Array.prototype.forEach.call(document.querySelectorAll('[data-ph-en]'), function (el) {
      var value = el.getAttribute(placeholderMap[lang]);
      if (value != null) el.setAttribute('placeholder', value);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-text-en]'), function (el) {
      var value = el.getAttribute(textMap[lang]);
      if (value != null && el.textContent !== value) el.textContent = value;
    });
  }
  localizeDynamicText();
  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (btn) {
    btn.addEventListener('click', function () { window.setTimeout(localizeDynamicText, 0); });
  });

  /* Generic copy buttons */
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-target]'), function (btn) {
    btn.addEventListener('click', function () {
      var target = document.querySelector(btn.getAttribute('data-copy-target'));
      if (!target) return;
      var text = (target.innerText || target.textContent || '').replace(/\s+\n/g, '\n').trim();
      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        var old = btn.textContent;
        btn.textContent = btn.getAttribute('data-copied-text') || 'Copied';
        window.setTimeout(function () { btn.textContent = old; }, 1800);
      }).catch(function () { /* clipboard unavailable — silent fallback */ });
    });
  });
})();

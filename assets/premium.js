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

  /* ---------- header polish: utility bar, CTA, progress and mobile backdrop ---------- */
  var header = document.querySelector('body > header');
  if (header) {
    if (!document.querySelector('.kw-topbar')) {
      var bar = document.createElement('div');
      bar.className = 'kw-topbar';
      bar.innerHTML = '<div class="kw-topbar__inner kw-container">' +
        '<span><span data-locale="en">Bishkek, Kyrgyzstan · employer-funded recruitment</span>' +
        '<span data-locale="ur">بشکیک، کرغزستان · بھرتی کے اخراجات آجر ادا کرتا ہے</span>' +
        '<span data-locale="ru">Бишкек, Кыргызстан · подбор оплачивается работодателем</span></span>' +
        '<a href="https://wa.me/996555746401" target="_blank" rel="noopener">WhatsApp · +996 555 746 401</a></div>';
      header.parentNode.insertBefore(bar, header);
    }

    var nav = document.querySelector('.navlinks');
    var navright = document.querySelector('.navright');
    if (navright && !navright.querySelector('.kw-nav-cta')) {
      var cta = document.createElement('a');
      cta.className = 'kw-nav-cta';
      cta.href = '/worker-registration/';
      cta.innerHTML = '<span data-locale="en">Register</span>' +
        '<span data-locale="ur">رجسٹر</span>' +
        '<span data-locale="ru">Регистрация</span>';
      var langBox = navright.querySelector('.lang');
      if (langBox) navright.insertBefore(cta, langBox);
      else navright.appendChild(cta);
    }

    var progress = document.createElement('div');
    progress.className = 'kw-scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    header.appendChild(progress);
    var updateProgress = function () {
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.min(100, Math.max(0, ((window.pageYOffset || document.documentElement.scrollTop) / max) * 100));
      progress.style.setProperty('--kw-progress', pct.toFixed(2) + '%');
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    if (nav && !document.querySelector('.kw-nav-backdrop')) {
      var backdrop = document.createElement('div');
      backdrop.className = 'kw-nav-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(backdrop);
      var syncBackdrop = function () {
        backdrop.classList.toggle('is-open', nav.classList.contains('open'));
      };
      var menu = document.querySelector('.menu');
      if (menu) {
        if (!nav.id) nav.id = 'primary-navigation';
        menu.setAttribute('aria-controls', nav.id);
        menu.addEventListener('click', function () { window.setTimeout(syncBackdrop, 0); });
      }
      nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) window.setTimeout(syncBackdrop, 0);
      });
      backdrop.addEventListener('click', function () {
        nav.classList.remove('open');
        if (menu) {
          menu.setAttribute('aria-expanded', 'false');
          menu.setAttribute('aria-label', 'Open menu');
        }
        syncBackdrop();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') window.setTimeout(syncBackdrop, 0);
      });
    }

    /* Mark the active navigation item on every page, including job pages. */
    if (location.protocol !== 'file:') {
      var path = (location.pathname || '/').replace(/\/$/, '') || '/';
      Array.prototype.forEach.call(document.querySelectorAll('.navlinks a'), function (a) {
        var href = (a.getAttribute('href') || '/').replace(/\/$/, '') || '/';
        if (href === path || (path.indexOf('/help') === 0 && href === '/help') || (path.indexOf('/jobs') === 0 && href === '/jobs')) {
          a.setAttribute('aria-current', 'page');
        }
      });
    }
  }

  /* Keep floating WhatsApp labels consistent with visible text. */
  Array.prototype.forEach.call(document.querySelectorAll('.floatwa,.whatsapp-float'), function (wa) {
    var labels = {
      en: 'Contact us on WhatsApp',
      ur: 'واٹس ایپ پر رابطہ کریں',
      ru: 'Написать в WhatsApp'
    };
    var lang = document.documentElement.lang || 'en';
    var visible = (wa.innerText || wa.textContent || 'WhatsApp').trim();
    wa.setAttribute('aria-label', (labels[lang] || labels.en) + ' — ' + visible);
  });

  /* ---------- premium job pages ---------- */
  var onJobs = /(^|\/)jobs(\/|$)/.test(location.pathname);
  if (onJobs) {
    document.body.classList.add('kw-jobs-page');

    var jobHero = document.querySelector('main .hero');
    if (jobHero) {
      var art = document.createElement('div');
      art.className = 'kw-job-hero-art';
      art.setAttribute('aria-hidden', 'true');
      art.innerHTML =
        '<div class="kw-job-hero-art__ring"></div>' +
        '<div class="kw-job-hero-card">' +
        '<div class="kw-job-hero-card__head"><i></i><i></i><i></i></div>' +
        '<div class="kw-job-hero-card__line kw-job-hero-card__line--gold"></div>' +
        '<div class="kw-job-hero-card__line"></div>' +
        '<div class="kw-job-hero-card__line kw-job-hero-card__line--short"></div>' +
        '<div class="kw-job-hero-card__line"></div>' +
        '<div class="kw-job-hero-card__foot"><b>✓</b>' +
        '<span data-locale="en">Written terms first</span>' +
        '<span data-locale="ur">پہلے تحریری شرائط</span>' +
        '<span data-locale="ru">Сначала письменные условия</span></div></div>' +
        '<div class="kw-job-hero-art__badge">' +
        '<span data-locale="en">Employer-funded</span>' +
        '<span data-locale="ur">آجر کی مالی مدد</span>' +
        '<span data-locale="ru">Оплачивается работодателем</span></div>' +
        '<div class="kw-job-hero-art__badge kw-job-hero-art__badge--b">' +
        '<span data-locale="en">3 languages</span>' +
        '<span data-locale="ur">3 زبانیں</span>' +
        '<span data-locale="ru">3 языка</span></div>';
      jobHero.appendChild(art);

      var trust = document.createElement('div');
      trust.className = 'kw-job-trust';
      trust.innerHTML = '<div class="kw-container kw-job-trust__track">' +
        '<span class="kw-job-trust__item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg><span data-locale="en">No worker placement fee</span><span data-locale="ur">کارکن سے پلیسمنٹ فیس نہیں</span><span data-locale="ru">Работник не платит за подбор</span></span>' +
        '<span class="kw-job-trust__item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"/></svg><span data-locale="en">Transparent process</span><span data-locale="ur">شفاف طریقہ کار</span><span data-locale="ru">Прозрачный процесс</span></span>' +
        '<span class="kw-job-trust__item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg><span data-locale="en">English · Urdu · Russian</span><span data-locale="ur">انگریزی · اردو · روسی</span><span data-locale="ru">Английский · Урду · Русский</span></span>' +
        '<span class="kw-job-trust__item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg><span data-locale="en">Written terms before travel</span><span data-locale="ur">سفر سے پہلے تحریری شرائط</span><span data-locale="ru">Условия письменно до поездки</span></span>' +
        '</div>';
      jobHero.parentNode.insertBefore(trust, jobHero.nextSibling);
    }

    var jobReveals = Array.prototype.slice.call(document.querySelectorAll('.job-card,.step,.panel'));
    if (jobReveals.length) {
      if (reduce || !('IntersectionObserver' in window)) {
        jobReveals.forEach(function (el) { el.classList.add('in-view'); });
      } else {
        var jobObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              jobObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
        jobReveals.forEach(function (el, i) {
          el.classList.add('kw-reveal');
          el.setAttribute('data-delay', String((i % 4) + 1));
          jobObserver.observe(el);
        });
      }
    }
  }
})();

/* KYRGYZ WORK — playful, accessible enhancements for the visa calculator. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DAY = 86400000;
  var labels = {
    en: {
      tryIt: 'Try an example:',
      days30: '30 days ago', months3: '3 months ago', year1: '1 year ago', valid: 'Valid visa',
      timeline: 'Overstay timeline',
      safe: 'Your visa is inside the safe zone.',
      low: 'Early overstay — confirm the current rules.',
      mid: 'Longer overstay — check the next fee band.',
      high: 'Long overstay — personal advice is recommended.',
      copy: 'Copy summary', copied: 'Copied',
      celebrate: 'Estimate ready'
    },
    ur: {
      tryIt: 'مثال آزمائیں:',
      days30: '30 دن پہلے', months3: '3 ماہ پہلے', year1: '1 سال پہلے', valid: 'درست ویزا',
      timeline: 'زائد قیام کی ٹائم لائن',
      safe: 'آپ کی ویزا محفوظ حد میں ہے۔',
      low: 'معمولی زائد قیام — موجودہ قواعد تصدیق کریں۔',
      mid: 'طویل زائد قیام — اگلی فیس حد دیکھیں۔',
      high: 'بہت طویل زائد قیام — ذاتی مشورہ تجویز ہے۔',
      copy: 'خلاصہ کاپی کریں', copied: 'کاپی ہو گیا',
      celebrate: 'تخمینہ تیار'
    },
    ru: {
      tryIt: 'Попробуйте пример:',
      days30: '30 дней назад', months3: '3 мес. назад', year1: '1 год назад', valid: 'Виза действует',
      timeline: 'Срок просрочки',
      safe: 'Ваша виза в безопасном диапазоне.',
      low: 'Небольшая просрочка — уточните текущие правила.',
      mid: 'Длительная просрочка — проверьте следующий тариф.',
      high: 'Большая просрочка — нужна индивидуальная консультация.',
      copy: 'Копировать итог', copied: 'Скопировано',
      celebrate: 'Расчёт готов'
    }
  };

  function lang() {
    var l = document.documentElement.lang || 'en';
    return labels[l] ? l : 'en';
  }
  function t() { return labels[lang()]; }
  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }
  function utc(y, m, d) { return new Date(Date.UTC(y, m, d)); }
  function shift(days) {
    var now = new Date();
    var base = utc(now.getFullYear(), now.getMonth(), now.getDate());
    var d = new Date(base.getTime() + days * DAY);
    return [d.getUTCFullYear(), String(d.getUTCMonth() + 1).padStart(2, '0'), String(d.getUTCDate()).padStart(2, '0')].join('-');
  }
  function shiftMonths(months) {
    var now = new Date();
    var d = utc(now.getFullYear(), now.getMonth() - months, Math.min(now.getDate(), 28));
    return [d.getUTCFullYear(), String(d.getUTCMonth() + 1).padStart(2, '0'), String(d.getUTCDate()).padStart(2, '0')].join('-');
  }
  function overstayDays(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return 0;
    var parts = value.split('-').map(Number);
    var expiry = utc(parts[0], parts[1] - 1, parts[2]);
    var now = new Date();
    var todayUTC = utc(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.floor((todayUTC - expiry) / DAY));
  }
  function statusFor(days) {
    var c = t();
    if (!days) return { pct: 4, text: c.safe };
    if (days <= 30) return { pct: Math.max(8, Math.round(days / 365 * 100)), text: c.low };
    if (days <= 180) return { pct: Math.min(95, Math.round(days / 365 * 100)), text: c.mid };
    return { pct: 100, text: c.high };
  }

  /* Quick example chips */
  var presets = [
    { key: 'days30', value: function () { return shift(-30); } },
    { key: 'months3', value: function () { return shiftMonths(3); } },
    { key: 'year1', value: function () { return shiftMonths(12); } },
    { key: 'valid', value: function () { return shift(20); } }
  ];

  Array.prototype.forEach.call(document.querySelectorAll('input[type="date"]'), function (input) {
    if (!input.id) return;
    var panel = input.closest('[data-calc-panel]');
    if (!panel) return;

    var wrap = el('div', 'kw-fun-quick');
    var lead = el('span', 'kw-fun-lead');
    lead.setAttribute('data-fun-lead', '');
    wrap.appendChild(lead);

    presets.forEach(function (preset) {
      var chip = el('button', 'kw-fun-chip');
      chip.type = 'button';
      chip.setAttribute('data-fun-key', preset.key);
      chip.addEventListener('click', function () {
        input.value = preset.value();
        input.dispatchEvent(new Event('change', { bubbles: true }));
        if (!reduce && input.scrollIntoView) input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      wrap.appendChild(chip);
    });
    input.parentNode.insertBefore(wrap, input.nextSibling);

    var meter = el('div', 'kw-fun-meter');
    meter.setAttribute('data-fun-meter', '');
    meter.setAttribute('aria-hidden', 'true');
    meter.innerHTML = '<div class="kw-fun-meter__ring" data-fun-ring><b>0%</b></div>' +
      '<div class="kw-fun-meter__text"><strong data-fun-meter-label></strong><span data-fun-meter-note></span></div>';
    input.parentNode.insertBefore(meter, wrap.nextSibling);
    panel.setAttribute('data-fun-panel', '');
  });

  function updateMeters() {
    var c = t();
    Array.prototype.forEach.call(document.querySelectorAll('[data-fun-panel]'), function (panel) {
      var input = panel.querySelector('input[type="date"]');
      var meter = panel.querySelector('[data-fun-meter]');
      if (!input || !meter) return;
      var days = overstayDays(input.value);
      var s = statusFor(days);
      var ring = panel.querySelector('[data-fun-ring]');
      var label = panel.querySelector('[data-fun-meter-label]');
      var note = panel.querySelector('[data-fun-meter-note]');
      if (ring) {
        ring.style.setProperty('--p', s.pct);
        var b = ring.querySelector('b');
        if (b) b.textContent = days ? Math.min(100, days) + 'd' : 'OK';
      }
      if (label) label.textContent = c.timeline + (days ? ' · ' + days : '');
      if (note) note.textContent = s.text;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-fun-lead]'), function (node) {
      node.textContent = t().tryIt;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-fun-key]'), function (chip) {
      chip.textContent = t()[chip.getAttribute('data-fun-key')];
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-fun-copy]'), function (btn) {
      var copied = btn.getAttribute('data-fun-copied') === '1';
      btn.textContent = copied ? t().copied : t().copy;
    });
  }
  updateMeters();

  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (btn) {
    btn.addEventListener('click', function () { window.setTimeout(updateMeters, 0); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('input[type="date"]'), function (input) {
    input.addEventListener('input', updateMeters);
    input.addEventListener('change', updateMeters);
  });

  /* Copy summary buttons + restrained celebration */
  Array.prototype.forEach.call(document.querySelectorAll('[data-calc-result]'), function (panel) {
    var copy = el('button', 'kw-btn kw-btn--outline kw-btn--sm kw-fun-copy');
    copy.type = 'button';
    copy.setAttribute('data-fun-copy', '');
    copy.textContent = t().copy;
    copy.addEventListener('click', function () {
      var lines = [];
      var title = panel.querySelector('h2, h3');
      if (title) lines.push(title.innerText.trim());
      Array.prototype.forEach.call(panel.querySelectorAll('[data-out]'), function (node) {
        var text = (node.innerText || node.textContent || '').trim();
        if (text && text !== '-' && lines.indexOf(text) === -1) lines.push(text);
      });
      var text = lines.join('\n');
      var done = function () {
        copy.setAttribute('data-fun-copied', '1');
        copy.textContent = t().copied;
        window.setTimeout(function () {
          copy.removeAttribute('data-fun-copied');
          copy.textContent = t().copy;
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      }
    });
    panel.appendChild(copy);

    var seen = !panel.hidden;
    new MutationObserver(function () {
      if (!panel.hidden && !seen && !reduce) {
        celebrate(panel);
        seen = true;
      }
      if (panel.hidden) seen = false;
      updateMeters();
    }).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  });

  function celebrate(panel) {
    var box = el('div', 'kw-confetti');
    box.setAttribute('aria-hidden', 'true');
    document.body.appendChild(box);
    var colors = ['#d7b169', '#f5dfae', '#103654', '#0b7754'];
    var rect = panel.getBoundingClientRect();
    var originX = rect.left + rect.width / 2;
    var originY = Math.max(40, rect.top + 40);
    for (var i = 0; i < 18; i++) {
      var piece = el('i');
      piece.style.cssText = 'position:absolute;left:' + originX + 'px;top:' + originY + 'px;width:8px;height:8px;border-radius:2px;background:' + colors[i % colors.length] +
        ';transform:translate(-50%,-50%);animation:kwConfetti ' + (900 + (i % 5) * 110) + 'ms cubic-bezier(.2,.8,.3,1) ' + (i * 24) + 'ms both;--x:' + ((i % 2 ? 1 : -1) * (40 + (i * 17) % 160)) + 'px;--y:' + (90 + (i * 31) % 190) + 'px;--r:' + ((i * 47) % 540) + 'deg';
      box.appendChild(piece);
    }
    window.setTimeout(function () { box.remove(); }, 1900);
  }
})();

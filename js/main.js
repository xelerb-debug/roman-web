/* =========================================================
   Román Moreno · Webs para negocios de la sierra
   Comportamiento de la página: modo noche, ejemplos,
   búsquedas, calculadora y formulario de WhatsApp.
   ========================================================= */
(function () {
  'use strict';

  /* Tu número de WhatsApp: prefijo de país + número, sin espacios ni "+" */
  var PHONE = '34634852066';

  /* Idioma de la página: <html lang="es"> o <html lang="en"> */
  var EN = document.documentElement.lang === 'en';
  var T = EN ? {
    plans: {
      google: 'Google Business Profile (€49)',
      sencilla: 'Simple website (€149)',
      completa: 'Full website (€290)',
      mantenimiento: 'Maintenance (€12/month)',
      renovar: 'Redo my website'
    },
    themeDark: 'Show the page in day mode', themeLight: 'Show the page in night mode',
    themeDarkT: 'Day mode', themeLightT: 'Night mode',
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], calLabel: 'Sample calendar', free: 'Free', busy: 'Booked',
    where: 'Find us', wa: 'Message us on WhatsApp',
    planHint: 'Recommended package: ', want: 'I want a website like this',
    likeMsg: function (tab) { return 'I like the ' + tab.toLowerCase() + ' example.'; },
    searches: [
      'where to eat in Riopar',
      'cottage Riopar with fireplace',
      'bakery Elche de la Sierra',
      'canyoning Sierra de Alcaraz',
      'kayak tour near me',
      'hairdresser Elche de la Sierra'
    ],
    locale: 'en-GB', money: function (n) { return '€' + n; },
    month: ' month.', months: ' months.',
    pays: function (w, m, unit) { return 'The full website (€' + w + ') pays for itself in about ' + m + unit; },
    small: 'With these numbers, start with the Google Business Profile (€49) or the simple website (€149).',
    missing: 'Write your name and your business name so I can prepare the message.',
    msg: function (n, b, town, plan, extra) {
      return 'Hi Román, I\'m ' + n + ' from ' + b + (town ? ' (' + town + ')' : '') + '. I\'d like to see a free sample website.' +
        (plan ? ' I\'m interested in: ' + plan + '.' : '') + (extra ? ' ' + extra : '');
    },
    opening: 'Opening WhatsApp with your message. If it doesn\'t open, ', here: 'tap here', orMail: ' or email me at xelerb@gmail.com.'
  } : {
    plans: {
      google: 'Ficha de Google (49 €)',
      sencilla: 'Web sencilla (149 €)',
      completa: 'Web completa (290 €)',
      mantenimiento: 'Mantenimiento (12 €/mes)',
      renovar: 'Renovar mi web'
    },
    themeDark: 'Ver la página de día', themeLight: 'Ver la página de noche',
    themeDarkT: 'Ver de día', themeLightT: 'Ver de noche',
    days: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], calLabel: 'Calendario de ejemplo', free: 'Libre', busy: 'Ocupado',
    where: 'Dónde estamos', wa: 'Escríbenos por WhatsApp',
    planHint: 'Paquete recomendado: ', want: 'Quiero una web así',
    likeMsg: function (tab) { return 'Me gusta el ejemplo de ' + tab.toLowerCase() + '.'; },
    searches: [
      'dónde comer en Riopar',
      'casa rural Riopar con chimenea',
      'panadería Elche de la Sierra',
      'barranquismo Sierra de Alcaraz',
      'taller mecánico cerca de mí',
      'peluquería Elche de la Sierra'
    ],
    locale: 'es-ES', money: function (n) { return n + ' €'; },
    month: ' mes.', months: ' meses.',
    pays: function (w, m, unit) { return 'La web completa (' + w + ' €) se paga sola en unos ' + m + unit; },
    small: 'Con estas cifras, lo mejor es empezar por la ficha de Google (49 €) o la web sencilla (149 €).',
    missing: 'Escribe tu nombre y el nombre de tu negocio para preparar el mensaje.',
    msg: function (n, b, town, plan, extra) {
      return 'Hola, Román. Soy ' + n + ', de ' + b + (town ? ' (' + town + ')' : '') + '. Me gustaría ver una web de muestra.' +
        (plan ? ' Me interesa: ' + plan + '.' : '') + (extra ? ' ' + extra : '');
    },
    opening: 'Abriendo WhatsApp con tu mensaje. Si no se abre, ', here: 'pulsa aquí', orMail: ' o escríbeme a xelerb@gmail.com.'
  };
  var PLANS = T.plans;

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------- Modo día / noche ---------- */
  var root = document.documentElement;
  var themeBtn = $('#theme');
  var themeMeta = $('meta[name="theme-color"]');
  function paintTheme(t) {
    var dark = t === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? T.themeDark : T.themeLight);
    themeBtn.title = dark ? T.themeDarkT : T.themeLightT;
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0b1726' : '#f4f6f1');
  }
  if (themeBtn) {
    paintTheme(root.getAttribute('data-theme'));
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      paintTheme(next);
    });
  }

  /* ---------- Cabecera con línea al bajar ---------- */
  var top = $('#top');
  var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Webs de ejemplo ---------- */
  var demos = window.DEMOS || [];
  var tabs = $('#tabs');
  var screen = $('#screen');
  var why = $('#why');
  var current = 0;

  var ICONS = {
    casa: function (c) {
      return '<path d="M118 126V98l32-22 32 22v28Z" fill="#fff"/><path d="M110 100l40-28 40 28" fill="none" stroke="' + c.accent + '" stroke-width="7" stroke-linejoin="round"/><rect x="143" y="106" width="14" height="20" fill="' + c.color + '"/><rect x="126" y="102" width="10" height="10" fill="' + c.color + '" opacity=".6"/><rect x="164" y="102" width="10" height="10" fill="' + c.color + '" opacity=".6"/>';
    },
    meson: function (c) {
      return '<rect x="116" y="96" width="68" height="30" fill="#fff"/><path d="M110 96h80l-7-14h-66Z" fill="' + c.accent + '"/><path d="M128 82v14M140 82v14M152 82v14M164 82v14M176 82v14" stroke="#fff" stroke-width="5"/><path d="M142 126v-16q8-8 16 0v16Z" fill="' + c.color + '"/>';
    },
    aventura: function (c) {
      return '<path d="M118 126 150 84l32 42Z" fill="' + c.accent + '"/><path d="M150 84l-9 42h18Z" fill="#fff" opacity=".7"/><path d="M96 120q24-10 48 0q-24 6-48 0Z" fill="#fff"/><path d="M98 108l44 22" stroke="#fff" stroke-width="3"/>';
    },
    horno: function (c) {
      return '<ellipse cx="150" cy="114" rx="38" ry="15" fill="' + c.accent + '"/><path d="M128 110l9-9M145 106l9-9M162 108l9-9" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="112" cy="124" rx="16" ry="6" fill="#fff" opacity=".85"/><ellipse cx="190" cy="124" rx="16" ry="6" fill="#fff" opacity=".85"/>';
    }
  };

  function miniScene(d) {
    var icon = ICONS[d.icon] ? ICONS[d.icon](d) : '';
    return '<svg viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="300" height="140" fill="#e8f3ef"/>' +
      '<circle cx="246" cy="36" r="16" fill="' + d.accent + '"/>' +
      '<path d="M0 92 40 58l40 22 50-40 50 35 50-25 70 35V140H0Z" fill="' + d.color + '" opacity=".28"/>' +
      '<path d="M0 112 50 84l50 16 60-28 60 26 50-16 30 13V140H0Z" fill="' + d.color + '" opacity=".55"/>' +
      '<path d="M0 140V126Q75 112 150 124T300 120V140Z" fill="' + d.color + '"/>' +
      icon + '</svg>';
  }

  function miniMap(d) {
    return '<svg viewBox="0 0 300 116" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="300" height="116" fill="#eef2ec"/>' +
      '<path d="M-10 84Q70 60 150 74T310 60" fill="none" stroke="#cfe7e3" stroke-width="9"/>' +
      '<path d="M-10 40Q90 54 160 40T310 30" fill="none" stroke="#fff" stroke-width="8"/>' +
      '<path d="M120 -10 135 126" fill="none" stroke="#fff" stroke-width="6"/>' +
      '<path d="M150 62c-8-10-12-17-12-22a12 12 0 0 1 24 0c0 5-4 12-12 22Z" fill="' + d.color + '"/>' +
      '<circle cx="150" cy="40" r="4.5" fill="#fff"/>' +
      '<text x="170" y="52" font-family="Atkinson Hyperlegible, sans-serif" font-size="12" font-weight="700" fill="#33443f">' + esc(d.place) + '</text>' +
      '</svg>';
  }

  function calendar(cal) {
    var head = T.days.map(function (h) { return '<span class="h">' + h + '</span>'; }).join('');
    var cells = '';
    for (var e = 0; e < cal.offset; e++) cells += '<span class="e"></span>';
    for (var day = 1; day <= cal.days; day++) {
      var busy = cal.busy.indexOf(day) !== -1;
      cells += '<span' + (busy ? ' class="busy"' : '') + '>' + day + '</span>';
    }
    return '<div class="d-cal" aria-label="' + T.calLabel + '">' + head + cells + '</div>' +
      '<div class="d-legend"><span><i style="background:#e9f4ee"></i>' + T.free + '</span><span><i style="background:#f1f1f1"></i>' + T.busy + '</span></div>';
  }

  function renderScreen(d) {
    var html =
      '<div class="d-bar"><span>' + esc(d.name) + '</span><span class="d-burger" aria-hidden="true"></span></div>' +
      '<div class="d-hero">' + miniScene(d) + '</div>' +
      '<div class="d-body">' +
        '<p class="d-place">' + esc(d.place) + '</p>' +
        '<h3>' + esc(d.name) + '</h3>' +
        '<p>' + esc(d.tagline) + '</p>' +
        '<span class="d-btn">' + esc(d.cta) + '</span>' +
        '<div class="d-chips">' + d.chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' +
      '</div>';
    d.sections.forEach(function (s) {
      html += '<div class="d-sec"><h4>' + esc(s.title) + '</h4>';
      if (s.calendar) {
        html += calendar(s.calendar);
      } else {
        html += s.rows.map(function (r) {
          return '<div class="d-row"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>';
        }).join('');
      }
      html += '</div>';
    });
    html += '<div class="d-sec"><h4>' + T.where + '</h4><div class="d-map">' + miniMap(d) + '</div></div>';
    html += '<div class="d-wa"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/></svg>' + T.wa + '</div>';
    screen.style.setProperty('--c', d.color);
    screen.innerHTML = html;
    screen.scrollTop = 0;
  }

  function renderWhy(d) {
    var plan = PLANS[d.why.plan] || '';
    why.innerHTML =
      '<h3>' + esc(d.why.title) + '</h3>' +
      '<ul>' + d.why.items.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' +
      (plan ? '<p class="plan-hint">' + T.planHint + '<b>' + esc(plan) + '</b></p>' : '') +
      '<a class="btn" href="#contacto" data-plan="' + esc(d.why.plan) + '" data-msg="' + esc(T.likeMsg(d.tab)) + '">' + T.want + '</a>';
  }

  function show(i, focus) {
    if (!demos[i]) return;
    current = i;
    $$('[role="tab"]', tabs).forEach(function (b, j) {
      var on = j === i;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    screen.setAttribute('aria-labelledby', 'tab-' + demos[i].id);
    renderScreen(demos[i]);
    renderWhy(demos[i]);
    if (focus) tabs.children[i].focus();
  }

  if (tabs && screen && demos.length) {
    tabs.innerHTML = demos.map(function (d, i) {
      return '<button type="button" role="tab" id="tab-' + d.id + '" aria-controls="screen" aria-selected="false" tabindex="-1" data-i="' + i + '">' + esc(d.tab) + '</button>';
    }).join('');
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('[role="tab"]');
      if (b) show(+b.getAttribute('data-i'));
    });
    tabs.addEventListener('keydown', function (e) {
      var n = null, last = demos.length - 1;
      if (e.key === 'ArrowRight') n = current === last ? 0 : current + 1;
      if (e.key === 'ArrowLeft') n = current === 0 ? last : current - 1;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = last;
      if (n !== null) { e.preventDefault(); show(n, true); }
    });
    show(0);

    /* las tiendas de la calle abren su ejemplo */
    $$('.shop[data-demo]').forEach(function (a) {
      a.addEventListener('click', function () { show(+a.getAttribute('data-demo')); });
    });
  }

  /* ---------- Búsquedas que se escriben solas ---------- */
  var typed = $('#typed');
  var SEARCHES = T.searches;
  if (typed && !reduceMotion && 'IntersectionObserver' in window) {
    var si = 0, sj = SEARCHES[0].length, deleting = true, timer = null, running = false;
    var tick = function () {
      var s = SEARCHES[si];
      if (deleting) {
        sj--;
        typed.textContent = s.slice(0, sj);
        if (sj <= 0) { deleting = false; si = (si + 1) % SEARCHES.length; timer = setTimeout(tick, 380); return; }
        timer = setTimeout(tick, 26);
      } else {
        sj++;
        typed.textContent = s.slice(0, sj);
        if (sj >= s.length) { deleting = true; timer = setTimeout(tick, 1900); return; }
        timer = setTimeout(tick, 55 + Math.random() * 70);
      }
    };
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      if (visible && !running) { running = true; timer = setTimeout(tick, 1400); }
      if (!visible && running) { running = false; clearTimeout(timer); }
    }).observe(typed);
  }

  /* ---------- Calculadora de comisiones ---------- */
  var calc = $('#calc');
  if (calc) {
    var WEB_COMPLETA = 290;
    var money = function (n) { return T.money(Math.round(n).toLocaleString(T.locale)); };
    var updateCalc = function () {
      var price = +calc.price.value;
      var nights = +calc.nights.value;
      var fee = +calc.fee.value;
      var direct = +calc.direct.value;
      calc.oPrice.value = T.money(price);
      calc.oNights.value = String(nights);
      calc.oFee.value = fee + ' %';
      calc.oDirect.value = direct + ' %';

      var commission = price * nights * fee / 100;   // lo que se lleva la plataforma al mes
      var saving = commission * direct / 100;        // lo que te ahorras al mes con reservas directas
      $('#cMes').textContent = money(commission);
      $('#cAno').textContent = money(saving * 12);
      var months = saving > 0 ? Math.ceil(WEB_COMPLETA / saving) : Infinity;
      $('#cPay').textContent = months <= 24
        ? T.pays(WEB_COMPLETA, months, months === 1 ? T.month : T.months)
        : T.small;
    };
    calc.addEventListener('input', updateCalc);
    updateCalc();
  }

  /* ---------- Botones que eligen paquete en el formulario ---------- */
  var form = $('#f');
  var planSelect = $('#plan');
  var msgField = $('#mensaje');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-plan]');
    if (!a || !planSelect) return;
    planSelect.value = a.getAttribute('data-plan');
    var msg = a.getAttribute('data-msg');
    if (msg && msgField && !msgField.value.trim()) msgField.value = msg;
  });

  /* ---------- Formulario: prepara el mensaje de WhatsApp ---------- */
  var out = $('#out');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (id) { return ($('#' + id).value || '').trim(); };
      var missing = ['nombre', 'negocio'].filter(function (id) { return !val(id); });
      ['nombre', 'negocio'].forEach(function (id) {
        $('#' + id).setAttribute('aria-invalid', String(missing.indexOf(id) !== -1));
      });
      if (missing.length) {
        out.className = 'out on err';
        out.textContent = T.missing;
        $('#' + missing[0]).focus();
        return;
      }

      var pueblo = val('pueblo');
      var plan = PLANS[planSelect.value];
      var extra = val('mensaje');
      var msg = T.msg(val('nombre'), val('negocio'), pueblo, plan, extra);
      var url = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);

      window.open(url, '_blank', 'noopener');

      out.className = 'out on';
      out.textContent = T.opening;
      var link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = T.here;
      out.appendChild(link);
      out.appendChild(document.createTextNode(T.orMail));
    });
  }

  /* ---------- Botón flotante de WhatsApp ---------- */
  var floatBtn = $('#waFloat');
  var hero = $('#inicio');
  var contact = $('#contacto');
  if (floatBtn && hero && contact && 'IntersectionObserver' in window) {
    var heroVisible = true, contactVisible = false;
    var paint = function () { floatBtn.classList.toggle('show', !heroVisible && !contactVisible); };
    new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; paint(); }, { threshold: 0.05 }).observe(hero);
    new IntersectionObserver(function (en) { contactVisible = en[0].isIntersecting; paint(); }, { threshold: 0.15 }).observe(contact);
  }

  /* ---------- Año del pie ---------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();

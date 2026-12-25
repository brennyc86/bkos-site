/* BKOS-site: menu, taalkeuze (NL, EN, DE, FR, ES) en gegevens van GitHub. Geen cookies; alleen de taalkeuze in localStorage.
   De Nederlandse teksten staan in de HTML (data-t); de vertalingen in talen/<code>.js. */
(function () {
  'use strict';

  var RAW = 'https://raw.githubusercontent.com/brennyc86/BKOS-NUI/main';
  var GH = 'https://github.com/brennyc86/BKOS-NUI';

  var TALEN = [
    { code: 'nl', naam: 'Nederlands', lokaal: 'nl-NL' },
    { code: 'en', naam: 'English', lokaal: 'en-GB' },
    { code: 'de', naam: 'Deutsch', lokaal: 'de-DE' },
    { code: 'fr', naam: 'Français', lokaal: 'fr-FR' },
    { code: 'es', naam: 'Español', lokaal: 'es-ES' }
  ];
  var VLAG = {
    nl: '<rect width="3" height="1" fill="#AE1C28"/><rect y="1" width="3" height="1" fill="#fff"/><rect y="2" width="3" height="1" fill="#21468B"/>',
    de: '<rect width="3" height="1" fill="#000"/><rect y="1" width="3" height="1" fill="#DD0000"/><rect y="2" width="3" height="1" fill="#FFCE00"/>',
    fr: '<rect width="1" height="3" fill="#002654"/><rect x="1" width="1" height="3" fill="#fff"/><rect x="2" width="1" height="3" fill="#ED2939"/>',
    es: '<rect width="3" height="3" fill="#AA151B"/><rect y=".75" width="3" height="1.5" fill="#F1BF00"/>',
    en: '<svg viewBox="0 0 60 30" width="3" height="3" preserveAspectRatio="none"><rect width="60" height="30" fill="#012169"/>' +
        '<path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" stroke="#C8102E" stroke-width="2"/>' +
        '<path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>'
  };
  function vlag(code) {
    return '<svg class="vlag" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true">' + VLAG[code] + '</svg>';
  }
  var CODES = TALEN.map(function (x) { return x.code; });
  var BASIS = (document.currentScript && document.currentScript.src || '').replace(/site\.js(\?.*)?$/, '');
  var VERTAAL = { nl: null };

  var pagina = document.body.getAttribute('data-pagina') || 'home';

  // ---------- taal ----------
  function bewaard() { try { return localStorage.getItem('bkos_taal'); } catch (e) { return null; } }
  function kiesStart() {
    var p = (location.search.match(/[?&]lang=([a-z]{2})\b/) || [])[1];
    if (CODES.indexOf(p) >= 0) return p;
    var b = bewaard();
    if (CODES.indexOf(b) >= 0) return b;
    var voorkeur = navigator.languages || [navigator.language || 'nl'];
    for (var i = 0; i < voorkeur.length; i++) {
      var c = String(voorkeur[i]).toLowerCase().slice(0, 2);
      if (CODES.indexOf(c) >= 0) return c;
    }
    return 'nl';
  }
  var taal = 'nl';
  var NL = {};
  document.querySelectorAll('[data-t]').forEach(function (el) { NL[el.getAttribute('data-t')] = el.innerHTML; });
  document.querySelectorAll('[data-t-alt]').forEach(function (el) { NL[el.getAttribute('data-t-alt')] = el.getAttribute('alt'); });
  NL['titel_' + pagina] = document.title;
  NL.stabiel_held = 'Laatste stabiele versie: <strong>v{v}</strong> · {d}';
  NL.geen_gegevens = 'Kon de gegevens niet ophalen. Bekijk ze op GitHub.';
  NL.taal_kies = 'Taal';
  function t(k, nl) {
    var d = VERTAAL[taal];
    if (d && d[k] != null) return d[k];
    if (NL[k] != null) return NL[k];
    return nl != null ? nl : k;
  }
  window.bkosT = t;
  function lokaal() { return TALEN[CODES.indexOf(taal)].lokaal; }

  function laadTaal(code, klaar) {
    if (code === 'nl' || VERTAAL[code]) return klaar();
    var s = document.createElement('script');
    s.src = BASIS + 'talen/' + code + '.js';
    s.onload = function () { VERTAAL[code] = window.BKOS_TAAL || {}; klaar(); };
    s.onerror = function () { taal = 'nl'; klaar(); };
    document.head.appendChild(s);
  }

  function zetTaal(nieuw) {
    laadTaal(nieuw, function () {
      if (nieuw !== 'nl' && !VERTAAL[nieuw]) nieuw = 'nl';
      taal = nieuw;
      document.documentElement.lang = taal;
      document.title = t('titel_' + pagina);
      document.querySelectorAll('[data-t]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-t')); });
      document.querySelectorAll('[data-t-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-t-alt'))); });
      // interne links houden de taal vast
      document.querySelectorAll('a[href]').forEach(function (a) {
        var h = a.getAttribute('href');
        if (/^(https?:|mailto:|#)/.test(h) || /\.json$/.test(h)) return;
        var i = h.indexOf('#'), basis = i < 0 ? h : h.slice(0, i), anker = i < 0 ? '' : h.slice(i);
        basis = basis.replace(/([?&])lang=[a-z]{2}&?/, '$1').replace(/[?&]$/, '');
        if (taal !== 'nl') basis += (basis.indexOf('?') < 0 ? '?' : '&') + 'lang=' + taal;
        a.setAttribute('href', basis + anker);
      });
      tekenKeuze();
      tekenAlles();
      document.dispatchEvent(new CustomEvent('bkos-taal', { detail: taal }));
    });
  }

  // ---------- taalkeuze met vlaggen ----------
  var keuze = document.getElementById('taalkeuze');
  function tekenKeuze() {
    if (!keuze) return;
    var huidig = TALEN[CODES.indexOf(taal)];
    keuze.innerHTML = '<button type="button" aria-haspopup="true" aria-expanded="false" aria-label="' + t('taal_kies') + ': ' + huidig.naam + '">' +
      vlag(taal) + '<span>' + taal.toUpperCase() + '</span></button>' +
      '<ul class="talen" hidden>' + TALEN.map(function (x) {
        return '<li><a href="?lang=' + x.code + '" hreflang="' + x.code + '" lang="' + x.code + '" data-taal="' + x.code + '"' +
          (x.code === taal ? ' aria-current="true"' : '') + '>' + vlag(x.code) + x.naam + '</a></li>';
      }).join('') + '</ul>';
    var knop = keuze.querySelector('button'), lijst = keuze.querySelector('.talen');
    knop.addEventListener('click', function (e) {
      e.stopPropagation();
      lijst.hidden = !lijst.hidden;
      knop.setAttribute('aria-expanded', lijst.hidden ? 'false' : 'true');
    });
    lijst.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-taal]');
      if (!a) return;
      e.preventDefault();
      var nieuw = a.getAttribute('data-taal');
      try { localStorage.setItem('bkos_taal', nieuw); } catch (x) {}
      try {
        var q = location.search.replace(/([?&])lang=[a-z]{2}&?/, '$1').replace(/[?&]$/, '');
        if (nieuw !== 'nl') q = q + (q ? '&' : '?') + 'lang=' + nieuw;
        history.replaceState(null, '', location.pathname + q + location.hash);
      } catch (x) {}
      zetTaal(nieuw);
    });
  }
  document.addEventListener('click', function () {
    var l = keuze && keuze.querySelector('.talen');
    if (l && !l.hidden) { l.hidden = true; keuze.querySelector('button').setAttribute('aria-expanded', 'false'); }
  });

  // ---------- menu op de telefoon ----------
  var menu = document.getElementById('menu'), menuknop = document.getElementById('menuknop');
  menuknop.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuknop.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // ---------- hulpjes ----------
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function haal(url) {
    return fetch(url, { headers: { Accept: 'application/json' } }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }
  function datum(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString(lokaal(), { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function bestand(url) { return url.split('/').pop(); }

  // ---------- gegevens ----------
  var releases = null, software = null;
  var BORD = { url_s3: 'ESP32-S3', url_wroom: 'WROOM', url_cyd28: 'CYD 2,8"', url_cyd40h: 'CYD 4" H', url_cyd40v: 'CYD 4" V', url_pico: 'Pico W' };

  function tekenAlles() {
    var held = document.getElementById('stabiel-held');
    if (held && releases && releases.length) {
      held.innerHTML = t('stabiel_held').replace('{v}', esc(releases[0].versie)).replace('{d}', esc(datum(releases[0].datum)));
      held.hidden = false;
    }
    var s3 = document.getElementById('nui-s3');
    if (s3 && releases === false) {
      s3.innerHTML = '<tr><td colspan="3" class="tekst"><a href="' + GH + '/blob/main/firmware/releases.json">' + esc(t('geen_gegevens')) + '</a></td></tr>';
    } else if (s3 && releases) {
      var nieuw = releases.filter(function (r) { return r.url_s3; }).slice(0, 5);
      s3.innerHTML = nieuw.map(function (r) {
        return '<tr><td>' + esc(r.versie) + '</td><td class="tekst">' + esc(datum(r.datum)) + '</td><td><a href="' + esc(r.url_s3) + '">' + esc(bestand(r.url_s3)) + '</a></td></tr>';
      }).join('');
      var ander = document.getElementById('nui-ander');
      ander.innerHTML = releases.filter(function (r) {
        return Object.keys(BORD).some(function (k) { return k !== 'url_s3' && r[k]; });
      }).map(function (r) {
        var links = Object.keys(BORD).filter(function (k) { return k !== 'url_s3' && r[k]; }).map(function (k) {
          return '<a href="' + esc(r[k]) + '">' + esc(BORD[k]) + '</a>';
        }).join(' ');
        return '<tr><td>' + esc(r.versie) + '</td><td class="tekst">' + esc(datum(r.datum)) + '</td><td class="tekst">' + links + '</td></tr>';
      }).join('');
    }
    var b4 = document.getElementById('b4-lijst');
    if (b4 && software) {
      var sw = software.filter(function (s) { return s.id === 'bkos4'; })[0];
      var versies = sw ? sw.borden[0].versies : [];
      b4.innerHTML = versies.map(function (v) {
        var naam = { 0: 'bootloader', 32768: 'partitions', 65536: 'app' };
        var links = v.delen.filter(function (d) { return naam[d.offset]; }).map(function (d) {
          return '<a href="' + esc(d.path) + '" title="0x' + d.offset.toString(16) + '">' + esc(bestand(d.path)) + '</a>';
        }).join(' ');
        return '<tr><td>' + esc(v.versie) + '</td><td class="tekst">' + links + '</td></tr>';
      }).join('');
    }
  }

  if (document.getElementById('stabiel-held') || document.getElementById('nui-s3')) {
    haal(RAW + '/firmware/releases.json').then(function (d) { releases = (d && d.releases) || []; tekenAlles(); })
      .catch(function () { releases = false; tekenAlles(); });
  }
  if (document.getElementById('b4-lijst')) {
    haal('../installeren/software.json').then(function (d) { software = d.software || []; tekenAlles(); }).catch(function () {});
  }

  zetTaal(kiesStart());
})();

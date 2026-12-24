/* BKOS-installer (in test). Leest software.json; BKOS-NUI-versies komen uit releases.json van BKOS-NUI.
   ESP32: ESP Web Tools met een zelf opgebouwd manifest. Pico: .uf2 downloaden en slepen. */
(function () {
  'use strict';
  var M = {
    nl: {
      kies_bord: 'Kies een bord.', kies_versie: 'Kies een versie.', laden: 'Laden…',
      klaar: 'Klaar om te installeren. Sluit het apparaat aan en klik op de knop.',
      klaar_pico: 'Download het bestand en volg de stappen hieronder.',
      fout: 'Kon de lijst niet laden: ', geen: 'Geen versies beschikbaar.',
      schoon_niet: 'Een schone installatie kan pas vanaf versie {v}.',
      geen_bord: 'Nog geen bord voor deze software.'
    },
    en: {
      kies_bord: 'Choose a board.', kies_versie: 'Choose a version.', laden: 'Loading…',
      klaar: 'Ready to install. Connect the device and click the button.',
      klaar_pico: 'Download the file and follow the steps below.',
      fout: 'Could not load the list: ', geen: 'No versions available.',
      schoon_niet: 'A clean install is only possible from version {v}.',
      geen_bord: 'No board for this software yet.'
    }
  };
  function m(k) { var t = (document.documentElement.lang === 'en') ? 'en' : 'nl'; return M[t][k]; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function status(t, cls) { var el = $('status'); el.textContent = t || ''; el.className = cls || 'dim'; }
  function hex(n) { return '0x' + n.toString(16).toUpperCase(); }
  function nieuwerOfGelijk(a, b) {
    var x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
    for (var i = 0; i < Math.max(x.length, y.length); i++) {
      var p = x[i] || 0, q = y[i] || 0;
      if (p !== q) return p > q;
    }
    return true;
  }

  var data = null, sw = null, bord = null, versies = [], manifestUrl = null;

  function knoppen(el, items, gekozen, kies) {
    el.innerHTML = '';
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'keuze' + (gekozen === it.id ? ' aan' : '');
      b.innerHTML = esc(it.naam) + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '');
      b.addEventListener('click', function () { kies(it); });
      el.appendChild(b);
    });
  }

  function reset() {
    $('flash-knop').disabled = true;
    $('delen').innerHTML = '';
    $('wis-noot').hidden = true;
    $('pico-zone').classList.add('verborgen');
    $('esp-zone').classList.remove('verborgen');
  }

  function kiesSoftware(s) {
    sw = s; bord = null; versies = [];
    knoppen($('kies-software'), data.software, s.id, kiesSoftware);
    if (!s.borden || !s.borden.length) { $('kies-bord').textContent = m('geen_bord'); return; }
    knoppen($('kies-bord'), s.borden, null, kiesBord);
    $('nui-modus').classList.toggle('verborgen', s.id !== 'nui');
    $('kies-versie').innerHTML = '<option>—</option>'; $('kies-versie').disabled = true;
    reset();
    if (s.borden.length === 1) kiesBord(s.borden[0]); else status(m('kies_bord'));
  }

  function kiesBord(b) {
    bord = b;
    knoppen($('kies-bord'), sw.borden, b.id, kiesBord);
    reset();
    var sel = $('kies-versie');
    if (sw.bron) {
      status(m('laden'));
      fetch(sw.bron).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
        versies = (d.releases || []).filter(function (r) { return r[b.sleutel]; }).map(function (r) {
          return { versie: r.versie, datum: r.datum, app: r[b.sleutel] };
        });
        vulVersies();
      }).catch(function (e) { status(m('fout') + e.message, 'fout'); });
    } else {
      versies = b.versies || [];
      vulVersies();
    }
    function vulVersies() {
      if (!versies.length) { sel.innerHTML = '<option>—</option>'; sel.disabled = true; status(m('geen'), 'fout'); return; }
      sel.innerHTML = versies.map(function (v, i) {
        return '<option value="' + i + '">' + esc(v.versie) + (v.datum ? '  (' + esc(v.datum) + ')' : '') + '</option>';
      }).join('');
      sel.disabled = false;
      bereken();
    }
  }

  function bereken() {
    reset();
    if (!sw || !bord || !versies.length) return;
    var v = versies[+$('kies-versie').value || 0];
    if (bord.chip === 'RP2040') {
      $('esp-zone').classList.add('verborgen');
      $('pico-zone').classList.remove('verborgen');
      $('uf2-knop').href = v.uf2;
      status(m('klaar_pico'), 'ok');
      return;
    }
    var delen, wissen = !!bord.wissen;
    if (sw.id === 'nui') {
      var schoon = (document.querySelector('input[name="modus"]:checked') || {}).value === 'schoon';
      if (schoon && bord.schoon && !nieuwerOfGelijk(v.versie, bord.schoon.vanaf)) {
        status(m('schoon_niet').replace('{v}', bord.schoon.vanaf), 'fout');
        return;
      }
      delen = (schoon ? bord.schoon.delen : []).concat(bord.bijwerken, [{ path: v.app, offset: 65536 }]);
      wissen = schoon;
    } else {
      delen = v.delen;
    }
    var manifest = {
      name: sw.naam, version: v.versie,
      new_install_prompt_erase: wissen,
      new_install_improv_wait_time: 0,
      builds: [{ chipFamily: bord.chip, parts: delen }]
    };
    if (manifestUrl) URL.revokeObjectURL(manifestUrl);
    manifestUrl = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: 'application/json' }));
    var knop = $('esp-knop');
    knop.setAttribute('manifest', manifestUrl);
    knop.manifest = manifestUrl;
    $('flash-knop').disabled = false;
    $('wis-noot').hidden = !wissen;
    $('delen').innerHTML = delen.map(function (d) {
      return '<li>' + hex(d.offset) + '  ' + esc(d.path.split('/').pop()) + '</li>';
    }).join('');
    status(m('klaar'), 'ok');
  }

  $('kies-versie').addEventListener('change', bereken);
  document.querySelectorAll('input[name="modus"]').forEach(function (r) { r.addEventListener('change', bereken); });

  fetch('software.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
    data = d;
    knoppen($('kies-software'), d.software, null, kiesSoftware);
    var want = (location.search.match(/[?&]software=([a-z0-9]+)/) || [])[1];
    var s = d.software.filter(function (x) { return x.id === want; })[0];
    if (s) kiesSoftware(s);
  }).catch(function (e) { status(m('fout') + e.message, 'fout'); });
})();

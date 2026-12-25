/* BKOS-installer (in test). Leest software.json; BKOS-NUI-versies komen uit releases.json van BKOS-NUI.
   ESP32: ESP Web Tools met een zelf opgebouwd manifest. Pico: .uf2 downloaden en slepen. */
(function () {
  'use strict';
  var NL = {
    kies_bord: 'Kies een bord.', laden: 'Laden…',
    klaar: 'Klaar om te installeren. Sluit het apparaat aan en klik op de knop.',
    klaar_pico: 'Download het bestand en volg de stappen hieronder.',
    fout: 'Kon de lijst niet laden: ', geen: 'Geen versies beschikbaar.',
    schoon_niet: 'Een schone installatie kan pas vanaf versie {v}.',
    geen_bord: 'Nog geen bord voor deze software.'
  };
  function m(k) { return window.bkosT ? window.bkosT('im_' + k, NL[k]) : NL[k]; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var laatste = null;
  function status(k, cls, extra) { laatste = [k, cls, extra]; var el = $('status'); var tekst = k ? m(k) : ''; el.textContent = tekst.indexOf('{v}') >= 0 ? tekst.replace('{v}', extra || '') : tekst + (extra || ''); el.className = cls || 'dim'; }
  document.addEventListener('bkos-taal', function () { if (laatste) status.apply(null, laatste); });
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
    if (!s.borden || !s.borden.length) { status('geen_bord', 'fout'); return; }
    knoppen($('kies-bord'), s.borden, null, kiesBord);
    $('nui-modus').classList.toggle('verborgen', s.id !== 'nui');
    $('kies-versie').innerHTML = '<option>—</option>'; $('kies-versie').disabled = true;
    reset();
    if (s.borden.length === 1) kiesBord(s.borden[0]); else status('kies_bord');
  }

  function kiesBord(b) {
    bord = b;
    knoppen($('kies-bord'), sw.borden, b.id, kiesBord);
    reset();
    var sel = $('kies-versie');
    if (sw.bron) {
      status('laden');
      fetch(sw.bron).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
        versies = (d.releases || []).filter(function (r) { return r[b.sleutel]; }).map(function (r) {
          return { versie: r.versie, datum: r.datum, app: r[b.sleutel] };
        });
        vulVersies();
      }).catch(function (e) { status('fout', 'fout', e.message); });
    } else {
      versies = b.versies || [];
      vulVersies();
    }
    function vulVersies() {
      if (!versies.length) { sel.innerHTML = '<option>—</option>'; sel.disabled = true; status('geen', 'fout'); return; }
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
      status('klaar_pico', 'ok');
      return;
    }
    var delen, wissen = !!bord.wissen;
    if (sw.id === 'nui') {
      var schoon = (document.querySelector('input[name="modus"]:checked') || {}).value === 'schoon';
      if (schoon && bord.schoon && !nieuwerOfGelijk(v.versie, bord.schoon.vanaf)) {
        status('schoon_niet', 'fout', bord.schoon.vanaf);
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
    status('klaar', 'ok');
  }

  $('kies-versie').addEventListener('change', bereken);
  document.querySelectorAll('input[name="modus"]').forEach(function (r) { r.addEventListener('change', bereken); });

  fetch('software.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
    data = d;
    knoppen($('kies-software'), d.software, null, kiesSoftware);
    var want = (location.search.match(/[?&]software=([a-z0-9]+)/) || [])[1];
    var s = d.software.filter(function (x) { return x.id === want; })[0];
    if (s) kiesSoftware(s);
  }).catch(function (e) { status('fout', 'fout', e.message); });
})();

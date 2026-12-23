/* BKOS-site: menu, taalkeuze (NL/EN) en live gegevens van GitHub. Geen cookies, geen opslag. */
(function () {
  'use strict';

  var RAW = 'https://raw.githubusercontent.com/brennyc86/BKOS-NUI/main';
  var API = 'https://api.github.com/repos/brennyc86/BKOS-NUI';

  // ---------- Engelse teksten (de Nederlandse staan in index.html) ----------
  var EN = {
    banner: 'In testing. BKOS is a non-commercial hobby project: free to use on your own boat. Use at your own risk.',
    nav_wat: 'What is BKOS', nav_downloads: 'Downloads', nav_code: 'Code', nav_geschiedenis: 'Earlier versions', nav_zelf: 'Build your own',
    held_voorkop: 'Firmware for the Bootcomputer',
    held_titel: 'The on-board computer for your own boat',
    held_intro: 'BKOS runs on a 7-inch touchscreen on board. Lighting and switch panel, weather, tides and currents, control from your phone and alerts via WhatsApp. Everything also works without internet.',
    knop_installeren: 'Install', knop_demo: 'Try the demo', knop_code: 'View the code',
    alt_huispaneel: 'The BKOS home panel: lights and devices as tiles on the touchscreen',
    wat_titel: 'What is BKOS?',
    wat_intro: 'BKOS (Brendan Koster OS) is the software that runs on the screen of the <a href="https://bootcomputer.nl/">Bootcomputer</a>. The Bootcomputer is the whole project: the screen, the IO modules, the circuit boards and the apps. BKOS is its heart and is developed as a project of its own.',
    f1_titel: 'Switch panel and lighting', f1_tekst: 'Interior and exterior lights, red night light and devices such as 230V, water and USB. With ALL ON/OFF for the cabin.',
    f2_titel: 'Sailing mode and navigation lights', f2_tekst: 'Choose harbour, sailing, motoring or anchored. The navigation lights follow the mode and can switch on by themselves when it gets dark.',
    f3_titel: 'Weather, tides and currents', f3_tekst: 'Weather forecast, tides and a passage planner that takes the current between harbours in the Netherlands and Belgium into account.',
    f4_titel: 'Control from your phone', f4_tekst: 'On board through the boat\'s own network (Offline connect), or from anywhere over the internet when the boat has internet too (Online connect). Protected with a PIN.',
    f5_titel: 'Alerts via WhatsApp', f5_tekst: 'On an alarm, a message from a passer-by or as a sign of life, BKOS sends a message via CallMeBot (WhatsApp or Signal). Off by default; only with internet on board.',
    f6_titel: 'Apps and wireless updates', f6_tekst: 'A small app store with Lua apps that anyone can make. New versions arrive wirelessly, with a stable and a test channel and a recovery menu at start-up.',
    alt_hoofdscherm: 'Main screen with buttons for lights and devices',
    alt_lantaarns: 'Drawing from the demo: the boat at night under motor, with the matching lights on',
    alt_getij: 'Tide screen with high and low water for the coming days',
    alt_telefoon: 'The boat\'s control screen on a phone',
    alt_meldingen: 'Diagram: the on-board computer sends messages over the internet to a phone',
    alt_apps: 'App screen with clock, chess, battleship and the app store',
    dl_titel: 'Downloads',
    dl_intro: 'Everything is free. The easiest way to put the firmware on the screen is the web installer in Chrome or Edge, over a USB cable. After that, updates arrive wirelessly.',
    dl1_titel: 'Web installer', dl1_tekst: 'Install or repair BKOS from your browser. Works in Chrome or Edge on a computer, over USB.', dl1_knop: 'Open the installer',
    dl2_titel: 'Firmware 7-inch screen', dl2_tekst: 'Latest stable version as a .bin file for the ESP32-S3 (800 × 480). This is the screen that is being tested now.', dl2_knop: 'Download',
    dl3_titel: 'Installer for Windows', dl3_tekst: 'A separate program if you prefer not to use a browser.', dl3_knop: 'Go to the download',
    dl4_titel: 'BKOS Online connect', dl4_tekst: 'The app to control your boat over the internet, when the boat itself has internet too. On board you simply open the control screen through the boat\'s network.', dl4_knop: 'Open the app',
    dl5_titel: 'App store', dl5_tekst: 'You install apps on the screen itself. This is what is in it now:', dl5_knop: 'View the apps',
    dl6_titel: '3D-printable parts', dl6_tekst: 'Models for, among other things, a cover plate, as STL files. The circuit boards (gerbers) follow once they are ready.', dl6_knop: 'View the files',
    laden: 'Loading…',
    code_titel: 'Look inside the code',
    code_intro: 'The source code of BKOS is public on GitHub. You can read all of it, follow what changes and adapt it for your own, non-commercial use.',
    laatste_wijzigingen: 'latest changes', stabiele_versies: 'stable versions',
    repo_nui: 'The firmware: everything that runs on the screen, plus the app store and the apps.',
    repo_installer: 'The Windows installer: detects the chip and flashes over USB or WiFi.',
    repo_bkoss: 'The serial bridge between the screen and the IO modules (ATtiny1616/3217).',
    repo_apps_titel: 'Make your own app', repo_apps: 'The guide for Lua apps for the app store.',
    issues: 'Found a bug or have an idea? Open an issue on GitHub.',
    gesch_titel: 'Earlier versions',
    gesch_intro: 'BKOS is older than the current screen. The earlier versions live on a second GitHub account and can still be viewed.',
    bkos3_tekst: 'Version 3, written for the Raspberry Pi Pico and the ESP32 with a small ILI9341 or ILI9488 screen. With a switch screen, sensor screens, an SD card reader, IO settings and a few games such as minesweeper and tic-tac-toe.',
    bkos4_tekst: 'Version 4, aimed at supporting the ESP32 next to the Pico, including the CYD (ESP32-2432S028R) and the larger 4.3 and 7-inch screens with the ESP32-S3. With apps for exterior lights and morse, games and the first updates via GitHub. BKOS4 remained a work in progress; the current firmware grew out of it.',
    nui_tekst: 'The current version: BKOS4 rebuilt in separate parts (hardware, screens and data apart). Focused on the 7-inch ESP32-S3 screen, with IO modules, phone control, alerts, apps and wireless updates.',
    nu: 'now', bekijk_github: 'View on GitHub',
    zelf_titel: 'Writing your own software: start with BaseKOS',
    zelf_intro: 'Want to write your own software for the on-board computer hardware? BaseKOS is a stripped-down base of BKOS4: just the foundation, without screens and apps.',
    zelf_1: 'Pick your hardware with one setting: Raspberry Pi Pico, the ESP32, the CYD or the 4.3 and 7-inch ESP32-S3 screens.',
    zelf_2: 'Code for the screen, the touch layer, the IO, WiFi and updates is already in it.',
    zelf_3: 'The example in the main loop does almost nothing: a tap on the screen changes the brightness. You build the rest.',
    zelf_knop: 'BaseKOS on GitHub', zelf_knop2: 'Or make an app for BKOS',
    lic_titel: 'Licence',
    lic_tekst: 'BKOS is free to use for hobby and other non-commercial use: using, studying, changing and sharing are allowed, with attribution. The software is licensed under PolyForm Noncommercial 1.0.0; hardware designs and documentation under Creative Commons BY-NC-SA 4.0. Commercial use only by agreement.',
    lic_link: 'The licence in plain language (Dutch)',
    disc_titel: 'Disclaimer',
    disc_tekst: 'BKOS is under development and still being tested. Use is at your own risk. It does not replace approved navigation or safety equipment. When in doubt, leave work on your boat\'s electrical system to a professional.',
    voet: 'BKOS is a non-commercial project by Brendan Koster and the firmware of the <a href="https://bootcomputer.nl/">Bootcomputer</a>.',
    privacy: 'This site uses no cookies and no tracking. The lists of changes, versions and apps are fetched by your browser directly from GitHub.',
    stabiel_held: 'Latest stable version: <strong>{v}</strong> ({d})',
    geen_gegevens: 'Could not load this right now. View it on GitHub.',
    titel: 'BKOS: the software of the Bootcomputer'
  };
  var NL_EXTRA = {
    stabiel_held: 'Laatste stabiele versie: <strong>{v}</strong> ({d})',
    geen_gegevens: 'Kon dit nu niet laden. Bekijk het op GitHub.'
  };

  // ---------- taal ----------
  var param = (location.search.match(/[?&]lang=(nl|en)\b/) || [])[1];
  var taal = param || ((navigator.language || 'nl').toLowerCase().indexOf('nl') === 0 ? 'nl' : 'en');
  var NL = {};
  document.querySelectorAll('[data-t]').forEach(function (el) { NL[el.getAttribute('data-t')] = el.innerHTML; });
  document.querySelectorAll('[data-t-alt]').forEach(function (el) { NL[el.getAttribute('data-t-alt')] = el.getAttribute('alt'); });
  NL.titel = document.title;
  function t(k) { var d = taal === 'en' ? EN : NL; return d[k] != null ? d[k] : (NL_EXTRA[k] || NL[k] || k); }

  function zetTaal(nieuw) {
    taal = nieuw;
    document.documentElement.lang = taal;
    document.title = t('titel');
    document.querySelectorAll('[data-t]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-t')); });
    document.querySelectorAll('[data-t-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-t-alt'))); });
    var knop = document.getElementById('taalknop');
    knop.textContent = taal === 'en' ? 'NL' : 'EN';
    knop.setAttribute('aria-label', taal === 'en' ? 'Naar het Nederlands' : 'Switch to English');
    tekenStabiel();
  }
  document.getElementById('taalknop').addEventListener('click', function () {
    var nieuw = taal === 'en' ? 'nl' : 'en';
    try { history.replaceState(null, '', location.pathname + '?lang=' + nieuw + location.hash); } catch (e) {}
    zetTaal(nieuw);
    tekenCommits(); tekenVersies();
  });

  // ---------- menu op de telefoon ----------
  var menu = document.getElementById('menu'), menuknop = document.getElementById('menuknop');
  menuknop.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuknop.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); menuknop.setAttribute('aria-expanded', 'false'); }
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
    return d.toLocaleDateString(taal === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function fout(el, link) {
    el.innerHTML = '<li class="dim"><a href="' + link + '">' + esc(t('geen_gegevens')) + '</a></li>';
  }

  // ---------- stabiele versies ----------
  var releases = null;
  function tekenStabiel() {
    if (!releases || !releases.length) return;
    var r = releases[0];
    var held = document.getElementById('stabiel-held');
    held.innerHTML = t('stabiel_held').replace('{v}', esc(r.versie)).replace('{d}', esc(datum(r.datum)));
    held.hidden = false;
    document.getElementById('stabiel-versie').textContent = 'v' + r.versie + ' · ' + datum(r.datum);
    if (r.url_s3) document.getElementById('stabiel-link').href = r.url_s3;
  }
  function tekenVersies() {
    var el = document.getElementById('versies');
    if (releases === false) return fout(el, 'https://github.com/brennyc86/BKOS-NUI/blob/main/firmware/releases.json');
    if (!releases) return;
    el.innerHTML = releases.slice(0, 7).map(function (r) {
      return '<li><a class="nr" href="https://github.com/brennyc86/BKOS-NUI/tree/v' + encodeURIComponent(r.versie) + '">v' +
        esc(r.versie) + '</a><span class="wanneer">' + esc(datum(r.datum)) + '</span></li>';
    }).join('');
  }
  haal(RAW + '/firmware/releases.json').then(function (d) {
    releases = (d && d.releases) || [];
    tekenStabiel(); tekenVersies();
  }).catch(function () { releases = false; tekenVersies(); });

  // ---------- laatste commits ----------
  var commits = null;
  function tekenCommits() {
    var el = document.getElementById('commits');
    if (commits === false) return fout(el, 'https://github.com/brennyc86/BKOS-NUI/commits/main');
    if (!commits) return;
    el.innerHTML = commits.slice(0, 8).map(function (c) {
      var regel = (c.commit && c.commit.message || '').split('\n')[0];
      var wanneer = c.commit && c.commit.committer ? datum(c.commit.committer.date) : '';
      return '<li><a class="sha" href="' + esc(c.html_url) + '">' + esc(c.sha.slice(0, 7)) + '</a>' +
        '<span class="bericht" title="' + esc(regel) + '">' + esc(regel) + '</span>' +
        '<span class="wanneer">' + esc(wanneer) + '</span></li>';
    }).join('');
  }
  haal(API + '/commits?per_page=8').then(function (d) { commits = Array.isArray(d) ? d : []; tekenCommits(); })
    .catch(function () { commits = false; tekenCommits(); });

  // ---------- appwinkel ----------
  haal(RAW + '/appstore/index.json').then(function (d) {
    var apps = (Array.isArray(d) ? d : []).filter(function (a) { return a.actief !== false && a.naam; });
    var el = document.getElementById('apps');
    el.innerHTML = apps.length ? apps.map(function (a) {
      return '<li title="' + esc(a.beschrijving || '') + '">' + esc(a.naam) + '</li>';
    }).join('') : '';
  }).catch(function () {
    document.getElementById('apps').innerHTML = '';
  });

  if (taal !== 'nl') zetTaal(taal);
})();

/* BKOS-site: menu, taalkeuze (NL/EN) en live gegevens van GitHub. Geen cookies, geen opslag. */
(function () {
  'use strict';

  var RAW = 'https://raw.githubusercontent.com/brennyc86/BKOS-NUI/main';
  var API = 'https://api.github.com/repos/brennyc86/BKOS-NUI';

  // ---------- Engelse teksten (de Nederlandse staan in index.html) ----------
  var EN = {
    banner: 'In testing. BKOS is a non-commercial hobby project: free for your own, non-commercial use. Use at your own risk.',
    nav_wat: 'What is BKOS', nav_apps: 'Apps', nav_apparaten: 'Devices', nav_installeren: 'Install', nav_code: 'Code', nav_geschiedenis: 'History',
    held_voorkop: 'Software for microcontrollers with a touchscreen',
    held_titel: 'A small operating system for touchscreens',
    held_intro: 'BKOS (Brendan Koster OS) gives an ESP32 with a screen its own interface, Lua apps with an app store, control of IO modules, wireless updates and a link to your phone. It currently runs on the Bootcomputer, a 7-inch screen on board a boat. The code is set up to run on other boards as well.',
    knop_installeren: 'Install', knop_app: 'Make an app', knop_code: 'View the code',
    alt_apps: 'The BKOS app screen: tiles for the clock, a chess game, battleship and the app store',
    wat_titel: 'What is BKOS?',
    wat_intro: 'BKOS is the software, not the device. It sits between the hardware and what you see on the screen: at the bottom a layer that drives the board, the screen, the touch layer and the IO, above that the screens and services of BKOS, and on top the apps.',
    laag1_titel: 'Apps', laag1_tekst: 'Lua scripts from the app store, in a sandbox',
    laag2_tekst: 'interface and screens, IO, network, data, updates, online link',
    laag3_titel: 'Hardware layer', laag3_tekst: 'screen, touch layer, IO bus and file system per board',
    laag4_titel: 'Board', laag4_tekst: 'now: ESP32-S3 with 7-inch screen · in the code: also ESP32, CYD and Pico W',
    alt_instellingen: 'The BKOS settings screen with a tile per section',
    alt_io: 'The BKOS IO overview: channels with their name and an on/off button',
    alt_netwerk: 'The BKOS network screen with linked devices',
    f1_titel: 'Its own interface', f1_tekst: 'Screens with a fixed navigation bar, seven colour palettes including a night mode, and touch calibration that is stored per screen orientation.',
    f2_titel: 'IO modules', f2_tekst: 'BKOS reads and switches channels on IO modules over a serial bus: up to 30 modules of 8 channels, each with its own name. An input is never driven as an output.',
    f3_titel: 'Several devices together', f3_tekst: 'Devices running BKOS find each other wirelessly over ESP-NOW. One is the master; the others act as an extra panel or as an IO extension, and the IO is shared.',
    f4_titel: 'Wireless updates', f4_tekst: 'New versions arrive over WiFi from GitHub, with a stable channel and a test channel. If something goes wrong, there is a recovery menu at start-up, no USB cable needed.',
    f5_titel: 'Online link', f5_tekst: 'Control from your phone: through the device\'s own WiFi network, over Bluetooth, or from anywhere over the internet with BKOS Online connect. Protected with a PIN.',
    f6_titel: 'Shared data', f6_tekst: 'BKOS keeps data such as time, weather and tides with a timestamp in its own store. Apps can read it and store their own data in it.',
    apps_titel: 'Apps and the app store',
    apps_intro: 'You can extend what BKOS does with apps. An app is a small Lua script with a manifest. You install apps on the screen itself, from the app store.',
    apps_1: 'Apps run in Lua 5.4 in a sandbox: no access to files, network or the system. Everything goes through the <code>bkos.*</code> functions for drawing, touch, IO, data and photos.',
    apps_2: 'You design for one screen size; BKOS scales the drawing and the touch input to the actual screen.',
    apps_3: 'An app can ask for the whole screen, and the user can make the device start up in an app and lock that app with a PIN. That makes BKOS a base for very different software, such as the photo frame app.',
    apps_4: 'The app store is a folder in the BKOS repository. You submit a new app with a pull request; it is checked automatically (manifest, Lua syntax, forbidden functions) and then reviewed.',
    apps_nu: 'In the app store now:',
    apps_knop1: 'Guide for apps', apps_knop2: 'Submit an app', apps_knop3: 'View the apps',
    apps_code_noot: 'Shortened from the example app in the repository.',
    app_titel: 'What does BKOS run on?',
    app_intro: 'BKOS is meant for more than one device. That is still in development: right now only the 7-inch ESP32-S3 screen of the Bootcomputer is tested and released. The other boards are in the code, but still need some tinkering.',
    alt_huispaneel: 'BKOS on the Bootcomputer: the home panel with lights and devices as tiles',
    ref_label: 'Reference hardware', ref_titel: 'The Bootcomputer',
    ref_tekst: 'An on-board computer for boats: a 7-inch ESP32-S3 screen (800 × 480, capacitive touch, PSRAM) with IO modules for lights and devices. BKOS runs on it with screens for switching, sailing mode, weather, tides and currents. This is the device BKOS is currently developed and tested on.',
    ref_knop1: 'Go to bootcomputer.nl (Dutch)', ref_knop2: 'Try the demo',
    tb_bord: 'Board', tb_scherm: 'Screen', tb_status: 'Status',
    tb_ioboard: '(IO board)', tb_liggend: 'landscape', tb_staand: 'portrait',
    st_s3: 'tested, stable releases', st_ander: 'in the code, needs work',
    tb_noot: 'Stable versions have been released for the other boards before as well; since version 0.2.3 only for the ESP32-S3. The automatic build tries all six on every change; at the moment it only succeeds for the ESP32-S3.',
    hw_titel: 'How BKOS keeps the hardware separate',
    hw_1: 'Everything that differs per board (screen size, pins, touch layer, IO bus) is in one place: <code>platform.h</code>.',
    hw_2: 'Screen, touch layer and IO each have their own driver; the file system is chosen per board.',
    hw_3: 'Small screens (240 × 320 and 320 × 480 portrait) get a compact layout of the interface.',
    dl_titel: 'Install',
    dl_intro: 'Everything is free. The easiest way to put BKOS on a board is the web installer in Chrome or Edge, over a USB cable: choose the board, the software and the version. After that, updates arrive wirelessly.',
    alt_installer: 'The web installer: first choose the board (ESP32-S3, WROOM, three CYD variants or Pico W), then the software',
    installer_onderschrift: 'The web installer starts with choosing the board.',
    dl1_titel: 'Web installer', dl1_tekst: 'Install or repair BKOS from your browser. Works in Chrome or Edge on a computer, over USB.', dl1_knop: 'Open the installer',
    dl2_titel: 'Firmware ESP32-S3', dl2_tekst: 'Latest stable version as a .bin file for the 7-inch screen (800 × 480).', dl2_knop: 'Download',
    dl3_titel: 'Installer for Windows', dl3_tekst: 'A separate program if you prefer not to use a browser.', dl3_knop: 'Go to the download',
    dl4_titel: 'BKOS Online connect', dl4_tekst: 'The app to control a device running BKOS over Bluetooth or over the internet. For the internet, the device itself must be online too.', dl4_knop: 'Open the app',
    laden: 'Loading…',
    code_titel: 'Look inside the code',
    code_intro: 'The source code of BKOS can be viewed publicly on GitHub. You can read all of it, follow what changes and adapt it for your own, non-commercial use.',
    laatste_wijzigingen: 'latest changes', stabiele_versies: 'stable versions',
    repo_nui: 'BKOS itself: the hardware layer, the screens and services, the Lua runtime, the app store and the web installer.',
    repo_installer: 'The Windows installer: detects the chip and flashes over USB or WiFi.',
    repo_bkoss: 'The serial bridge to the IO modules (ATtiny1616/3217), through which BKOS switches and reads channels.',
    repo_basekos: 'The bare foundation of BKOS4, to build your own software on.',
    issues: 'Found a bug or have an idea? Open an issue on GitHub.',
    gesch_titel: 'Earlier versions',
    gesch_intro: 'BKOS was meant for more than one board from the start. The earlier versions live on a second GitHub account and can still be viewed.',
    bkos3_tekst: 'Version 3, written for the Raspberry Pi Pico and the ESP32 with a small ILI9341 or ILI9488 screen. With a switch screen, sensor screens, an SD card reader, IO settings and a few games such as minesweeper and tic-tac-toe.',
    bkos4_tekst: 'Version 4, aimed at supporting the ESP32 next to the Pico, including the CYD (ESP32-2432S028R) and the larger 4.3 and 7-inch screens with the ESP32-S3. With apps for exterior lights and morse, games and the first updates via GitHub. BKOS4 remained a work in progress; the current version grew out of it.',
    nui_tekst: 'The current version: BKOS4 rebuilt in separate parts, with the hardware apart from the screens and the data. With Lua apps and an app store, linked devices, an online link and wireless updates. Development currently focuses on the 7-inch ESP32-S3 screen; the smaller boards will get their turn again later.',
    nu: 'now', bekijk_github: 'View on GitHub',
    zelf_titel: 'Rather build everything yourself? Start with BaseKOS',
    zelf_intro: 'Don\'t want to make an app, but write your own software for such a board? BaseKOS is a stripped-down base of BKOS4: just the foundation, without screens and apps.',
    zelf_1: 'Pick your hardware with one setting: Raspberry Pi Pico, the ESP32, the CYD or the 4.3 and 7-inch ESP32-S3 screens.',
    zelf_2: 'Code for the screen, the touch layer, the IO, WiFi and updates is already in it.',
    zelf_3: 'The example in the main loop does almost nothing: a tap on the screen changes the brightness. You build the rest.',
    zelf_knop: 'BaseKOS on GitHub', zelf_knop2: 'Or make an app for BKOS',
    lic_titel: 'Licence',
    lic_tekst: 'BKOS is free to use for hobby and other non-commercial use: using, studying, changing and sharing are allowed, with attribution. The software is licensed under PolyForm Noncommercial 1.0.0; hardware designs and documentation under Creative Commons BY-NC-SA 4.0. Commercial use only by agreement.',
    lic_link: 'The licence in plain language (Dutch)',
    disc_titel: 'Disclaimer',
    disc_tekst: 'BKOS is under development and still being tested. Use is at your own risk. BKOS can switch devices: when in doubt, leave work on an electrical installation to a professional. On board, it does not replace approved navigation or safety equipment.',
    voet: 'BKOS is a non-commercial project by Brendan Koster. The <a href="https://bootcomputer.nl/">Bootcomputer</a> is the on-board computer that runs on BKOS.',
    privacy: 'This site uses no cookies and no tracking. The lists of changes, versions and apps are fetched by your browser directly from GitHub.',
    stabiel_held: 'Latest stable version: <strong>{v}</strong> ({d})',
    geen_gegevens: 'Could not load this right now. View it on GitHub.',
    titel: 'BKOS: a small operating system for touchscreens'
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
    var el = document.getElementById('apps-lijst');
    el.innerHTML = apps.length ? apps.map(function (a) {
      return '<li title="' + esc(a.beschrijving || '') + '">' + esc(a.naam) + '</li>';
    }).join('') : '';
  }).catch(function () {
    document.getElementById('apps-lijst').innerHTML = '';
  });

  if (taal !== 'nl') zetTaal(taal);
})();

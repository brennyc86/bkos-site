/* BKOS-site: menu, taalkeuze (NL/EN) en gegevens van GitHub. Geen cookies, geen opslag.
   De Nederlandse teksten staan in de HTML (data-t); hieronder de Engelse vertaling, voor alle pagina's. */
(function () {
  'use strict';

  var RAW = 'https://raw.githubusercontent.com/brennyc86/BKOS-NUI/main';
  var GH = 'https://github.com/brennyc86/BKOS-NUI';

  var EN = {
    titel_home: 'BKOS: software for touch screens',
    titel_downloads: 'Downloads · BKOS',
    titel_ontwikkelaars: 'Build your own · BKOS',
    titel_installeren: 'Installer (testing) · BKOS',
    banner: 'In testing. BKOS is a non-commercial hobby project. Use at your own risk.',
    nav_downloads: 'Downloads', nav_zelf: 'Build your own', nav_code: 'Code', nav_hardware: 'Hardware',
    laden: 'Loading…',
    alt_huispaneel: 'BKOS on a 7-inch screen: the home panel with lights and devices as tiles',
    voet: 'BKOS is a non-commercial project by Brendan Koster. The hardware is on <a href="https://bootcomputer.nl/">bootcomputer.nl</a>, the code on <a href="https://github.com/brennyc86/BKOS-NUI">GitHub</a>.',
    privacy: 'No cookies, no tracking. Your browser fetches version information directly from GitHub.',

    // home
    h_intro: 'Software for microcontrollers with a touch screen. Here you find the firmware to install, the code on GitHub and an explanation to build on it yourself.',
    h_knop_dl: 'Download', h_knop_code: 'Code on GitHub',
    stabiel_held: 'Latest stable version: <strong>v{v}</strong> · {d}',
    t1_titel: 'Download', t1_tekst: 'The current version and the earlier versions BKOS4 and BKOS3, with notes per board.', t1_link: 'To the downloads',
    t2_titel: 'Build your own', t2_tekst: 'Which functions BKOS has to drive the screen, the touch layer and the IO, and how to make your own version with them.', t2_link: 'To the explanation',
    t3_titel: 'Hardware', t3_tekst: 'BKOS runs on the Bootcomputer, an on-board computer for boats. Information about that hardware is on bootcomputer.nl.', t3_link: 'To bootcomputer.nl',
    v_titel: 'Versions', v_nu: 'now', v_dl: 'Download',
    v_nui: 'The current version, grown out of BKOS4. With Lua apps and an app store, linked devices and wireless updates. Currently developed and tested on the 7-inch ESP32-S3 screen.',
    v_bkos4: 'Set up to run on many different ESP32 configurations without dropping the Raspberry Pi Pico. Also works on the current 7-inch screens.',
    v_bkos3: 'Made for the Raspberry Pi Pico and Pico W on the own circuit board, with a 2.8- or 4-inch screen.',
    lic_titel: 'Licence',
    lic_tekst: 'Free to use for hobby and other non-commercial use. The software is licensed under PolyForm Noncommercial 1.0.0, hardware designs and documentation under CC BY-NC-SA 4.0. <a href="https://github.com/brennyc86/BKOS-NUI/blob/main/LICENTIE.md">The licence in plain language</a> (Dutch).',
    disc_titel: 'Disclaimer',
    disc_tekst: 'BKOS is in development. Use at your own risk. BKOS can switch devices: leave work on an electrical installation to a professional when in doubt. It does not replace approved navigation or safety equipment.',

    // downloads
    d_titel: 'Downloads',
    d_intro: 'Everything is free. Pick the version that fits your screen. You install over USB, with the web installer in Chrome or Edge or with esptool.',
    d_huidig: 'current version',
    d_nui_intro: 'For the 7-inch ESP32-S3 screen (ESP32-8048S070C, 800 × 480). Updates then arrive wirelessly.',
    d_nui_installer: 'Web installer', d_nui_windows: 'Installer for Windows',
    d_stabiel: 'Stable versions',
    d_th_versie: 'Version', d_th_datum: 'Date', d_th_bestand: 'File', d_th_bestanden: 'Files', d_th_borden: 'Boards',
    d_nui_bin: 'The .bin file is the program itself (address 0x10000). On a device that already runs BKOS-NUI that is enough. For a new device or when coming from BKOS4, choose a clean install in the web installer; it also writes the bootloader and the partition table.',
    d_nui_ander: 'Older versions for other boards',
    d_nui_ander_tekst: 'BKOS-NUI is set up in the code for six boards. Up to version 0.2.2 files for other boards were released as well. After that only for the ESP32-S3: development now focuses on the 7-inch screen, and the Raspberry Pi Pico build does not compile at the moment.',
    d_b4_intro: 'BKOS4 was set up to run on many different ESP32 configurations without dropping the Raspberry Pi Pico. The files below are the builds that are ready in the BKOS4 repository, each version in its own folder. They are for the 7-inch screen (ESP32-8048S070C).',
    d_b4_noot: 'BKOS4 uses a different memory layout than BKOS-NUI. So write all three files and erase the memory first. On first start BKOS4 opens a WiFi network <code>BKOS4</code> to set up your own WiFi. With WiFi, BKOS4 can update itself to the newest BKOS4 version.',
    d_b4_test: 'Installing from the browser is also possible with the <a href="../installeren/?software=bkos4">web installer</a>. It is still being tested.',
    d_b4_ander: 'Other configurations (Raspberry Pi Pico, ESP32 on the own circuit board, CYD, 4.3 inch) you build yourself in the Arduino IDE: choose the board with <code>HARDWARE</code> at the top of <code>BKOS4.ino</code>, as described in the README.',
    d_code: 'Code on GitHub',
    d_b3_intro: 'For the Raspberry Pi Pico and Pico W on the own circuit board, with a 2.8- or 4-inch screen. The file below is for the Pico W with the 2.8-inch screen (ILI9341, 240 × 320). For another screen or the Pico without W, change a few settings in <code>hardware.h</code> and build BKOS3 yourself: <code>scherm_ili</code> (9341 for 2.8 inch, 9488 for 4 inch) and <code>hoofd_module__model</code> (0 for the Pico with an ESP8266-01, 1 for the Pico W).',
    d_b3_hoe: 'To install: hold the BOOTSEL button on the Pico W and connect it over USB. A drive <code>RPI-RP2</code> appears. Drag the .uf2 file onto it; the Pico restarts by itself.',

    // ontwikkelaars
    o_titel: 'Build your own with BKOS',
    o_intro: 'How BKOS drives the screen, the touch layer and the IO modules, so you can make an app or your own version. Everything below comes from the code; the function names are Dutch, as in the code.',
    o_route_titel: 'Three ways', o_naar: 'Read more',
    o_r1_titel: 'Make an app', o_r1_tekst: 'A small Lua script that runs inside BKOS-NUI, with a fixed set of functions. The easiest place to start.',
    o_r2_titel: 'Change BKOS-NUI', o_r2_tekst: 'The current version, with the hardware per board in one place. For those who want to change BKOS itself.',
    o_r3_titel: 'Start from BaseKOS', o_r3_tekst: 'The bare foundation of BKOS4: screen, touch, IO, WiFi and updates, without screens and apps.',
    o_b_titel: 'BaseKOS and BKOS4: the hardware functions',
    o_b_intro: 'BaseKOS is BKOS4 without the screens and apps. You choose the board with one line, call two functions in <code>setup()</code> and <code>loop()</code> and build the rest yourself. The example in BaseKOS does almost nothing: a tap on the screen changes the brightness.',
    o_b_bord: 'Choosing the board', o_th_bord: 'Board', o_th_arduino: 'In the Arduino IDE',
    o_hw3: 'ESP32 (38 pins) on the own circuit board',
    o_b_bord_noot: 'BKOS4 knows all six. In BaseKOS the settings are currently only worked out for 5 (7 inch); for the other boards they are in BKOS4 (<code>hardware.h</code>, <code>hw_scherm.h</code>, <code>hw_touch.h</code>, <code>hw_io.h</code>).',
    o_scherm: 'Screen',
    o_tft: 'The screen object (Arduino_GFX on the ESP32-S3, TFT_eSPI or ILI9341 on the smaller screens). Drawing uses the usual functions: <code>tft.fillScreen()</code>, <code>tft.fillRect()</code>, <code>tft.print()</code>.',
    o_tft_setup: 'Starts the screen, sets the rotation and shows the start screen.',
    o_tft_helder: 'Sets the backlight to <code>tft_helderheid</code> (0 to 100), or off when <code>tft_actief</code> is false.',
    o_tft_loop: 'Turns the screen off after <code>scherm_timer</code> seconds without touch and back on with a tap.',
    o_logo: 'Draws the BKOS logo.', o_kleuren: 'Fixed colours in RGB565.',
    o_touch: 'Touch',
    o_ts_setup: 'Starts the touch layer: XPT2046 on the small screens, GT911 on the ESP32-S3.',
    o_ts_touched: 'Returns true while the screen is being touched. Also sets <code>actieve_touch</code> and <code>scherm_touched</code> (the moment in <code>millis()</code>).',
    o_ts_xy: 'The touch position, converted to the 240 × 320 grid in which BKOS4 designs its screens.',
    o_io: 'IO modules',
    o_io_intro: 'The IO modules are chains of shift registers: per channel one bit out (switching) and one bit in (measuring). BKOS4 knows two ways to connect them (<code>IO_METHODE</code>):',
    o_io_m1: '<strong>1, direct</strong>: the microcontroller does the clocking itself, with the pins <code>HC_PCK</code> (parallel clock), <code>HC_SCK</code> (serial clock), <code>HC_UIT</code> (data out), <code>HC_IN</code> (data in) and <code>HC_ID</code> (module ID). Used on the Pico and the ESP32 on the own circuit board.',
    o_io_m2: '<strong>2, via a module</strong>: an ATtiny does the clocking and talks serially to the microcontroller. Used on the CYD and the ESP32-S3 screens.',
    o_io_boot: 'Prepares the IO, finds out which modules are present and loads the default layout.',
    o_io_detect: 'Reads the ID code of each connected module into <code>aparaten[]</code> (count in <code>aparaten_cnt</code>).',
    o_io_io: 'One round: all desired states in <code>io_output[]</code> go out and all measurements go to <code>io_input[]</code>. A changed input gets <code>io_gewijzigd[i] = true</code>.',
    o_io_loop: 'Calls <code>io()</code> as soon as <code>io_timer</code> (5000 ms by default) has passed.',
    o_io_schakel: 'Toggles a channel, also for inverted circuits.',
    o_io_status: 'Converts a value from <code>io_output[]</code> to what you show: 0 off, 1 on, 2 blocked.',
    o_io_output: 'Values in <code>io_output[]</code>: 0 off, 1 on, 2 inverted off (high), 3 inverted on (low), 4 blocked (low), 5 inverted blocked (high).',
    o_th_module: 'Module',
    o_m2: '8-bit logic module (8 inputs)', o_m3: '16-bit logic module (16 inputs)', o_m50: '8-bit hub', o_m51: 'analogue hub', o_m52: 'UART hub',
    o_m130: '8-bit switch module (8 outputs)', o_m147: '16-bit switch module (16 outputs)',
    o_m_meer: 'The code reserves more codes (communication, button panels, game controllers); those are not worked out yet.',
    o_net: 'WiFi and updates',
    o_wm: 'Connects to the known WiFi network, or opens the network <code>BKOS4</code> to set one up.',
    o_wifi: 'Connect and check; the state is in <code>wifi__verbonden</code>.',
    o_ota: 'Looks on GitHub for a newer version at start-up and installs it, and enables network updates from the Arduino IDE.',
    o_b_bron: 'Source: <a href="https://github.com/BrendanKoster86/BaseKOS">BaseKOS</a> and <a href="https://github.com/BrendanKoster86/BKOS4">BKOS4</a> on GitHub.',
    o_n_titel: 'Changing BKOS-NUI',
    o_n_intro: 'In BKOS-NUI everything that differs per board is in <code>platform.h</code>: screen size, pins, touch layer and IO bus. You choose the board when compiling with a flag such as <code>-DPLATFORM_CYD28=1</code>; without a flag it is the ESP32-S3, and an RP2040 is detected automatically.',
    o_n_tft: 'Start and maintain the screen (including the screen timer).',
    o_n_helder: 'Brightness in percent.',
    o_n_ts: 'Touch, with a calibration that is saved (<code>ts_kalibratie_laden()</code>, <code>ts_kalibratie_opslaan()</code>).',
    o_n_detect: 'Finds the connected modules (up to 30, together up to 240 channels).',
    o_n_cyclus: 'One round of switching and measuring, with <code>io_output[]</code>, <code>io_input[]</code>, <code>io_richting[]</code> and <code>io_namen[]</code> per channel.',
    o_n_label: 'The label of a channel, such as A1 or B16.',
    o_n_regels: 'Two rules you do not want to miss. A channel set as an input is never driven as an output. And on the ESP32-S3 and the CYD the IO bus to the ATtiny runs over the same serial port as <code>Serial</code>: do not use <code>Serial.print</code> there, it disturbs the IO.',
    o_n_bron: 'Source: <a href="https://github.com/brennyc86/BKOS-NUI/tree/main/BKOS_NUI">BKOS_NUI</a> (<code>platform.h</code>, <code>hw_scherm.h</code>, <code>hw_touch.h</code>, <code>hw_io.h</code>, <code>io.h</code>). The ATtiny firmware is in <a href="https://github.com/brennyc86/BKOSS">BKOSS</a>.',
    o_l_titel: 'Making an app',
    o_l_intro: 'An app is a folder with <code>manifest.json</code> and <code>main.lua</code>. It runs in Lua 5.4, shielded from files and network; everything goes through the <code>bkos.*</code> functions. You design for one screen size and BKOS scales to the real screen.',
    o_l_teken: 'Drawing and text; <code>bkos.W</code> and <code>bkos.H</code> are the dimensions, <code>bkos.colors.*</code> the theme colours.',
    o_l_io: 'IO channels by number; with <code>readName</code>, <code>writeName</code> and <code>toggleName</code> by name.',
    o_l_mod: 'How many channels and modules there are, and of which type.',
    o_l_data: 'Shared data such as time, weather and tide, with <code>bkos.data.age()</code> for the age.',
    o_l_sys: 'System.',
    o_l_knop1: 'Full manual (Dutch)', o_l_knop2: 'Submit an app',
    o_hardware: 'Information about the hardware itself is on <a href="https://bootcomputer.nl/">bootcomputer.nl</a>. Found a bug or have a question? <a href="https://github.com/brennyc86/BKOS-NUI/issues">Open an issue on GitHub</a>.',

    // installeren
    i_banner: 'This installer is still being tested.',
    i_titel: 'Install from the browser', i_test: 'testing',
    i_intro: 'For BKOS-NUI, BKOS4 and BKOS3. Works in Chrome or Edge on a computer, with a USB cable.',
    i_s1: '1. Software', i_s2: '2. Board', i_s3: '3. Version', i_s4: '4. Install',
    i_eerst_software: 'Choose the software first.',
    i_bijwerken: 'Update: only the program, settings stay',
    i_schoon: 'Clean install: also bootloader and partition table, erases everything (needed when coming from BKOS4)',
    i_knop: 'Connect and install',
    i_geen_usb: 'This browser cannot install over USB. Use Chrome or Edge on a computer.',
    i_wis_noot: 'Tick erasing the device in the next window. That is needed: this software uses a different memory layout than what is on it now, and without erasing the old software may keep starting.',
    i_uf2: 'Download the .uf2 file',
    i_pico_hoe: 'Hold the BOOTSEL button on the Pico W and connect it over USB. Drag the file onto the drive <code>RPI-RP2</code>; the Pico restarts by itself.',
    i_lijst: 'The list of software and versions is in <a href="software.json">software.json</a>. Adding a new version is one more entry.'
  };

  var pagina = document.body.getAttribute('data-pagina') || 'home';

  // ---------- taal ----------
  var param = (location.search.match(/[?&]lang=(nl|en)\b/) || [])[1];
  var taal = param || ((navigator.language || 'nl').toLowerCase().indexOf('nl') === 0 ? 'nl' : 'en');
  var NL = {};
  document.querySelectorAll('[data-t]').forEach(function (el) { NL[el.getAttribute('data-t')] = el.innerHTML; });
  document.querySelectorAll('[data-t-alt]').forEach(function (el) { NL[el.getAttribute('data-t-alt')] = el.getAttribute('alt'); });
  NL['titel_' + pagina] = document.title;
  NL.stabiel_held = 'Laatste stabiele versie: <strong>v{v}</strong> · {d}';
  NL.geen_gegevens = 'Kon de gegevens niet ophalen. Bekijk ze op GitHub.';
  EN.geen_gegevens = 'Could not fetch the data. See them on GitHub.';
  function t(k) { var d = taal === 'en' ? EN : NL; return d[k] != null ? d[k] : (NL[k] != null ? NL[k] : k); }

  function zetTaal(nieuw) {
    taal = nieuw;
    document.documentElement.lang = taal;
    document.title = t('titel_' + pagina);
    document.querySelectorAll('[data-t]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-t')); });
    document.querySelectorAll('[data-t-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-t-alt'))); });
    var knop = document.getElementById('taalknop');
    knop.textContent = taal === 'en' ? 'NL' : 'EN';
    knop.setAttribute('aria-label', taal === 'en' ? 'Naar het Nederlands' : 'Switch to English');
    // interne links houden de taal vast
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (/^(https?:|mailto:|#)/.test(h) || /\.json$/.test(h)) return;
      h = h.replace(/([?&])lang=(nl|en)&?/, '$1').replace(/[?&]$/, '');
      if (taal === 'en') {
        var i = h.indexOf('#'), basis = i < 0 ? h : h.slice(0, i), anker = i < 0 ? '' : h.slice(i);
        h = basis + (basis.indexOf('?') < 0 ? '?' : '&') + 'lang=en' + anker;
      }
      a.setAttribute('href', h);
    });
    tekenAlles();
  }
  document.getElementById('taalknop').addEventListener('click', function () {
    var nieuw = taal === 'en' ? 'nl' : 'en';
    try {
      var q = location.search.replace(/([?&])lang=(nl|en)&?/, '$1').replace(/[?&]$/, '');
      q = q + (q ? '&' : '?') + 'lang=' + nieuw;
      history.replaceState(null, '', location.pathname + q + location.hash);
    } catch (e) {}
    zetTaal(nieuw);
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
    return d.toLocaleDateString(taal === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', year: 'numeric' });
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

  if (taal !== 'nl') zetTaal(taal);
})();

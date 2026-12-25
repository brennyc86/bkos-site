# AGENTS.md: de BKOS-site aanpassen (voor elke AI)

Schrijf en antwoord in het Nederlands. Eigenaar: Brendan.

- Statische site, geen build-stap. Teksten staan in de HTML (Nederlands) en de vertalingen in `talen/*.js`
  (sleutels = `data-t`/`data-t-alt` in de HTML). Pas je een tekst aan, doe dan alle talen.
- **Verzin niets**: specificaties, versies en downloads komen uit de echte repo's (BKOS-NUI, BKOS-installer,
  BrendanKoster86/BKOS3, BKOS4, BaseKOS). Live gegevens haalt `site.js` op bij GitHub.
- Noem het niet "open source": de software valt onder PolyForm Noncommercial 1.0.0, hardware/documentatie onder
  CC BY-NC-SA 4.0. "De code is openbaar in te zien" mag wel.
- Houd de testfase-banner en de disclaimer op de site. Geen privégegevens (mail, telefoon, adres) van de eigenaar.
- Eerst op https://test.bkos.nl (`tools/uitrollen.sh test`); live (`tools/uitrollen.sh live`) alleen na akkoord
  van Brendan. Test op 390 en 1280 px breed.
- Server: Neurenberg (46.224.153.119, Virtualmin). Virtuele server `bkos.nl` (gebruiker `bkos`) met sub-servers
  `test.bkos.nl` en `online.bkos.nl`. Kom niet aan andere sites op die server.
- Nieuwe software of versie in de installer/downloads: voeg een regel toe aan `installeren/software.json` (bestanden altijd via een vaste commit-SHA, offsets in bytes). BKOS-NUI-versies komen vanzelf uit `releases.json`.
- Talen: Nederlands staat in de HTML (`data-t`), vertalingen in `talen/en.js`, `de.js`, `fr.js`, `es.js` (zelfde sleutels, zelfde HTML-tags). Nieuwe tekst = in alle vijf. Elke pagina heeft `data-pagina` op `<body>` en hreflang-links. Taalkeuze wordt in localStorage (`bkos_taal`) onthouden.
- De voorpagina is een portaal: bovenaan Verbinden (online.bkos.nl = BKOS Online connect) en Firmware installeren (/installeren/). De installer hoort niet op online.bkos.nl.

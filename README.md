# bkos-site

De website van **BKOS**, de software (een klein besturingssysteem voor aanraakschermen) die nu op de [Bootcomputer](https://bootcomputer.nl/) draait: informatie, apps, apparaten, downloads, een
doorkijkje in de code op GitHub en de eerdere versies (BKOS3, BKOS4) plus BaseKOS als startpunt voor eigen software.

- Test: https://test.bkos.nl (niet vindbaar voor zoekmachines)
- Live: https://bkos.nl (nu nog een wachtpagina, de site gaat live na akkoord van Brendan)
- Online tools: https://online.bkos.nl (BKOS Online connect) en https://online.bkos.nl/installer/ (web-installer)

Statische site zonder build-stap: `index.html` (landing), `downloads/`, `ontwikkelaars/` (hardwarefuncties, zelf bouwen), `installeren/` (web-installer in test, lijst in `installeren/software.json`), `stijl.css`, `site.js`, `afbeeldingen/`. Nederlands met Engels
(knop EN/NL, of `?lang=en`). `site.js` haalt in de browser van de bezoeker de stabiele versies
(`firmware/releases.json`), de laatste commits (GitHub-API) en de appwinkel (`appstore/index.json`) op uit
[brennyc86/BKOS-NUI](https://github.com/brennyc86/BKOS-NUI). Geen cookies, geen tracking.

Uitrollen naar de server (Neurenberg, Virtualmin-gebruiker `bkos`): `tools/uitrollen.sh test|live|binnenkort|online`.
Zie [AGENTS.md](AGENTS.md).

## Licentie
Teksten en afbeeldingen: CC BY-NC-SA 4.0 (zoals de documentatie van de Bootcomputer). Copyright Brendan Koster.

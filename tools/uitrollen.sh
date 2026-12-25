#!/bin/sh
# Zet de site op de server Neurenberg (Virtualmin, gebruiker bkos).
#   tools/uitrollen.sh test        -> https://test.bkos.nl (niet vindbaar voor zoekmachines)
#   tools/uitrollen.sh live        -> https://bkos.nl (alleen na akkoord van Brendan)
#   tools/uitrollen.sh binnenkort  -> https://bkos.nl krijgt de wachtpagina
#   tools/uitrollen.sh online      -> https://online.bkos.nl: kopie van BKOS Online connect + installer
# Alleen gecommitte bestanden gaan mee (git archive), behalve bij 'online' (zie hieronder).
set -eu
SERVER=claude@46.224.153.119
HIER=$(cd "$(dirname "$0")/.." && pwd)
DOEL=${1:-}
case "$DOEL" in
  test)       MAP=/home/bkos/domains/test.bkos.nl/public_html ;;
  live)       MAP=/home/bkos/public_html ;;
  binnenkort) MAP=/home/bkos/public_html ;;
  online)     MAP=/home/bkos/domains/online.bkos.nl/public_html ;;
  *) echo "gebruik: $0 test|live|binnenkort|online" >&2; exit 1 ;;
esac
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir "$TMP/site"
if [ "$DOEL" = online ]; then
  # BKOS Online connect (zoals op https://brennyc86.github.io/bkos/) + de web-installer.
  # Bron: de lokale clones van startpagina en BKOS-NUI (eerst git pull doen).
  APP=${APP:-$HIER/../startpagina/bkos}
  NUI=${NUI:-$HIER/../BKOS-NUI}
  cp -a "$APP/." "$TMP/site/"
  mkdir -p "$TMP/site/installer"
  cp "$NUI/installer/index.html" "$TMP/site/installer/"
else
  git -C "$HIER" archive HEAD index.html stijl.css site.js afbeeldingen talen downloads ontwikkelaars installeren binnenkort | tar -x -C "$TMP/site"
  if [ "$DOEL" = binnenkort ]; then
    mv "$TMP/site/binnenkort" "$TMP/b"; rm -rf "$TMP/site"; mv "$TMP/b" "$TMP/site"
  else
    rm -rf "$TMP/site/binnenkort"
  fi
  if [ "$DOEL" = test ]; then
    printf 'Header set X-Robots-Tag "noindex, nofollow"\n' > "$TMP/site/.htaccess"
    printf 'User-agent: *\nDisallow: /\n' > "$TMP/site/robots.txt"
  fi
fi
tar -C "$TMP/site" -czf "$TMP/site.tgz" .
scp -q "$TMP/site.tgz" "$SERVER:/tmp/bkos-site.tgz"
ssh "$SERVER" "set -e; cd /; sudo install -d -o bkos -g bkos -m 750 '$MAP'; \
  sudo -u bkos sh -c 'find \"$MAP\" -mindepth 1 -delete'; \
  sudo -u bkos tar -xzf /tmp/bkos-site.tgz -C '$MAP' --no-same-owner; \
  sudo -u bkos find '$MAP' -type d -exec chmod 755 {} + ; sudo -u bkos find '$MAP' -type f -exec chmod 644 {} + ; \
  rm -f /tmp/bkos-site.tgz; echo klaar: $MAP"

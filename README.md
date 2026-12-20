# Piraten Malreihe

Ein browserbasiertes Lernspiel, bei dem Kinder Kapitänin Josefine und Papagei Koko auf einer Reise durch die Einmaleins-Inseln begleiten.

Das Projekt wurde mit **Google PillowFort** erstellt und verwendet im Browserspiel zusätzlich **Phaser**. PillowFort stellt in der ursprünglichen Plattformumgebung die optionale plattformweite Speicherung bereit. Beim selbstständigen Hosting funktioniert das Spiel mit dem lokalen Browserspeicher als Fallback.

## Mit Pillowfort spielen

- [Piraten Malreihe direkt in Pillowfort spielen](https://labs.google.com/pillowfort/title/bf383e79-f85f-4586-8e79-cda311c4b825)
  Benötigt ein Google-Konto in einer für Pillowfort freigeschalteten Region.
- [Pillowfort kennenlernen – KI-Experiment von Google Labs](https://labs.google.com/pillowfort/about)

## Eindrücke

![Titelbild von Piraten Malreihe](docs/screenshots/title-screen.jpg)

![Spielansicht von Piraten Malreihe](docs/screenshots/gameplay-screen.jpg)

![Schatzfässer-Modus in der 10er-Reihe](docs/screenshots/ingame-screen.png)

![Kanonen-Fahrt im Nachtmodus](docs/screenshots/ingame-night.png)

![Ingame-Shop mit Kapitänin Josefine und Piratenausrüstung](docs/screenshots/ingame-shop.png)

## Spielumfang

- elf Spielinseln vom 10er- bis zum 1x1-Abschluss
- vollständige deutsche und englische Oberfläche mit umschaltbaren Profilsprachen
- Auswahl-, Zahlen- und Bonus-Aufgaben sowie ein Kanonenmodus
- acht neue Divisionsmissionen mit Piko über antiken Burgen und Inselruinen
- Schatzkammer mit freischaltbaren Artefakten und Missionsfortschritt
- Sterne, Münzen, Cargo-Freischaltungen und Kosmetik
- mehrere Spielerprofile
- Musik, Soundeffekte und optionale Vorlesefunktion
- automatische Speicherung im Browser
- geheime Flaschenpost mit Rätseln und Bonusmünzen auf der Schatzkarte
- druckbare Urkunden und Abzeichen als PNG-Download
- Bedienung mit Maus oder Touchscreen

## Lokal starten

Voraussetzungen: Node.js 26 LTS oder neuer und npm.

```bash
npm ci
npm run build
npm run serve
```

Danach ist das Spiel unter [http://localhost:8080](http://localhost:8080) erreichbar.

Die Datei `index.html` sollte über einen HTTP-Server geöffnet werden, nicht direkt per Doppelklick, damit Assets, Audio und Schriftarten konsistent geladen werden.

## Entwicklung

Der TypeScript-Quellcode liegt in [`src/`](src/). Der Einstiegspunkt ist [`src/main.ts`](src/main.ts).

Nützliche Befehle:

```bash
npm run check         # TypeScript prüfen
npm run build         # dist/bundle.js neu erzeugen
npm run release       # prüfen und bauen
npm run serve         # lokalen statischen Webserver starten
npm run package:site  # veröffentlichbare Seite in _site/ erzeugen
```

### Was ist `bundle.js`?

[`dist/bundle.js`](dist/bundle.js) ist der aus den TypeScript- und JavaScript-Modulen erzeugte Browser-Build. Der Webserver führt kein TypeScript aus und benötigt zur Laufzeit auch kein Node.js.

Der Build mit `esbuild`:

1. startet bei [`src/main.ts`](src/main.ts),
2. folgt den lokalen Imports,
3. übersetzt TypeScript nach JavaScript,
4. schreibt das Ergebnis als eigenständiges Browser-Skript nach `dist/bundle.js`.

Phaser wird dabei nicht in das Bundle kopiert. Es wird wie bisher über das CDN-Skript in [`index.html`](index.html) als globale Browser-Bibliothek geladen.

## Als statische Website veröffentlichen

Das Verzeichnis kann mit jedem statischen Hoster betrieben werden. Eine Veröffentlichung muss diese Pfade zusammen enthalten:

```text
index.html
assets/
dist/bundle.js
```

`npm run package:site` erzeugt daraus ein sauberes Verzeichnis [`_site/`](_site/) mit genau diesen Laufzeitdateien und den Lizenzhinweisen.

Azure Static Web Apps, Azure Storage Static Website oder GitHub Pages sind dafür passend. Ein Node.js-Server bzw. Azure App Service ist nicht erforderlich, da das Spiel keinen eigenen Backend-Dienst verwendet.

### GitHub Pages

Für die automatische Veröffentlichung ist [`.github/workflows/pages.yml`](.github/workflows/pages.yml) enthalten:

1. Repository auf GitHub erstellen und die Dateien hochladen.
2. Im Repository **Settings → Pages** als Quelle **GitHub Actions** wählen.
3. Änderungen auf den Branch `main` pushen oder den Workflow manuell starten.

Der Workflow prüft den TypeScript-Code, baut `bundle.js`, erzeugt `_site/` und veröffentlicht es auf GitHub Pages.

## Externe Browser-Abhängigkeiten

[`index.html`](index.html) lädt:

- Phaser 4.3.0 von jsDelivr
- die optionale PillowFort-Storage-Integration von `gstatic.com`

Ist der PillowFort-Speicherdienst nicht verfügbar, verwendet [`src/platform.ts`](src/platform.ts) den Browserspeicher bzw. einen temporären Arbeitsspeicher als Fallback. Fortschritt ist beim selbstständigen Hosting daher pro Browser und Website-Adresse gespeichert.

Phaser muss zum Starten erreichbar sein. Für eine vollständig selbst gehostete Variante kann Phaser als lokale Datei ausgeliefert werden und der CDN-Verweis in `index.html` entsprechend angepasst werden.

## Lizenzen und Attribution

- Erstellt mit [Google Pillowfort](https://labs.google.com/pillowfort/about), einem KI-Experiment von Google Labs.
- [Originalveröffentlichung von Piraten Malreihe in Pillowfort](https://labs.google.com/pillowfort/title/bf383e79-f85f-4586-8e79-cda311c4b825) (Google-Konto und freigeschaltete Region erforderlich).
- Phaser ist unter der MIT-Lizenz verfügbar; Hinweise zu enthaltenen Drittanbietern stehen in [`LICENSES.txt`](LICENSES.txt).
- Schriftdateien und zugehörige Lizenzen befinden sich unter [`assets/fonts/`](assets/fonts/).

Vor einer kommerziellen Veröffentlichung sollten zusätzlich die Rechte an sämtlichen eigenen Bildern, Sounds, Musikstücken und sonstigen Spielinhalten geprüft und bei Bedarf um eine Projektlizenz ergänzt werden.

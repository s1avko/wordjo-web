# wordjo-web

Die Website von [wordjo.de](https://wordjo.de): Hilfe und Kontakt, Datenschutzerklärung, Impressum und `app-ads.txt` für AdMob. Reines HTML und CSS mit einem kleinen Script für die Rangliste, ausgeliefert über GitHub Pages aus `main`.

| Pfad | Zweck |
| --- | --- |
| `/` | Support-Seite, im App Store als Support- und Marketing-URL eingetragen |
| `/datenschutz/` | Datenschutzerklärung für App und Website, in der App, in App Store Connect und in AdMob verlinkt |
| `/impressum/` | Impressum nach ECG und MedienG |
| `/app-ads.txt` | Verkäuferangabe für AdMob, muss auf der Domain liegen, die im App Store als Entwickler-Website steht |
| `/presse/` | Kurzbeschreibung, Fakten, App-Icon und Screenshots für Berichte über Wordjo |
| `/vorschau.jpg` | Vorschaubild, wenn jemand einen Link auf wordjo.de teilt (WhatsApp, Messenger, soziale Netzwerke), 1200 × 630 |
| `/rangliste.json` | Wordjos aktuelle Plätze im App Store Österreich und die Bewertung, schreibt der Workflow „Rangliste“ |
| `/app-store-badge.svg` | Apples Badge „Laden im App Store“, unverändert aus den Marketing-Tools von Apple |

Die Schrift Bricolage Grotesque liegt unter `fonts/` mit ihrer Lizenz (SIL Open Font License). Die Seite lädt nichts von anderen Servern und setzt keine Cookies, auch das App-Store-Badge liegt deshalb hier. Apple erlaubt das Badge nur unverändert, mindestens 40 px hoch und mit einem Viertel seiner Höhe Abstand zu allem anderen. Ändert sich an der App etwas, das Daten betrifft (neue Library, neuer Dienst), muss `datenschutz/index.html` mitgehen.

## Rangliste

Der Workflow `rangliste.yml` holt etwa stündlich Apples Top 100 der kostenlosen iPhone-Apps für Österreich, je Kategorie eine Liste. Er schreibt Wordjos Plätze nach `rangliste.json`, wenn sich etwas geändert hat, sonst alle sechs Stunden. Dazu kommen der Sterne-Schnitt und die Zahl der Bewertungen aus Österreich, Deutschland und der Schweiz. Die Startseite zeigt sie nicht an. Die Startseite liest nur diese Datei, Besucher haben also keinen Kontakt zu Apple.

Auf GitHubs Zeitpläne ist kein Verlass, von stündlichen Läufen fallen die meisten aus. Deshalb startet jeder Lauf nach einer Stunde Pause den nächsten. Die Pause ist die Wartezeit der Umgebung `stuendlich` (Settings > Environments, „Wait timer“ 60 Minuten). Fehlt sie, bricht der Workflow ab und nur der Zeitplan bleibt.

- Eine Kategorie, in der Wordjo nicht unter den ersten 100 ist, fehlt in der Anzeige. Ist es keine, bleibt der ganze Abschnitt weg.
- Fällt Apples Liste aus, schlägt der Workflow fehl und die letzten Plätze bleiben stehen. Nach 24 Stunden blendet die Startseite sie aus.
- Die Kategorien und ihre Namen kommen aus Wordjos Eintrag im App Store. Ändern sie sich in App Store Connect, zieht die Anzeige von selbst nach.

## Einrichtung

GitHub Pages: Settings > Pages, Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`. Custom domain `wordjo.de` (steht auch in `CNAME`), danach „Enforce HTTPS“.

DNS bei Spaceship für `wordjo.de`:

| Typ | Host | Wert |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | s1avko.github.io |

Die MX-Einträge für die E-Mail bleiben, wie sie sind.

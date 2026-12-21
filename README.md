# wordjo-web

Die Website von [wordjo.de](https://wordjo.de): Hilfe und Kontakt, Datenschutzerklärung, Impressum und `app-ads.txt` für AdMob. Reines HTML und CSS, ausgeliefert über GitHub Pages aus `main`.

| Pfad | Zweck |
| --- | --- |
| `/` | Support-Seite, im App Store als Support- und Marketing-URL eingetragen |
| `/datenschutz/` | Datenschutzerklärung für App und Website, in der App, in App Store Connect und in AdMob verlinkt |
| `/impressum/` | Impressum nach ECG und MedienG |
| `/app-ads.txt` | Verkäuferangabe für AdMob, muss auf der Domain liegen, die im App Store als Entwickler-Website steht |
| `/presse/` | Kurzbeschreibung, Fakten, App-Icon und Screenshots für Berichte über Wordjo |
| `/vorschau.jpg` | Vorschaubild, wenn jemand einen Link auf wordjo.de teilt (WhatsApp, Messenger, soziale Netzwerke), 1200 × 630 |
| `/app-store-badge.svg` | Apples Badge „Laden im App Store“, unverändert aus den Marketing-Tools von Apple |

Die Schrift Bricolage Grotesque liegt unter `fonts/` mit ihrer Lizenz (SIL Open Font License). Die Seite lädt nichts von anderen Servern und setzt keine Cookies, auch das App-Store-Badge liegt deshalb hier. Apple erlaubt das Badge nur unverändert, mindestens 40 px hoch und mit einem Viertel seiner Höhe Abstand zu allem anderen. Ändert sich an der App etwas, das Daten betrifft (neue Library, neuer Dienst), muss `datenschutz/index.html` mitgehen.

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

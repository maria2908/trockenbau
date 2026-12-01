# Bauelemente & Innenausbau

Website von Arianit Uka, Kiefernweg 22 a, 93326 Abensberg.
Zieladresse: https://innenausbau-abensberg.de/
Hosting: GitHub Pages. Domainverwaltung: checkdomain.

## Dateien und lokale Vorschau

- `index.html`: Leistungen, Projekte, Einsatzgebiet und Kontakt.
- `projekte.html`: Projektgalerie mit Vorher-Nachher-Vergleichen und Filtern.
- `impressum.html`, `datenschutz.html`: Unternehmens- und Datenschutzangaben.
- `styles.css`, `tailwind.css`, `script.js`, `imgs/`: Gestaltung und Interaktionen.
- `CNAME`: Domain für GitHub Pages bei Veröffentlichung aus einem Branch.
- `.nojekyll`: unverarbeitete Auslieferung der statischen Dateien.
- `robots.txt`, `sitemap.xml`: Suchmaschinen-Zugriff und öffentliche Inhaltsseiten.

Lokal: `python -m http.server 8765 --bind 127.0.0.1`, danach
http://127.0.0.1:8765/ öffnen. Beenden mit Strg+C. Es ist kein Build nötig.
Die ursprüngliche Tailwind-Konfiguration liegt nicht vor; zusätzliche CSS-Regeln
in `styles.css` ergänzen. Die vier Seiten behalten denselben Header.

## Domain und GitHub Pages einrichten

Die Dateien sind vorbereitet, aber nicht durch diese Bearbeitung auf GitHub
veröffentlicht. Die GitHub-Einstellungen konnten wegen eines Verbindungsfehlers
nicht abgerufen werden. Das lokale Repository heißt `maria2908/trockenbau`,
der aktuelle lokale Branch ist `master`.

1. Die geänderten Dateien einschließlich `CNAME`, `.nojekyll`, `robots.txt` und
   `sitemap.xml` in das tatsächliche Pages-Quellverzeichnis veröffentlichen.
2. Im Repository unter **Settings → Pages** die Veröffentlichungsquelle prüfen.
   Bei Veröffentlichung aus diesem Branch: **Deploy from a branch**, `master`,
   `/(root)` wählen. Einen bereits eingerichteten funktionierenden Workflow
   nicht ungeprüft ersetzen; bei Actions zählt dessen Deployment-Konfiguration.
3. Unter **Custom domain** `innenausbau-abensberg.de` speichern. Die Domain
   zusätzlich über die GitHub-Kontoeinstellungen verifizieren; den von GitHub
   ausgegebenen TXT-Wert beim Domainanbieter hinterlegen.
4. Danach im checkdomain-Kundenbereich die Web-DNS-Einträge entsprechend der
   nachstehenden Tabelle setzen. Das vorhandene CNAME-Repository-File allein
   ersetzt weder die DNS-Einstellungen noch die Pages-Einstellungen.
5. Nach erfolgreicher DNS-Prüfung und Zertifikatsausstellung in GitHub Pages
   **Enforce HTTPS** aktivieren. Domain und `www` im Browser prüfen.

### DNS für diese Domain

| Name | Typ | Ziel |
| --- | --- | --- |
| `@` (innenausbau-abensberg.de) | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `maria2908.github.io` |

Bei `www` steht nur der Hostname, ohne `https://` und ohne `/trockenbau`.
Andere A-/AAAA-Einträge für diese Web-Hosts müssen zur Pages-Konfiguration passen.
Bei der Prüfung am 26. November 2026 zeigten die Hauptdomain und `www` noch auf
`130.185.109.77`; die Hauptdomain hatte zusätzlich den abweichenden AAAA-Eintrag
`2a01:4a0:2002:4:1da9:a99f:5423:3cf1`. Diese alten Web-Ziele durch die passenden
Pages-Einträge ersetzen. Wird kein IPv6 für die Website eingerichtet, den alten
AAAA-Web-Eintrag entfernen; andernfalls die offiziellen GitHub-Pages-IPv6-Ziele
verwenden. Bei `www` widersprechende A-/AAAA-Einträge entfernen, bevor dort der
CNAME gesetzt wird. MX-Einträge und sonstige Mail-/Verifizierungs-TXT-Einträge
nicht entfernen.

Der Betreiber hat bestätigt, dass die Website am 26. November 2026 noch nicht
veröffentlicht ist und später am Tag veröffentlicht werden soll. Die öffentliche
HTTPS-Seite war bei der Prüfung noch nicht erreichbar; ein Live-Erfolg ist nicht
bestätigt. DNS-Änderungen können laut GitHub bis zu 24 Stunden benötigen.

Anleitungen:
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://www.checkdomain.de/support/nameserver-dns/nutzung-einrichtung-dns/ip-adresse/

## Google und Auffindbarkeit

Die Startseite nennt Innenausbau, Trockenbau, Bauelemente, Renovierung sowie
Fenster- und Türenmontage. Abensberg ist der tatsächliche Firmensitz; Regensburg,
Neumarkt, München und die weiteren Orte sind Einsatzgebiete, keine Filialen.
Die bisherigen 72 Orte bleiben im HTML, München ist als weiterer Ort ergänzt.

Canonical-Adressen, Open-Graph-/Twitter-Vorschaudaten und absolute Bildadressen
sind auf die Domain gesetzt. Strukturierte Daten beschreiben den Betrieb,
Leistungen und die Projektseite. Startseite und Projektgalerie sind indexierbar
und in der Sitemap. Die rechtlichen Seiten bleiben auf `noindex, follow` und
werden deshalb nicht in die Sitemap aufgenommen.

Nach erfolgreicher Veröffentlichung:

1. Domain-Property `innenausbau-abensberg.de` in Google Search Console hinzufügen.
   Den dort erzeugten DNS-TXT-Eintrag bei checkdomain eintragen. Kein Platzhalter
   für eine Google-Verifizierung wurde in die Website geschrieben.
2. https://innenausbau-abensberg.de/sitemap.xml als Sitemap einreichen.
3. Startseite und Projektseite mit der URL-Prüfung prüfen und Indexierung anfragen.
4. Ein passendes Google-Unternehmensprofil mit dem tatsächlichen Betriebssitz,
   passenden Leistungen und realem Einzugsgebiet pflegen; echte Kundenbewertungen
   und Projektbilder ergänzen. Dafür wurden keine Bewertungen erfunden.
5. Suchanfragen und Indexierungsstatus in Search Console beobachten.

Eine Aufnahme oder Platzierung auf Seite 1 wird dadurch nicht garantiert.
Quelle: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

## Datenschutz und Kontakt

GitHub Pages und dessen Sicherheitsprotokollierung wurden anhand der offiziellen
GitHub-Hinweise ergänzt. Eine konkrete Tagesfrist für Besucherprotokolle wurde
nicht erfunden; die GitHub-Angaben nennen nur zweck-/pflichtbezogene Kriterien.
Die tatsächlichen Anbietervereinbarungen müssen zum eingesetzten Konto passen.
Die Domainregistrierung bei checkdomain wurde nicht mit Hosting gleichgesetzt.

EmailJS-Konfiguration, Bibliothek, Formular und gesamtes `script.js` wurden bei
dieser Domain-Anpassung unverändert gelassen. Die Konfigurationswerte sind
weiterhin leer: Der Formularversand ist noch nicht eingerichtet. Telefon und
E-Mail sind unabhängig davon erreichbar. Vor Aktivierung müssen die Einrichtung,
Missbrauchsschutz, Anbietervereinbarungen und tatsächlicher Versand geprüft werden.

Kontaktanfragen nur so lange speichern, wie zur Bearbeitung nötig, und danach
manuell löschen, sofern kein weiterer rechtlicher Aufbewahrungsgrund besteht.
Die Datenschutzerklärung richtet keine automatische Löschung ein.
Weitere betriebsabhängige Angaben (etwa eine vorhandene USt-IdNr./W-IdNr. und
berufsrechtliche Angaben) sowie Bild- und Bewertungsfreigaben bleiben zu prüfen.

Quellen:
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection
- https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement

## Verifikation vom 26. November 2026

- Vier identische Header und funktionsfähige lokale Navigation, einschließlich
  Sprunglinks von der Projektseite zur Startseite.
- Eindeutige IDs, genau eine Hauptüberschrift pro Seite und gültiges JSON-LD.
- Absolute Canonical-/Vorschaudaten passen zur endgültigen Domain.
- Sitemap enthält nur die beiden indexierbaren Inhaltsseiten; robots.txt
  verweist auf ihre absolute Adresse. CNAME enthält nur den Domainnamen.
- Alle lokalen HTML-/CSS-/JS-/Bildverweise und Sprungziele geprüft; die vier
  Seiten, robots.txt, sitemap.xml, CNAME und Favicon liefern lokal HTTP 200.
- Keine fehlgeschlagenen Bildladungen auf der Startseite; schmale Ansicht ohne
  horizontalen Überlauf. Mobiles Menü schließt nach Linkauswahl.
- Acht Ortsgruppen, einschließlich des neuen München-Eintrags, im Browser geprüft.
- GitHub-Hosting-Angaben im Datenschutz ohne verbleibende Hosting-Platzhalter.
- `node --check script.js` und `git diff --check` erfolgreich.
- EmailJS-Konfiguration, Bibliothek, Formular und gesamter JavaScript-Code
  blieben bei dieser Domain-Anpassung unverändert; kein Versandtest ausgelöst.

Eine Prüfung des Live-Betriebs (Zertifikat, DNS-Endzustand und Google-Indexierung)
steht nach der noch ausstehenden Veröffentlichung an.

## Mobile Bewertungen und Header (1. Dezember 2026)

Unter 768 Pixeln Breite zeigt die Bewertungsliste genau eine Karte pro Seite.
Pfeile und anklickbare, beschriftete Seitenpunkte wechseln jeweils eine Bewertung.
Die Textgröße auf mobilen Karten wurde verbessert. Die Desktop-Anordnung bleibt.
Alle vier Header sind identisch und verwenden dieselben Navigationsziele.

Nach Veröffentlichung alle vier HTML-Dateien, `styles.css` und `script.js`
aktualisieren. Die CSS-/JS-Version `20261201-mobile` verhindert die erneute
Verwendung der alten Zwei-Karten-Ansicht aus dem Browsercache.

Geprüft bei 390 und 700 Pixeln Breite: Kartenbreite entspricht der Listenbreite,
vier Seitenpunkte für vier Bewertungen, Weiterblättern, direkte Auswahl der
letzten Karte und deaktivierte Pfeile an den Enden. Mobiles Menü auf der
Impressumsseite und Rücksprung zu den Bewertungen ebenfalls geprüft.
Die EmailJS-Konfiguration und Versandlogik blieben unverändert.

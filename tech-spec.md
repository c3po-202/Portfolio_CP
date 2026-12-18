# Tech-Spec: Neue Website charlotte-popp.de (Version 1)

Grundlage: [PRD.md](PRD.md). Gestaltung: [design.md](design.md).

## Technik
- Reines HTML, CSS und JavaScript. Kein Framework, kein Build-Schritt, kein npm.
- Die Seite muss per Doppelklick auf index.html im Browser funktionieren.
- Keine externen Ressourcen, die beim Laden Daten an Dritte senden: keine Google Fonts, keine CDN-Skripte, keine Tracker, kein Cookie-Banner. Schriften liegen im Ordner oder sind System-Schriften.
- Einzige Ausnahme: das Jotform-Formular (siehe unten), und das erst nach Klick.
- Veröffentlichung später über GitHub Pages (Branch main, Ordner / root). Die Domain charlotte-popp.de wird erst am Ende umgestellt, die alte Seite bleibt bis dahin online.

## Dateien
```
index.html            Hauptseite mit allen Bereichen
impressum.html        eigene Seite
datenschutz.html      eigene Seite
css/style.css         alle Styles, Farben als CSS-Variablen
js/script.js          GIF-Stopp, mobiles Menü, Formular laden
bilder/               GIFs, Standbilder, Foto, Illustration
fonts/                nur falls eigene Schriften verwendet werden
PRD.md, tech-spec.md, design.md, notizen.md, CLAUDE.md   Dokumentation
```

## Aufbau von index.html
Semantisches HTML, eine Seite mit Ankern, in dieser Reihenfolge:

| Bereich | Anker | Element |
|---|---|---|
| Kopf mit Navigation | (header) | header, nav |
| Start mit Claim "Miteinander besser sein." | #start | main > section, einzige h1 |
| Drei Säulen | #saeulen | section, je Säule ein article mit h3 |
| Über mich | #ueber-mich | section |
| Meine Arbeit | #meine-arbeit | section |
| Kontakt | #kontakt | section |
| Glossar | #glossar | section, aufklappbare Einträge |
| Footer mit Links | (footer) | footer |

Navigation: Säulen, Über mich, Meine Arbeit, Kontakt, Glossar. Auf dem Handy als aufklappbares Menü (Button mit Beschriftung, per Tastatur bedienbar). Impressum und Datenschutz nur im Footer.

Glossar: Jeder Begriff als details/summary (funktioniert ohne JavaScript, per Tastatur bedienbar). Gruppiert nach den drei Säulen.

## Kontaktformular (Jotform, EU)
- Konto bei Jotform mit EU-Datenspeicherung (Frankfurt), Einstellung gleich bei der Anmeldung. Konto und Passwort legt Charlotte selbst an.
- Formular wird per iframe eingebettet. Die iframe-Adresse ist nicht geheim, enthält aber keine Passwörter.
- Der iframe wird erst nach Klick auf "Formular laden" erzeugt. Davor steht ein Hinweis mit Link zur Datenschutzerklärung. So fließen vor der Zustimmung keine Daten an Jotform.
- Ohne JavaScript steht an der Stelle ein Link zum Formular in einem neuen Tab als Ausweichlösung.
- Felder: Name, E-Mail, Nachricht, Einwilligungs-Checkbox zum Datenschutz. Die Gestaltung im Jotform-Designer an die Seitenfarben angleichen.
- Charlottes E-Mail-Adresse und Telefonnummer stehen nicht im Seitencode, nur im Impressum (rechtlich vorgeschrieben).
- Vor dem Live-Gang: AV-Vertrag im Jotform-Konto abschließen, Jotform in der Datenschutzerklärung nennen, Formular testen (Eingang kommt an).

## Chat "Fragen an mein Portfolio" (n8n)
- Zusatz zum PRD, nachträglich beschlossen. n8n läuft in der n8n-Cloud, EU-Region (Angabe von Charlotte). Welches KI-Modell dahinter liegt, ist für die Datenschutzerklärung noch zu klären.
- Dateien: js/chat.js (eigener Lader und Einstellung), css/chat.css (Button, Hinweis, Farben), js/vendor/n8n-chat.umd.js und css/vendor/n8n-chat.css (n8n-Paket @n8n/chat Version 2.6.4, selbst gehostet, unverändert), js/vendor/n8n-chat-LICENSE.md (Lizenz, muss beiliegen).
- Es wird die UMD-Variante verwendet, damit die Seite auch per Doppelklick von der Festplatte funktioniert (ES-Module werden dort vom Browser blockiert).
- Ablauf: Button "Fragen an mein Portfolio" unten rechts, Klick öffnet einen Hinweis (KI, Datenübertragung, Link zur Datenschutzerklärung). Erst "Chat starten" lädt die Dateien und verbindet mit n8n. Davor fließen keine Daten.
- Die Chat-Adresse steht in js/chat.js in der Konstante CHAT_WEBHOOK_URL (leer = Chat nicht eingerichtet). Die Adresse ist kein Passwort, in n8n sollten aber Begrenzungen gegen Missbrauch aktiv sein (zulässige Herkunft/Origin, Rate Limit).
- Farben und Form im Chat folgen design.md (Blau #447690, Creme, eckig, Inter), gesetzt über CSS-Variablen in css/chat.css.
- Lizenz: n8n Sustainable Use License. Nutzung nur für eigene Geschäftszwecke bzw. nicht kommerzielle Zwecke, Weitergabe nur kostenlos und nicht kommerziell. Bei einer öffentlichen Freelancer-Seite ist das ein Grenzfall. Vor dem Live-Gang bei n8n nachfragen oder rechtlich prüfen.
- Datenschutzerklärung muss einen Abschnitt zum Chat enthalten (n8n Cloud, KI-Anbieter, Zweck, Löschfristen laut n8n-Einstellungen).

## GIFs
- Dateien: LameLoop, LameSotku, LameSpiraali, LamePallot (aus dem Bestand der alten Seite, von Charlotte bereitzustellen) plus je ein Standbild (PNG/JPG).
- Verhalten, umgesetzt in js/script.js:
  1. Das GIF läuft beim Laden.
  2. Nach 10 Sekunden wird es durch das Standbild ersetzt. Die Zeit steht als eine Konstante am Dateianfang.
  3. Mouseover, Tippen oder Tastatur (Fokus, Enter) startet es neu, es stoppt wieder nach 10 Sekunden.
  4. Bei `prefers-reduced-motion: reduce` startet es als Standbild und läuft nur auf ausdrücklichen Wunsch.
- Jedes GIF ist ein Button (mit sichtbarem Fokus) und hat einen Alternativtext. Reine Dekor-Bilder haben alt="".
- Ohne JavaScript bleibt das Standbild stehen, es gibt keinen Fehler.

## Barrierefreiheit (WCAG 2.1 AA)
- Fließtext schwarz auf #FFF8E6. Blau #447690 nur für Überschriften, Links und Flächen mit weißer Schrift. Kein Schwarz auf Blau bei kleinem Text.
- Eine h1, danach h2, h3 ohne Sprünge. lang="de" im html-Element.
- Sichtbarer Fokus bei allen bedienbaren Elementen.
- Link "Zum Inhalt springen" am Seitenanfang.
- Zielgrößen mind. 44 x 44 px bei Buttons und Links auf dem Handy.
- Schriftgrößen in rem, Seite bleibt bei 200 % Zoom nutzbar.

## Responsive
- Mobile first. Breakpoints ca. 600 px und 960 px.
- Kein seitliches Scrollen ab 320 px Breite.
- meta viewport gesetzt.

## Regeln für den Code
- Nur die Dateien oben, keine zusätzlichen Bibliotheken.
- Kommentare im Code auf Deutsch, kurz.
- Farben, Abstände und Schriften nur über CSS-Variablen aus design.md, keine festen Werte im Einzelfall.
- Texte stehen im HTML, nicht im JavaScript.
- Bilder haben Breite und Höhe im HTML (verhindert Springen) und sind für das Web verkleinert.
- Keine Passwörter, Schlüssel oder echten Kundendaten im Ordner.
- Anschrift steht nur in impressum.html und datenschutz.html.
- Referenzen nennen Personen nur mit Einverständnis.

## Version 2 (später)
- Englische Fassung. Vorbereitung jetzt: Texte pro Bereich klar abgegrenzt halten, lang-Attribut sauber setzen.

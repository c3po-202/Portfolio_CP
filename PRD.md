# PRD: Neue Website charlotte-popp.de (Version 1)

## Ziel
Eine erweiterte Online-Visitenkarte für Charlotte Popp, die ihre drei Kompetenzsäulen zeigt, einen Eindruck von Stil und Arbeitsweise vermittelt und potenzielle Arbeitgeber sowie Freelance-Kunden zur Kontaktaufnahme bringt.

Die drei Säulen:
1. Moderation & Mediation
2. Projekt- und Prozessmanagement
3. Organisationsentwicklung & Transformation/Change

## Zielgruppe
- Akteur:innen aus dem Kulturbereich
- Kleine und mittlere Unternehmen der Kreativwirtschaft
- Personalverantwortliche
- Mediant:innen und potenzielle Kunden (nutzen vor allem das Glossar, um einen Eindruck von der Arbeitsweise zu bekommen)

## Umfang Version 1
Eine Seite (index.html) auf Deutsch in dieser Reihenfolge:
1. Start mit Claim "Miteinander besser sein."
2. Drei Säulen
3. Über mich
4. Meine Arbeit (Referenzen)
5. Kontakt (Kontaktformular, keine sichtbare Adresse)
6. Glossar (Begriffe und Methoden, kurz, freundlich, verständlich)
7. Footer mit Impressum und Datenschutzerklärung

Gestaltung: Farbschema der alten Seite (Schwarz, Weiß, Hintergrund #FFF8E6, Blau #447690), GIFs als Gestaltungselement, responsive für Handy, Tablet und Desktop.

## Nicht-Ziele (Version 1)
- Kein Blog und kein CMS (Inhalte werden direkt in den Dateien geändert)
- Kein Online-Shop und keine Terminbuchung
- Keine englische Version (kommt in Version 2)
- Keine Tracking- oder Analyse-Tools, kein Cookie-Banner
- Kein Build-Schritt, kein npm

## Termin und Entscheidung
- Online spätestens am 31.12.2026
- Charlotte entscheidet allein, eine Freundin schaut eventuell drüber

## Akzeptanzkriterien

### Inhalt
- [ ] Alle sieben Bereiche sind vorhanden, in der festgelegten Reihenfolge und sinnvoll gefüllt
- [ ] Die drei Säulen sind auf einen Blick erkennbar, Säule 1 heißt "Moderation & Mediation"
- [ ] Das Glossar enthält Fachbegriffe und Methoden aus allen drei Säulen
- [ ] Referenzen enthalten keine Namen oder Angaben ohne Einverständnis der Betroffenen
- [ ] Charlottes Postadresse und Telefonnummer stehen nur im Impressum, sonst nirgends sichtbar

### Gestaltung
- [ ] Layout wirkt klar, ansprechend und individuell (Abnahme durch Charlotte)
- [ ] GIFs sind als Gestaltungselement enthalten
- [ ] Seite ist auf Handy (ca. 375 px), Tablet und Desktop ohne seitliches Scrollen nutzbar

### Kontaktformular
- [ ] Formular hat Felder für Name, E-Mail und Nachricht, alle beschriftet
- [ ] Absenden funktioniert, die Nachricht kommt bei Charlotte an
- [ ] Nutzer:innen sehen nach dem Absenden eine Bestätigung, bei Fehlern eine verständliche Meldung
- [ ] Ein Hinweis zum Datenschutz mit Link steht am Formular

### Rechtliches
- [ ] Impressum ist angepasst und korrekt (Straßenname, Tippfehler behoben)
- [ ] Datenschutzerklärung ist angepasst, nennt Hosting und den Formular-Dienst und verweist auf das TDDDG statt TTDSG
- [ ] Impressum und Datenschutz sind von jeder Stelle der Seite erreichbar

### Barrierefreiheit (Ziel: WCAG 2.1 AA)
- [ ] Fließtext ist schwarz auf #FFF8E6, Blau #447690 nur für Überschriften, Links und Flächen mit weißem Text (Kontrast mind. 4,5:1)
- [ ] Alle Bilder und GIFs haben Alternativtexte
- [ ] GIFs stoppen nach 10 Sekunden als Standbild und starten per Mouseover, Tippen oder Tastatur (Fokus und Enter) wieder
- [ ] Bei Systemeinstellung "weniger Bewegung" starten GIFs als Standbild
- [ ] Die ganze Seite ist per Tastatur bedienbar, der Fokus ist sichtbar
- [ ] Überschriften sind logisch gegliedert (eine h1, dann h2, h3)

### Chat "Fragen an mein Portfolio" (Zusatz)
- [ ] Button unten rechts ist auf jeder Seitenbreite sichtbar und per Tastatur bedienbar
- [ ] Vor dem Klick auf "Chat starten" werden keine Daten an n8n oder Dritte gesendet (Prüfung im Browser unter Network)
- [ ] Der Hinweis nennt, dass eine KI antwortet, und verlinkt auf die Datenschutzerklärung
- [ ] Chat ist in den Seitenfarben gestaltet und Text hat mind. 4,5 : 1 Kontrast
- [ ] Der Chat antwortet auf Testfragen sinnvoll und erfindet nichts über Charlotte Popp
- [ ] Datenschutzerklärung enthält einen Abschnitt zum Chat
- [ ] Lizenz der n8n-Chat-Dateien ist geklärt

### Technik und Qualität
- [ ] Reines HTML, CSS und JavaScript, eine index.html, kein Build-Schritt
- [ ] Alle Links und Anker-Sprünge funktionieren
- [ ] Alle Funktionen sind getestet (Testplan abgearbeitet) und einsatzbereit
- [ ] Im Ordner liegen keine Passwörter, Schlüssel oder echten Kundendaten

## Offen
- Genauer Text für Säulen, Über mich, Referenzen und Glossar (Inhalte liefert Charlotte, Claude hilft beim Formulieren)
- Wahl des Formular-Dienstes (Tech-Spec)
- Schriften (Design)
- Fotos und GIF-Dateien: Dateien der alten Seite müssen von Charlotte bereitgestellt werden

## Version 2 (später)
- Englische Version der Seite

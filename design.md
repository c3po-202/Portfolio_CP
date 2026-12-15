# Design: Neue Website charlotte-popp.de (Version 1)

Grundlage ist das Erscheinungsbild der alten Seite (WordPress-Theme Poe, Stand Juni 2024), behutsam angepasst für Handy und Barrierefreiheit. Alle Werte kommen als CSS-Variablen in css/style.css.

## Farben

| Variable | Hex | Verwendung | Regel |
|---|---|---|---|
| --farbe-text | #000000 | Fließtext, Überschriften auf Creme/Weiß, Standard-Button-Text | immer erlaubt |
| --farbe-hintergrund | #FFF8E6 | Seitenhintergrund (Creme), Rahmen zwischen Sektionen | Text darauf: Schwarz, Grau oder Blau |
| --farbe-flaeche | #FFFFFF | Karten, Spalten, Text auf Blau und auf dunkler Folie | |
| --farbe-akzent | #447690 | Sektionsüberschriften, Links, Buttons, Kontaktband | Text darauf nur Weiß. Kein Schwarz auf Blau bei kleinem Text. Auf Creme und Weiß als Text ok (4,7 bis 5,0 : 1) |
| --farbe-grau | #66635A | Nebentexte, Bildunterschriften, Footer-Zeile | auf Creme und Weiß ok (5,7 bis 6,0 : 1) |
| --farbe-linie | #E5DECB | Trennlinien, Bildrahmen | nur Dekor. **Nicht** für Ränder von Eingabefeldern oder Buttons |
| --farbe-rand-bedienelement | #66635A | Rahmen von Eingabefeldern, Fokus-Hilfslinien | mind. 3 : 1 |

Keine weiteren Farben. Kein helleres Blau, kein helleres Grau für Text.

## Schriften

| Einsatz | Schrift | Details |
|---|---|---|
| Fließtext | **Inter** (variabel), selbst gehostet in fonts/inter-var.woff2 | Lizenz SIL OFL 1.1. Fallback: system-ui, sans-serif. font-display: swap |
| Überschriften h1 bis h6 | System-Serif: ui-serif, Georgia, serif | Gewicht 600, Laufweite -0.01em, Zeilenhöhe 1.3 |
| Unterzeile im Start-Bereich, Navigation, Buttons | System-Sans: ui-sans-serif, -apple-system, "Segoe UI", Roboto, sans-serif | |

Die Inter-Datei liefert Charlotte aus dem alten Theme (assets/fonts/inter-var.woff2) oder sie wird von der offiziellen Inter-Seite geladen und im Ordner fonts/ abgelegt.

### Größen (fließend, klein bis groß)
| Variable | Min | Max |
|---|---|---|
| --text-klein | 16px | 18px |
| --text | 17px | 21px |
| --text-gross | 21px | 24px |
| --h1 | 34px | 64px |
| --h2 | 32px | 56px |
| --h3 | 28px | 48px |
| --h4 | 24px | 40px |
| --h5 | 22px | 32px |
| --h6 | 20px | 24px |

Umsetzung mit clamp(). Fließtext Zeilenhöhe 1.5. Schriftgrößen in rem.

## Abstände und Raster
- Inhaltsbreite für Fließtext: 640px, breiter Bereich bis 1200px (alt: 1920px, für Lesbarkeit begrenzt)
- Abstandsskala: 8, 12, 16, 24, 32px, danach fließend bis 96px
- Block-Abstand: min(32px, 6.4vw). Seiten-Padding: clamp(24px, 3.3vw, 48px)
- Ecken: eckig, Radius 0
- Rahmen zwischen Sektionen: 30px in Hintergrundfarbe (Look "weiße Karten auf Creme")
- Bildrahmen: 1px in --farbe-linie

## Bausteine

**Kopf (header):** Seitenname links (Charlotte Popp), Navigation rechts. Auf dem Handy ein Button "Menü", der die Navigation aufklappt.

**Start (hero):** Die Header-Illustration (PNG, 1920 x 800 px, weiße Strichzeichnung auf Blau, der Blauton ist im Bild enthalten) als Hintergrund, Rückfallfarbe --farbe-akzent (#447690), mindestens 500px hoch. Kein CSS-Filter nötig. Die Zeichnung liegt im mittleren Bildbereich, Text sitzt oberhalb oder unterhalb davon, nicht darüber (Platzierung beim Bau mit Charlotte klären). h1 "Miteinander besser sein." in Weiß, darunter die Unterzeile in der System-Sans, ebenfalls Weiß. Weiß auf Blau hat ca. 5,0 : 1, keine Folie nötig. Platz für einen kurzen Satz zu den drei Säulen.

**Säulen-Karte (article):** Weiße Fläche, quadratisches GIF oben als Button, h3 in Blau oder Schwarz, Kurztext, "Mehr" als Aufklapper (details/summary). Auf dem Desktop drei Spalten, auf dem Tablet zwei, auf dem Handy eine.

**Über mich:** Bild links, Text rechts. Auf dem Handy untereinander.

**Meine Arbeit:** Referenzkarten mit kleinem Bild (150px), Zitat, Name nur mit Einverständnis.

**Kontaktband:** Fläche in --farbe-akzent, Text und Überschrift in Weiß, mittig der Button "Formular laden" (weißer Hintergrund, schwarzer Text, 1px-Rand), danach der eingebettete Jotform-Rahmen auf weißer Fläche.

**Glossar:** Einträge als details/summary. summary in Blau, unterstrichen, mit Pfeil-Zeichen. Geöffnet: Text in Schwarz auf Weiß. Gruppiert nach den drei Säulen.

**Buttons:** Standard: schwarzer Hintergrund, weißer Text, Gewicht 500, eckig, Innenabstand 1em / 1.33em. Variante auf Blau: weiß mit schwarzem Text. Mindestgröße 44 x 44px.

**Links im Fließtext:** unterstrichen, in Blau. Hover: ohne Unterstreichung. In Navigation und Titeln umgekehrt (ohne Unterstreichung, Hover unterstrichen).

**Fokus:** Sichtbarer Rahmen, 3px, Farbe Schwarz mit 2px weißem Abstand (auf Blau und Creme erkennbar). Nie ausblenden.

**Footer:** Impressum, Datenschutz, © 2026 Charlotte Popp. Grau (#66635A) auf Creme. Zusätzliche Zeile: "Auf Basis von Gestaltungselementen von Santiago Da Silva und Sonja Leistikow sowie dem Theme Poe von Anders Norén." Wenn Illustration oder Layout der Gestalter:innen weiterverwendet werden, vorher kurz mit ihnen abstimmen.

## GIF-Gestaltung
- Vier GIFs: LameLoop (Moderation), LameSotku (Mediation), LameSpiraali (dritte Säule), LamePallot (Kontakt/Glossar). Die zugehörigen Motive bestimmt Charlotte.
- Für die neue Säule "Projekt- und Prozessmanagement" und "Organisationsentwicklung" gibt es noch keine Zuordnung. Offene Frage für den Bau: vorhandene GIFs neu zuordnen oder neue Motive.
- Jedes GIF quadratisch, max. 600px Kantenlänge, für das Web verkleinert.

## Tonalität der Texte
Persönlich, freundlich, klar. Anrede: Sie. Keine Fachwörter ohne Erklärung. Kurze Absätze.

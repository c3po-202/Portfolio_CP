/* ==========================================================
   Skript charlotte-popp.de
   Aufgaben: mobiles Menü, GIF-Stopp, Karussell der Stimmen.
   Noch offen: Kontaktformular (Jotform) erst nach Klick laden.
   Ohne dieses Skript bleibt die Seite lesbar und nutzbar.
   ========================================================== */
(function () {
  'use strict';

  // ---------- Einstellung: wie lange laufen die GIFs? ----------
  var GIF_LAUFZEIT_MS = 10000; // 10 Sekunden, hier ändern (in Millisekunden)

  // ---------- Mobiles Menü ----------
  var menueKnopf = document.querySelector('.menue-knopf');
  var navigation = document.getElementById('hauptnavigation');

  if (menueKnopf && navigation) {
    menueKnopf.hidden = false; // Button erst mit Skript einblenden

    var menueSchliessen = function (fokusZurueck) {
      navigation.classList.remove('offen');
      menueKnopf.setAttribute('aria-expanded', 'false');
      if (fokusZurueck) { menueKnopf.focus(); }
    };

    menueKnopf.addEventListener('click', function () {
      var offen = navigation.classList.toggle('offen');
      menueKnopf.setAttribute('aria-expanded', offen ? 'true' : 'false');
    });

    // Klick auf einen Menüpunkt schließt das Menü
    navigation.addEventListener('click', function (e) {
      if (e.target.closest('a')) { menueSchliessen(false); }
    });

    // Escape schließt das Menü und setzt den Fokus zurück auf den Button
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navigation.classList.contains('offen')) { menueSchliessen(true); }
    });

    // Auf großen Bildschirmen den Zustand zurücksetzen
    window.matchMedia('(min-width: 760px)').addEventListener('change', function (e) {
      if (e.matches) { menueSchliessen(false); }
    });
  }

  // ---------- GIFs: nach 10 Sekunden als Standbild anhalten ----------
  // Start per Mouseover (Maus), Tippen oder Tastatur (Enter/Leertaste). Klick hält an.
  // Bei der Systemeinstellung "weniger Bewegung" starten die GIFs als Standbild.
  var wenigerBewegung = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function gifSteuerbarMachen(feld) {
    var bild = feld.querySelector('img');
    if (!bild) { return; }

    // Das GIF wird in einen Button gepackt und bekommt ein Canvas für das Standbild
    var knopf = document.createElement('button');
    knopf.type = 'button';
    knopf.className = 'gif-knopf';
    var standbild = document.createElement('canvas');
    standbild.hidden = true;
    standbild.setAttribute('aria-hidden', 'true');
    feld.insertBefore(knopf, bild);
    knopf.appendChild(bild);
    knopf.appendChild(standbild);

    var timer = null;
    var laeuft = false;

    function beschriften() {
      knopf.setAttribute('aria-label', laeuft ? 'Animation anhalten' : 'Animation abspielen');
    }

    function nachDemLaden(aktion) {
      if (bild.complete && bild.naturalWidth) { aktion(); }
      else { bild.addEventListener('load', aktion, { once: true }); }
    }

    function anhalten() {
      clearTimeout(timer);
      laeuft = false;
      beschriften();
      nachDemLaden(function () {
        // Aktuelles Bild des GIFs als Standbild zeichnen
        standbild.width = bild.naturalWidth;
        standbild.height = bild.naturalHeight;
        standbild.getContext('2d').drawImage(bild, 0, 0);
        bild.hidden = true;
        standbild.hidden = false;
      });
    }

    function abspielen() {
      clearTimeout(timer);
      // Frische Kopie des Bildes startet das GIF wieder von vorn (kommt aus dem Zwischenspeicher)
      var neu = bild.cloneNode();
      neu.hidden = false;
      knopf.replaceChild(neu, bild);
      bild = neu;
      standbild.hidden = true;
      laeuft = true;
      beschriften();
      timer = setTimeout(anhalten, GIF_LAUFZEIT_MS);
    }

    knopf.addEventListener('click', function () {
      if (laeuft) { anhalten(); } else { abspielen(); }
    });

    // Mouseover startet das GIF, nur bei Maus (auf Touch-Geräten gilt Tippen)
    knopf.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse' && !laeuft) { abspielen(); }
    });

    // Startzustand
    if (wenigerBewegung) {
      anhalten();
    } else {
      laeuft = true;
      beschriften();
      timer = setTimeout(anhalten, GIF_LAUFZEIT_MS);
    }
  }

  document.querySelectorAll('[data-gif]').forEach(gifSteuerbarMachen);

  // ---------- Karussell "Stimmen zu meiner Arbeit" ----------
  var karussell = document.querySelector('.karussell');
  if (karussell) {
    var spur = karussell.querySelector('.karussell-spur');
    var karten = spur.querySelectorAll('.referenz');
    var steuerung = karussell.querySelector('.karussell-steuerung');
    var zurueck = steuerung.querySelector('[data-richtung="-1"]');
    var weiter = steuerung.querySelector('[data-richtung="1"]');
    var stand = steuerung.querySelector('.karussell-stand');

    steuerung.hidden = false; // Schaltflächen erst mit Skript einblenden

    // Breite einer Karte plus Abstand
    function schrittBreite() {
      var abstand = parseFloat(getComputedStyle(spur).columnGap) || 0;
      return karten[0].getBoundingClientRect().width + abstand;
    }

    function aktualisieren() {
      var schritt = schrittBreite();
      var sichtbar = Math.max(1, Math.round((spur.clientWidth + 1) / schritt));
      var erste = Math.round(spur.scrollLeft / schritt) + 1;
      var letzte = Math.min(erste + sichtbar - 1, karten.length);

      var ende = spur.scrollLeft + spur.clientWidth >= spur.scrollWidth - 2;
      if (ende) { letzte = karten.length; erste = Math.max(1, letzte - sichtbar + 1); }

      stand.textContent = (erste === letzte ? erste : erste + '–' + letzte) + ' von ' + karten.length;
      zurueck.disabled = spur.scrollLeft <= 2;
      weiter.disabled = ende;
    }

    function blaettern(richtung) {
      spur.scrollBy({ left: richtung * schrittBreite(), behavior: 'smooth' });
    }

    zurueck.addEventListener('click', function () { blaettern(-1); });
    weiter.addEventListener('click', function () { blaettern(1); });

    var geplant = false;
    spur.addEventListener('scroll', function () {
      if (geplant) { return; }
      geplant = true;
      window.requestAnimationFrame(function () { geplant = false; aktualisieren(); });
    });
    window.addEventListener('resize', aktualisieren);
    aktualisieren();
  }
})();

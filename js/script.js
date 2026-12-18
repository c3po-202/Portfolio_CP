/* ==========================================================
   Skript charlotte-popp.de
   Aufgaben: Karussell der Stimmen (jetzt),
   später in Bauschritt 6: mobiles Menü, GIF-Stopp, Formular laden.
   Ohne dieses Skript bleibt die Seite lesbar und nutzbar.
   ========================================================== */
(function () {
  'use strict';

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

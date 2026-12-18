/* ==========================================================
   Chat "Fragen an mein Portfolio" (n8n)
   Der Chat wird erst nach einem Klick auf "Chat starten" geladen.
   Davor werden keine Daten an n8n oder andere Server gesendet.
   Die Chat-Dateien liegen selbst gehostet in js/vendor und css/vendor.
   ========================================================== */
(function () {
  'use strict';

  // === EINSTELLUNG: Chat-Adresse aus n8n hier eintragen ===
  // In n8n: Chat Trigger öffnen, dort steht die "Chat URL" (Production).
  // Beispiel: 'https://DEIN-NAME.app.n8n.cloud/webhook/.../chat'
  // Solange der Wert leer ist, zeigt die Seite "Der Chat ist noch nicht eingerichtet".
  var CHAT_WEBHOOK_URL = '';

  var CSS_DATEI = 'css/vendor/n8n-chat.css';
  var JS_DATEI = 'js/vendor/n8n-chat.umd.js';

  var bereich = document.getElementById('chat-start');
  if (!bereich) { return; }
  bereich.hidden = false; // Ohne JavaScript bleibt der Bereich verborgen

  var knopf = bereich.querySelector('.chat-knopf');
  var hinweis = document.getElementById('chat-hinweis');
  var startKnopf = document.getElementById('chat-laden');
  var zuKnopf = document.getElementById('chat-schliessen');
  var meldung = document.getElementById('chat-meldung');

  var laeuft = false;

  function zeigeMeldung(text) {
    meldung.textContent = text;
    meldung.hidden = false;
  }

  function hinweisOeffnen() {
    hinweis.hidden = false;
    knopf.setAttribute('aria-expanded', 'true');
    hinweis.focus();
  }

  function hinweisSchliessen() {
    hinweis.hidden = true;
    knopf.setAttribute('aria-expanded', 'false');
    knopf.focus();
  }

  knopf.addEventListener('click', function () {
    if (hinweis.hidden) { hinweisOeffnen(); } else { hinweisSchliessen(); }
  });

  zuKnopf.addEventListener('click', hinweisSchliessen);

  // Escape schließt den Hinweis
  hinweis.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { hinweisSchliessen(); }
  });

  function ladeCss(href) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }

  function ladeSkript(src, ok, fehler) {
    var s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = fehler;
    document.head.appendChild(s);
  }

  // Wenn der Chat-Button von n8n erscheint: beschriften und den Chat öffnen
  function chatButtonVorbereiten() {
    var geoeffnet = false;
    function pruefen() {
      var toggle = document.querySelector('.chat-window-toggle');
      if (!toggle) { return false; }
      if (!toggle.getAttribute('aria-label')) {
        toggle.setAttribute('aria-label', 'Chat öffnen oder schließen');
      }
      if (!geoeffnet) {
        geoeffnet = true;
        toggle.click();
      }
      return true;
    }
    if (pruefen()) { return; }
    var beobachter = new MutationObserver(function () {
      if (pruefen()) { beobachter.disconnect(); }
    });
    beobachter.observe(document.body, { childList: true, subtree: true });
  }

  function chatStarten() {
    if (laeuft) { return; }
    if (!CHAT_WEBHOOK_URL) {
      zeigeMeldung('Der Chat ist noch nicht eingerichtet.');
      return;
    }
    laeuft = true;
    startKnopf.disabled = true;
    startKnopf.textContent = 'Wird geladen …';

    ladeCss(CSS_DATEI);
    ladeSkript(JS_DATEI, function () {
      if (!window.N8nChat || !window.N8nChat.createChat) {
        laeuft = false;
        startKnopf.disabled = false;
        startKnopf.textContent = 'Chat starten';
        zeigeMeldung('Der Chat konnte nicht gestartet werden.');
        return;
      }
      window.N8nChat.createChat({
        webhookUrl: CHAT_WEBHOOK_URL,
        mode: 'window',
        loadPreviousSession: false,
        showWelcomeScreen: false,
        defaultLanguage: 'en',
        initialMessages: ['Hallo! Fragen Sie mich etwas über meine Projekte.'],
        i18n: {
          en: {
            title: 'Fragen an mein Portfolio',
            subtitle: 'Antworten aus meinem Steckbrief, KI-gestützt.',
            footer: '',
            getStarted: 'Neues Gespräch',
            inputPlaceholder: 'Ihre Frage ...'
          }
        }
      });
      // Eigener Button und Hinweis sind nicht mehr nötig, der Chat hat jetzt einen eigenen Button
      bereich.hidden = true;
      chatButtonVorbereiten();
    }, function () {
      laeuft = false;
      startKnopf.disabled = false;
      startKnopf.textContent = 'Chat starten';
      zeigeMeldung('Der Chat konnte nicht geladen werden. Bitte versuchen Sie es später erneut.');
    });
  }

  startKnopf.addEventListener('click', chatStarten);
})();

/* Google Analytics chargé uniquement après accord du visiteur (exigence CNIL).
   Le choix est gardé 6 mois dans le navigateur, puis redemandé. */
(function () {
  var GA_ID = 'G-J648EW0CPN';
  var KEY = 'feman-consent';
  var DUREE = 1000 * 60 * 60 * 24 * 182; // 6 mois
  var banner = null;

  function lireChoix() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && (Date.now() - v.t) < DUREE) return v.c;
    } catch (e) {}
    return null;
  }
  function garderChoix(c) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {}
  }

  function chargerGA() {
    if (window.__femanGA) return;
    window.__femanGA = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function effacerCookiesGA() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var nom = c.split('=')[0].trim();
      if (nom === '_ga' || nom.indexOf('_ga_') === 0 || nom === '_gid') {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = nom + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  function fermer() {
    if (!banner) return;
    banner.classList.remove('cookie-banner--visible');
    var b = banner; banner = null;
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 400);
  }

  function choisir(c) {
    garderChoix(c);
    if (c === 'oui') chargerGA();
    else { effacerCookiesGA(); if (window.__femanGA) location.reload(); }
    fermer();
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }

  function afficher() {
    if (banner) return;
    banner = el('div', 'cookie-banner');
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Choix des cookies');
    var txt = el('p', 'cookie-banner__text', 'Nous utilisons des cookies de mesure d’audience (Google Analytics) pour savoir combien de personnes visitent le site. Vous pouvez les accepter ou les refuser. ');
    var lien = el('a', null, 'En savoir plus');
    lien.href = '/mentions-legales.html#cookies';
    txt.appendChild(lien);
    var actions = el('div', 'cookie-banner__actions');
    var non = el('button', 'cookie-btn cookie-btn--refuser', 'Refuser');
    var oui = el('button', 'cookie-btn cookie-btn--accepter', 'Accepter');
    non.type = oui.type = 'button';
    non.addEventListener('click', function () { choisir('non'); });
    oui.addEventListener('click', function () { choisir('oui'); });
    actions.appendChild(non); actions.appendChild(oui);
    banner.appendChild(txt); banner.appendChild(actions);
    document.body.appendChild(banner);
    setTimeout(function () { if (banner) banner.classList.add('cookie-banner--visible'); }, 30);
  }

  function init() {
    var c = lireChoix();
    if (c === 'oui') chargerGA();
    else if (c === null) setTimeout(afficher, 5500); // après le splash
    document.querySelectorAll('.js-cookie-settings').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); afficher(); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

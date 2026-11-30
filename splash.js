/* Actualisation de la page : on repart toujours du haut (accueil).
   Les liens directs vers une section (ex. /#programme) restent valables. */
(function () {
  try {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'reload') {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      window.scrollTo(0, 0);
      window.addEventListener('load', function () { window.scrollTo(0, 0); });
    }
  } catch (e) {}
})();

(function() {
  var splash = document.getElementById('splash');
  var path = document.getElementById('wave-path');
  if (!splash || !path) return;
  var start = null;
  var duration = 4000;
  var closed = false;

  function closeSplash() {
    if (closed) return;
    closed = true;
    document.body.style.overflow = '';
    splash.style.opacity = '0';
    setTimeout(function() { splash.style.display = 'none'; }, 1000);
  }

  document.body.style.overflow = 'hidden';
  // Sécurité : le site s'ouvre quoi qu'il arrive
  setTimeout(closeSplash, 7000);

  function animateWave(timestamp) {
    try {
      if (!start) start = timestamp;
      var elapsed = timestamp - start;
      var progress = Math.min(elapsed / duration, 1);
      var fill = 200 - (progress * 200);
      var waveAmp = 7 * Math.sin(progress * Math.PI * 3) * (1 - progress * 0.8);
      path.setAttribute('d',
        'M0,' + (fill + waveAmp) +
        ' C50,' + (fill + waveAmp) + ' 80,' + (fill - waveAmp) + ' 120,' + (fill + waveAmp) +
        ' C150,' + (fill + waveAmp) + ' 175,' + (fill - waveAmp * 0.5) + ' 200,' + fill +
        ' L200,200 L0,200 Z'
      );
      if (progress < 1) {
        requestAnimationFrame(animateWave);
      } else {
        path.setAttribute('d', 'M0,0 L200,0 L200,200 L0,200 Z');
        setTimeout(closeSplash, 800);
      }
    } catch (e) { closeSplash(); }
  }

  setTimeout(function() { requestAnimationFrame(animateWave); }, 300);
})();

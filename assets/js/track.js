/* 占位注释 */
(function () {
  try {
    var h = location.hostname || '';
    if (!h || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(h)) return;
    if (navigator.webdriver) return;
    if (/HeadlessChrome|PhantomJS|Electron\/|bot\b|crawler|spider/i.test(navigator.userAgent || '')) return;
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

    var base = (window.PLACEHOLDER && window.PLACEHOLDER.apiBase) || '/api';
    var url = String(base).replace(/\/+$/, '') + '/track';

    var vid = '';
    try { vid = localStorage.getItem('fe_vid') || ''; } catch (e) {}
    if (!vid) {
      vid = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      try { localStorage.setItem('fe_vid', vid); } catch (e) {}
    }

    var body = JSON.stringify({
      v: vid,
      p: location.pathname + (location.pathname.indexOf('article.html') >= 0 ? location.search : ''),
      r: document.referrer || '',
      w: (window.screen && screen.width) || 0
    });

    /* 占位注释 */
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, body);
    } else {
      var x = new XMLHttpRequest();
      x.open('POST', url, true);
      x.setRequestHeader('Content-Type', 'text/plain;charset=UTF-8');
      x.send(body);
    }
  } catch (e) {}
})();

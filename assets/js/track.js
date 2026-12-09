/* PROJECT ARCLIGHT · 访问统计（无依赖、失败静默）
   只在正式域名生效：本地调试、自动化测试、开了 DNT 的浏览器都不上报。 */
(function () {
  try {
    var h = location.hostname || '';
    if (!h || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(h)) return;
    if (navigator.webdriver) return;
    if (/HeadlessChrome|PhantomJS|Electron\/|bot\b|crawler|spider/i.test(navigator.userAgent || '')) return;
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

    var base = (window.ARCLIGHT && window.ARCLIGHT.apiBase) || '/api';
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

    /* text/plain 是简单请求，跨域不需要预检；sendBeacon 不阻塞页面 */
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

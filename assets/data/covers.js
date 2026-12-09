/* 自动生成：封面图本地映射（原本走运行时生图接口，现为本地生成）
   生成脚本：_automation/generate-local-covers.py，勿手改 */
window.FE_COVERS = {
  "abstract dark technology key visual, near black background, luminous flowing teal and cyan light ribbons sweeping diagonally, turquoise glow trails with bokeh particles, deep blue hints, minimal geometric, subtle film grain, high end conference stage aesthetic, cinematic, no text|landscape_16_9": "assets/img/covers/c00.webp",
  "dark industrial technology visual, near black background, glowing teal data streams over abstract production line, cyan light lines, minimal geometric, film grain, no text|landscape_16_9": "assets/img/covers/c01.webp",
  "dark retail technology visual, near black, glowing turquoise store grid and flow lines, cyan rim light, minimal, film grain, no text|landscape_16_9": "assets/img/covers/c02.webp",
  "dark editorial technology visual, near black, luminous cyan waveform converting into task cards, turquoise glow, minimal, grain, no text|landscape_16_9": "assets/img/covers/c03.webp",
  "dark financial technology visual, near black, glowing cyan candlestick chart rising into light, turquoise glow, minimal editorial, film grain, no text|landscape_16_9": "assets/img/covers/c04.webp",
  "dark tech visual, near black, glowing turquoise carbon lattice with cyan light lines, minimal geometric, film grain, no text|landscape_16_9": "assets/img/covers/c05.webp",
  "dark hardware visual, near black, glowing teal server rack with cyan edge light, minimal, film grain, no text|landscape_16_9": "assets/img/covers/c06.webp",
  "dark product visual, near black, glowing turquoise torus object with soft cyan rim light, minimal, film grain, no text|landscape_16_9": "assets/img/covers/c07.webp",
  "minimal dark abstract course cover, near black background, luminous flowing teal and cyan light ribbon sweeping diagonally, turquoise particles, geometric, editorial, subtle grain, no text|landscape_16_9": "assets/img/covers/c08.webp",
  "dark industrial technology visual, near black background, glowing teal data streams over abstract production line, cyan light lines, minimal geometric, film grain, no text|portrait_4_3": "assets/img/covers/c09.webp",
  "dark retail technology visual, near black, glowing turquoise store grid and flow lines, cyan rim light, minimal, film grain, no text|portrait_4_3": "assets/img/covers/c10.webp",
  "dark editorial technology visual, near black, luminous cyan waveform converting into task cards, turquoise glow, minimal, grain, no text|portrait_4_3": "assets/img/covers/c11.webp",
  "dark tech visual, near black, glowing turquoise order grid and logistics paths, cyan glow, minimal, grain, no text|portrait_4_3": "assets/img/covers/c12.webp",
  "dark medical technology visual, near black, soft teal waveform and data panels, cyan glow, clean minimal, film grain, no text|portrait_4_3": "assets/img/covers/c13.webp",
  "dark education technology visual, near black, glowing turquoise pages and light streaks, cyan particles, minimal editorial, grain, no text|portrait_4_3": "assets/img/covers/c14.webp",
  "dark tech visual, near black, cyan glow, minimal, grain, no text|landscape_4_3": "assets/img/covers/c15.webp",
  "dark financial technology visual, near black, glowing cyan candlestick chart rising into light, turquoise glow, minimal editorial, film grain, no text|landscape_4_3": "assets/img/covers/c16.webp",
};

/* 取本地封面；无映射时返回即时 SVG 渐变，永不访问网络 */
window.feCover = function (url) {
  if (!url) return '';
  var m = /text_to_image\?[^#]*prompt=([^&]*)/.exec(url);
  var size = (/image_size=([a-z0-9_]+)/.exec(url) || [])[1] || 'landscape_16_9';
  if (window.FE_COVERS) {
    if (window.FE_COVERS[url]) return window.FE_COVERS[url];
    if (m) {
      var key = decodeURIComponent(m[1]).replace(/\+/g, ' ') + '|' + size;
      if (window.FE_COVERS[key]) return window.FE_COVERS[key];
    }
  }
  var h = 0, s = m ? decodeURIComponent(m[1]) : String(url);
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="hsl(' + h + ',55%,11%)"/>' +
    '<stop offset=".6" stop-color="#04191b"/>' +
    '<stop offset="1" stop-color="#30dcd5" stop-opacity=".3"/></linearGradient></defs>' +
    '<rect width="1600" height="900" fill="url(#g)"/></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
};
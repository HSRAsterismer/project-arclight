/* 书封绘制：3D 书的贴图与首屏占位书封共用同一套代码，保证交接时视觉一致
   外部依赖：无（只用 canvas 2D） */
(function () {
  'use strict';

  var CW = 640, CH = 960;

  /* p: { no, cn, en, line, glow }；pattern: HTMLImageElement | null */
  function draw(p, pattern) {
    var c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    var g = c.getContext('2d');

    g.fillStyle = '#04191b';
    g.fillRect(0, 0, CW, CH);

    if (pattern && pattern.width) {
      var s = Math.max(CW / pattern.width, CH / pattern.height);
      var w = pattern.width * s, h = pattern.height * s;
      g.globalAlpha = 0.5;
      g.drawImage(pattern, (CW - w) / 2, (CH - h) / 2, w, h);
      g.globalAlpha = 1;
    }

    var grd = g.createLinearGradient(0, 0, 0, CH);
    grd.addColorStop(0, 'rgba(0,4,7,.20)');
    grd.addColorStop(.48, 'rgba(0,4,7,.62)');
    grd.addColorStop(1, 'rgba(0,4,7,.96)');
    g.fillStyle = grd;
    g.fillRect(0, 0, CW, CH);

    /* 编号 + 短线 */
    g.fillStyle = p.glow;
    g.font = '600 34px Poppins, system-ui, sans-serif';
    g.fillText(p.no, 58, 96);
    g.strokeStyle = p.glow;
    g.globalAlpha = .6;
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(58, 124); g.lineTo(170, 124); g.stroke();
    g.globalAlpha = 1;

    /* 中文名 */
    g.fillStyle = '#ffffff';
    g.font = '900 88px "Noto Sans SC", "PingFang SC", sans-serif';
    g.fillText(p.cn, 54, 560);

    /* 英文名 */
    g.fillStyle = p.glow;
    g.font = '600 28px Poppins, sans-serif';
    g.fillText(p.en, 58, 618);

    /* 一句话 */
    g.fillStyle = 'rgba(227,244,244,.82)';
    g.font = '300 26px "Noto Sans SC", sans-serif';
    g.fillText(p.line, 58, 676);

    return c;
  }

  window.feBookFace = draw;
  window.feBookFaceSize = { w: CW, h: CH };
})();

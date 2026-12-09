/* =========================================================================
   边缘镜面高光 · 原生移植版
   移植自 React Bits <SpecularButton />（WebGL2 片元着色器在按钮边缘绘制
   跟随鼠标的镜面高光）。布局模式沿用模板（canvas 覆盖层 + label 包装），
   视觉配色换成ARC CORE品牌的青 / 松石色系，按钮本体样式仍由 .btn 决定。
   ========================================================================= */
(function () {
  "use strict";

  if (!window.WebGL2RenderingContext) return;

  var PAD = 24;
  var TAU = Math.PI * 2;
  var MAX_LIVE = 12;

  var VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

  var FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uRadius;
uniform float uPx;
uniform float uSpot;
uniform vec2 uEntry;
uniform vec3 uLineColor;
uniform vec3 uBaseColor;
uniform float uIntensity;
uniform vec2 uWindow;
uniform float uThickness;
uniform float uGlow;
out vec4 outColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float loopPosition(vec2 p, vec2 b, float r) {
  vec2 inner = b - r;
  float arc = 1.5707963 * r;
  float quarter = inner.x + inner.y + arc;
  vec2 a = abs(p);
  vec2 q = a - inner;
  float s = q.x > 0.0 && q.y > 0.0
    ? inner.y + atan(q.y, q.x) * r
    : (q.x > q.y ? min(a.y, inner.y) : inner.y + arc + inner.x - min(a.x, inner.x));
  if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;
  else if (p.y < 0.0) s = 4.0 * quarter - s;
  return s / max(4.0 * quarter, 0.0001);
}

float lobe(float position, float center) {
  float gap = abs(fract(position - center + 0.5) - 0.5);
  return 1.0 - smoothstep(uWindow.x, uWindow.x + uWindow.y, gap);
}

void main() {
  vec2 p = gl_FragCoord.xy - uCenter;
  float d = roundedBox(p, uHalf, uRadius);
  float position = loopPosition(p, uHalf, uRadius);
  float key = lobe(position, uSpot);
  float back = lobe(position, uSpot + 0.5);
  float streak = key + back * 0.45;
  float width = max(uThickness * uPx * mix(1.0, max(key, back), 0.6), 0.35);
  float band = smoothstep(-width - 0.6, -width + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float hair = smoothstep(-uPx - 0.6, -uPx + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float inside = 1.0 - smoothstep(-0.6, 0.6, d);
  vec2 pool = (p - uEntry) / (uHalf.y * vec2(1.6, 1.1));
  float glow = streak * 0.2 * exp(-abs(d + width * 0.5) / (5.0 * uPx)) + inside * 0.08 * exp(-dot(pool, pool));
  float light = clamp((band * streak + glow * uGlow) * uIntensity, 0.0, 1.0);
  vec4 base = vec4(uBaseColor, 1.0) * hair * 0.6;
  outColor = vec4(uLineColor, 1.0) * light + base * (1.0 - light);
}`;

  var UNIFORMS = [
    "uCenter", "uHalf", "uRadius", "uPx", "uSpot", "uEntry",
    "uLineColor", "uBaseColor", "uIntensity", "uWindow", "uThickness", "uGlow"
  ];

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function wrap(v) { return v - Math.floor(v); }

  function loopPosition(x, y, halfX, halfY, r) {
    var innerX = halfX - r;
    var innerY = halfY - r;
    var arc = (Math.PI / 2) * r;
    var quarter = innerX + innerY + arc;
    var ax = Math.abs(x);
    var ay = Math.abs(y);
    var qx = ax - innerX;
    var qy = ay - innerY;
    var s;
    if (qx > 0 && qy > 0) s = innerY + Math.atan2(qy, qx) * r;
    else if (qx > qy) s = Math.min(ay, innerY);
    else s = innerY + arc + innerX - Math.min(ax, innerX);
    if (x < 0) s = y >= 0 ? 2 * quarter - s : 2 * quarter + s;
    else if (y < 0) s = 4 * quarter - s;
    return wrap(s / Math.max(4 * quarter, 0.0001));
  }

  function rimPoint(position, halfX, halfY, r) {
    var innerX = halfX - r;
    var innerY = halfY - r;
    var arc = (Math.PI / 2) * r;
    var quarter = innerX + innerY + arc;
    var s = wrap(position) * 4 * quarter;
    var signX = 1;
    var signY = 1;
    if (s > 3 * quarter) { s = 4 * quarter - s; signY = -1; }
    else if (s > 2 * quarter) { s -= 2 * quarter; signX = -1; signY = -1; }
    else if (s > quarter) { s = 2 * quarter - s; signX = -1; }
    var x = innerX - (s - innerY - arc);
    var y = halfY;
    if (s <= innerY) { x = halfX; y = s; }
    else if (s <= innerY + arc) {
      var angle = (s - innerY) / Math.max(r, 0.0001);
      x = innerX + Math.cos(angle) * r;
      y = innerY + Math.sin(angle) * r;
    }
    return [x * signX, y * signY];
  }

  function compile(gl, type, source) {
    var shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }

  function link(gl) {
    var vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    var fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    var program = gl.createProgram();
    if (!vertex || !fragment || !program) return null;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, "aPosition");
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
    gl.deleteProgram(program);
    return null;
  }

  /* -------------------------------------------------- 颜色解析（2D 探针） */
  var probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  var colorCache = new Map();

  function toRgb(value) {
    if (colorCache.has(value)) return colorCache.get(value);
    var rgb = [1, 1, 1];
    if (probe) {
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = "#000000";
      probe.fillStyle = value;
      probe.fillRect(0, 0, 1, 1);
      var d = probe.getImageData(0, 0, 1, 1).data;
      rgb = [d[0] / 255, d[1] / 255, d[2] / 255];
    }
    colorCache.set(value, rgb);
    return rgb;
  }

  /* ------------------------------------------------------------ 共享指针 */
  var pointer = { x: -1e4, y: -1e4, known: false };

  window.addEventListener("pointermove", function (e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.known = true;
    wake();
  }, { passive: true });
  window.addEventListener("pointerup", function (e) {
    if (e.pointerType === "mouse") return;
    pointer.known = false;
    wake();
  }, { passive: true });
  window.addEventListener("pointercancel", function (e) {
    if (e.pointerType === "mouse") return;
    pointer.known = false;
    wake();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", function () {
    pointer.known = false;
    wake();
  });

  /* ------------------------------------------------------------ 记录集合 */
  var recs = [];
  var raf = 0;
  var last = 0;
  var liveCount = 0;

  function wake() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function cornerRadius(rec) {
    return Math.min(rec.radius, rec.view.w / 2, rec.view.h / 2);
  }

  function restSpot(rec) {
    var r = cornerRadius(rec);
    var inset = r * (1 - Math.SQRT1_2);
    return loopPosition(inset - rec.view.w / 2, rec.view.h / 2 - inset,
      rec.view.w / 2, rec.view.h / 2, r);
  }

  function aim(rec) {
    var s = rec.settings;
    if (!s.followMouse || !rec.visible || !pointer.known) return null;
    var rect = rec.el.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    var scale = rect.width / rec.view.w || 1;
    var halfX = rec.view.w / 2;
    var halfY = rec.view.h / 2;
    var x = (pointer.x - rect.left - rect.width / 2) / scale;
    var y = (rect.top + rect.height / 2 - pointer.y) / scale;
    var distance = Math.hypot(Math.max(Math.abs(x) - halfX, 0), Math.max(Math.abs(y) - halfY, 0));
    var t = clamp(1 - distance / s.proximity, 0, 1);
    var near = t * t * (3 - 2 * t);
    var nearest = loopPosition(x, y, halfX, halfY, cornerRadius(rec));
    if (distance > 0) return { spot: nearest, near: near };
    var depth = clamp(Math.min(halfX - Math.abs(x), halfY - Math.abs(y)) / (halfY * 0.8), 0, 1);
    var sway = restSpot(rec) - (x / halfX) * 0.06 - (y / halfY) * 0.02;
    var offset = sway - nearest - Math.round(sway - nearest);
    return { spot: wrap(nearest + offset * depth * depth * (3 - 2 * depth)), near: near };
  }

  function draw(rec) {
    var gl = rec.gl;
    var s = rec.settings;
    var width = rec.view.w;
    var height = rec.view.h;
    var canvas = rec.canvas;
    var scaleX = canvas.width / (width + PAD * 2);
    var scaleY = canvas.height / (height + PAD * 2);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(rec.program);
    var u = rec.uniforms;
    gl.uniform2f(u.uCenter, (PAD + width / 2) * scaleX, (PAD + height / 2) * scaleY);
    gl.uniform2f(u.uHalf, (width / 2) * scaleX, (height / 2) * scaleY);
    gl.uniform1f(u.uRadius, Math.min(s.radius, width / 2, height / 2) * scaleX);
    gl.uniform1f(u.uPx, rec.view.ratio);
    var r = Math.min(s.radius, width / 2, height / 2);
    var rim = rimPoint(rec.state.spot, width / 2, height / 2, r);
    var rimLen = Math.max(Math.hypot(rim[0], rim[1]), 0.0001);
    var pull = 1 - Math.min(0.35 * (height / 2), rimLen) / rimLen;
    gl.uniform1f(u.uSpot, rec.state.spot);
    gl.uniform2f(u.uEntry, rim[0] * pull * scaleX, rim[1] * pull * scaleY);
    gl.uniform3fv(u.uLineColor, toRgb(s.lineColor));
    gl.uniform3fv(u.uBaseColor, toRgb(s.baseColor));
    gl.uniform1f(u.uIntensity, s.intensity * (rec.state.level + rec.state.press * 0.8));
    gl.uniform2f(u.uWindow, s.shineSize / 360 + rec.state.press * 0.06, s.shineFade / 360 + 0.0001);
    gl.uniform1f(u.uThickness, s.thickness);
    gl.uniform1f(u.uGlow, s.glow);
    gl.bindVertexArray(rec.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }

  function tick(now) {
    raf = 0;
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    var settling = false;
    for (var i = 0; i < recs.length; i++) {
      var rec = recs[i];
      if (!rec.el.isConnected) {
        if (rec.gl) { rec.gl = null; rec.program = null; liveCount--; }
        continue;
      }
      if (!rec.gl || !rec.visible) continue;
      var s = rec.settings;
      var target = aim(rec);
      if (!rec.state.ready) {
        rec.state.spot = restSpot(rec);
        rec.state.level = s.idleIntensity;
        rec.state.ready = true;
      }
      var diff = (target ? target.spot : restSpot(rec)) - rec.state.spot;
      diff -= Math.round(diff);
      rec.state.spot = wrap(rec.state.spot + diff * (1 - Math.exp(-dt * 8)));
      var level = s.idleIntensity + (1 - s.idleIntensity) * (target ? target.near : 0);
      rec.state.level += (level - rec.state.level) * (1 - Math.exp(-dt * 7));
      rec.state.press *= Math.exp(-dt * 5);
      draw(rec);
      if (Math.abs(diff) > 0.0002 || Math.abs(level - rec.state.level) > 0.001 || rec.state.press > 0.002) {
        settling = true;
      }
    }
    if (settling) wake();
    else last = 0;
  }

  function measure(rec) {
    var el = rec.el;
    rec.view.w = Math.max(1, el.offsetWidth);
    rec.view.h = Math.max(1, el.offsetHeight);
    rec.view.ratio = Math.min(window.devicePixelRatio || 1, 3);
    if (!rec.gl || !rec.view.w || !rec.view.h) return;
    rec.canvas.width = Math.max(1, Math.round((rec.view.w + PAD * 2) * rec.view.ratio));
    rec.canvas.height = Math.max(1, Math.round((rec.view.h + PAD * 2) * rec.view.ratio));
    if (rec.state.ready) draw(rec);
    wake();
  }

  function activate(rec) {
    if (rec.gl || rec.dead) return;
    if (liveCount >= MAX_LIVE) {
      /* 超过并发上下文预算：退化为无高光的普通按钮 */
      return;
    }
    var gl = rec.canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false
    });
    if (!gl) { rec.dead = true; return; }
    var program = link(gl);
    if (!program) { rec.dead = true; return; }
    var uniforms = {};
    for (var i = 0; i < UNIFORMS.length; i++) uniforms[UNIFORMS[i]] = gl.getUniformLocation(program, UNIFORMS[i]);
    var buffer = gl.createBuffer();
    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    rec.gl = gl;
    rec.program = program;
    rec.uniforms = uniforms;
    rec.buffer = buffer;
    rec.vao = vao;
    liveCount++;
    rec.state.ready = false;
    measure(rec);
  }

  function observe(rec) {
    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () { measure(rec); });
      ro.observe(rec.el);
      rec.ro = ro;
    }
    if (typeof IntersectionObserver === "undefined") { rec.visible = true; activate(rec); return; }
    var io = new IntersectionObserver(function (entries) {
      var visible = false;
      for (var i = 0; i < entries.length; i++) if (entries[i].isIntersecting) visible = true;
      rec.visible = visible;
      if (visible) {
        activate(rec);
        last = 0;
        wake();
      }
    }, { rootMargin: "300px 0px" });
    io.observe(rec.el);
  }

  /* ---------------------------------------------------------- 增强一个按钮 */
  function enhance(el) {
    if (el.dataset.spec) return;
    el.dataset.spec = "1";

    var accent = el.classList.contains("btn--accent");
    var label = document.createElement("span");
    label.className = "spec__label";
    while (el.firstChild) label.appendChild(el.firstChild);

    var canvas = document.createElement("canvas");
    canvas.className = "spec__light";
    canvas.setAttribute("aria-hidden", "true");

    el.appendChild(canvas);
    el.appendChild(label);
    el.classList.add("has-spec");

    var radius = parseFloat(window.getComputedStyle(el).borderTopLeftRadius);
    if (!isFinite(radius) || radius <= 0) radius = 18;

    var rec = {
      el: el,
      canvas: canvas,
      radius: radius,
      view: { w: Math.max(1, el.offsetWidth), h: Math.max(1, el.offsetHeight), ratio: 1 },
      state: { spot: 0, level: 0, press: 0, ready: false },
      visible: false,
      settings: {
        radius: radius,
        lineColor: accent ? "#EAFEFC" : "#9FF6EF",
        baseColor: accent ? "#0A6E72" : "#12595D",
        intensity: 1,
        idleIntensity: accent ? 0.5 : 0.38,
        shineSize: 10,
        shineFade: 34,
        thickness: 1.2,
        glow: 1,
        proximity: 250,
        followMouse: true
      }
    };

    el.addEventListener("pointerdown", function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.known = true;
      rec.state.press = 1;
      wake();
    });

    recs.push(rec);
    observe(rec);
  }

  function scan(root) {
    var list = (root || document).querySelectorAll(".btn:not(.btn--accent):not([data-spec])");
    for (var i = 0; i < list.length; i++) enhance(list[i]);
  }

  /* 位置/尺寸由脚本按 border-box 精确对齐（兼容 1px 边框） */
  var style = document.createElement("style");
  style.textContent =
    ".btn.has-spec{isolation:isolate}" +
    ".spec__light{position:absolute;z-index:1;display:block;pointer-events:none}" +
    ".spec__label{position:relative;z-index:2;display:inline-flex;align-items:center;gap:inherit}";
  document.head.appendChild(style);

  function layout(rec) {
    rec.canvas.style.left = (-(PAD + rec.el.clientLeft)) + "px";
    rec.canvas.style.top = (-(PAD + rec.el.clientTop)) + "px";
    rec.canvas.style.width = (rec.view.w + PAD * 2) + "px";
    rec.canvas.style.height = (rec.view.h + PAD * 2) + "px";
  }

  /* 把 layout 挂进 measure 之后执行：包装 measure */
  var baseMeasure = measure;
  measure = function (rec) {
    baseMeasure(rec);
    layout(rec);
  };

  function boot() {
    scan(document);
    if (typeof MutationObserver !== "undefined") {
      var pending = false;
      var mo = new MutationObserver(function () {
        if (pending) return;
        pending = true;
        requestAnimationFrame(function () { pending = false; scan(document); });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener("resize", function () {
      for (var i = 0; i < recs.length; i++) measure(recs[i]);
    }, { passive: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

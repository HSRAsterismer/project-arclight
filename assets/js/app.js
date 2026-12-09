/* =========================================================================
   PROJECT ARCLIGHT — 交互层 v3
   · 主站 = PROJECT ARCLIGHT；ARC CORE子站 = 旗舰会员产品（关于ARC CORE / 课程系列 / 会员中心）。
   · 账号体系：门户账号 = ARC CORE账号，手机号注册；企业认证后获得子账号席位。
   · 数据装载：全站内容来自 assets/data/site.js
   · 真实上线时，把 DATA 的赋值换成后端返回即可：
       const DATA = await fetch('/api/content').then(r => r.json());
     下方所有渲染逻辑无需改动。
   ========================================================================= */
(function () {
  "use strict";

  var DATA = window.ARCLIGHT || { meta: {}, series: [], benefits: [], services: [] };

  /* ------------------------------------------------------------ 工具 */
  var U = {
    /* 封面走本地文件（assets/data/covers.js 提供映射）；
       无映射时退回本地 SVG 渐变，绝不访问外部生图接口 */
    img: function (prompt, size) {
      var url = "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=" +
        encodeURIComponent(prompt) + "&image_size=" + (size || "landscape_16_9");
      return window.feCover ? window.feCover(url) : url;
    },
    q: function (s, r) { return (r || document).querySelector(s); },
    qa: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
    esc: function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); },
    param: function (k) { return new URLSearchParams(location.search).get(k); },
    md: function (d) { return String(d || "").replace(/-/g, "·"); }
  };

  var ICONS = {
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5h3l1.5-2h7L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14 6l4 4"/></svg>',
    flow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v5a2 2 0 0 0 2 2H14"/><path d="M17.5 15v-3a2 2 0 0 0-2-2h-3"/></svg>',
    agent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5h6.5A2 2 0 0 1 12.5 6v13a1.6 1.6 0 0 0-1.6-1.4H4z"/><path d="M20 4.5h-6.5A2 2 0 0 0 11.5 6v13a1.6 1.6 0 0 1 1.6-1.4H20z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12.5 16V7M17 16v-8"/></svg>',
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 20 7v10l-8 4.2L4 17V7z"/><path d="M4 7l8 4.2L20 7M12 11.2V21"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 20 6v5.5c0 5-3.4 8.4-8 9.7-4.6-1.3-8-4.7-8-9.7V6z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.4"/><path d="M8 10.5V7.6a4 4 0 0 1 8 0v2.9"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5 9.5 17.5 19.5 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6.5 18.5 12 13 17.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M6.4 6.4l11.2 11.2M17.6 6.4 6.4 17.6"/></svg>',
    org: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M8.5 4v16M3.5 9.5h5M3.5 14.5h5"/></svg>'
  };

  /* ---------------------------------------------- 登录态（服务端会话）
     接口在 /api/ 下：register / login / logout / me / progress。
     预览环境没有 PHP 时自动降级为「只读」，不会误报已登录。 */
  var KEY = { user: "fe_user", acct: "fe_accounts", prog: "fe_progress" };
  var PHONE_RE = /^1[3-9]\d{9}$/;

  /* 未开通会员的试看秒数（180 = 3 分钟） */
  var PREVIEW_SECONDS = 180;

  /* 当前图形验证码的 id（提交注册时一起发给后端） */
  var A_CAPTCHA_ID = '';

  function readJSON(k, def) {
    try { return JSON.parse(localStorage.getItem(k) || def); } catch (e) { return JSON.parse(def); }
  }

  /* 接口地址：默认同源 /api；后端在别处时由 site.js 的 apiBase 指定 */
  var API_BASE = (window.ARCLIGHT && window.ARCLIGHT.apiBase) || "/api";
  var AState = { user: null, progress: {}, ready: null, online: null, demo: false };

  /* 内测演示模式：只在没有后端的预览站启用，数据仅存本机 */
  var DEMO_KEY = "fe_demo_users";
  function demoHost() {
    /* 配置了真实接口地址时，永远不进入演示模式 */
    if (window.ARCLIGHT && window.ARCLIGHT.apiBase) return false;
    if (/traesite\.cn$/.test(location.hostname)) return true;
    if (/[?&]demo=1/.test(location.search)) { try { localStorage.setItem("fe_demo_mode", "1"); } catch (e) {} return true; }
    try { return localStorage.getItem("fe_demo_mode") === "1"; } catch (e) { return false; }
  }
  function demoUsers() { return readJSON(DEMO_KEY, "[]") || []; }
  function demoMe() { return readJSON("fe_demo_me", "null"); }
  function demoSet(u) {
    if (u) localStorage.setItem("fe_demo_me", JSON.stringify(u));
    else localStorage.removeItem("fe_demo_me");
  }

  function apiCall(path, method, payload) {
    var opt = {
      method: method || "GET",
      credentials: "include",
      headers: {}
    };
    /* 跨站场景下 Cookie 会被浏览器拦，改用它 */
    var tk = null;
    try { tk = localStorage.getItem("fe_token"); } catch (e) {}
    if (tk) opt.headers["Authorization"] = "Bearer " + tk;
    if (payload) {
      opt.body = JSON.stringify(payload);
      opt.headers["Content-Type"] = "application/json";
    }

    /* 隧道可能很慢或已断开，超过 3 秒就当作不可用，避免页面卡住 */
    if (window.AbortController) {
      var ac = new AbortController();
      opt.signal = ac.signal;
      setTimeout(function () { try { ac.abort(); } catch (e) {} }, 8000);
    }

    return fetch(API_BASE + path, opt).then(function (r) {
      return r.text().then(function (t) {
        var j = null;
        try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
        if (!r.ok || !j || j.ok !== true) {
          var msg = (j && j.msg) || ("服务暂不可用（" + r.status + "）");
          var err = new Error(msg);
          err.status = r.status;
          throw err;
        }
        return j;
      });
    }, function () {
      var e2 = new Error("网络异常，请稍后重试");
      e2.offline = true;
      throw e2;
    });
  }

  /* 企业认证 / 子账号：后端尚未接入，先存本地覆盖层，保证界面可用 */
  function orgOverlay() { return readJSON("fe_org", "{}") || {}; }
  function mergeOrg(u) {
    /* 企业认证 / 子账号已改为服务端为准，本地旧缓存不再参与，并顺手清掉 */
    try { localStorage.removeItem('fe_org'); } catch (e) {}
    return u;
  }
  function saveOrg(u) {
    if (!u) return;
    localStorage.setItem("fe_org", JSON.stringify({
      phone: u.phone, company: u.company || "", verified: !!u.verified, subs: u.subs || []
    }));
  }

  var Auth = {
    /* 页面启动先 await 这个，再渲染 */
    ready: function () {
      if (!AState.ready) AState.ready = Auth._boot();
      return AState.ready;
    },
    _boot: function () {
      var once = function () { return apiCall("/me.php"); };
      return once().catch(function () {
        /* 隧道偶发超时：等 600ms 再试一次 */
        return new Promise(function (r) { setTimeout(r, 600); }).then(once);
      }).then(function (j) {
        AState.online = true;
        AState.user = mergeOrg(j.user || null);
        AState.progress = {};
        (j.progress || []).forEach(function (id) { AState.progress[id] = true; });
        try {
          if (j.user) localStorage.setItem("fe_user_cache", JSON.stringify(j.user));
          else localStorage.removeItem("fe_user_cache");
        } catch (e) {}
      }).catch(function () {
        AState.progress = {};

        /* 配了 apiBase 说明后端确实存在，只是这次没连上；
           不能因此把站点判成"无后端"，否则用户点注册会被直接拦住 */
        if (window.ARCLIGHT && window.ARCLIGHT.apiBase) {
          AState.online = true;
          AState.user = null;
          return;
        }

        AState.online = false;
        if (demoHost()) {
          AState.demo = true;
          AState.user = demoMe();
        } else {
          AState.user = null;
        }
      });
    },
    demo: function () { return AState.demo; },
    _state: function () { return AState; },
    online: function () {
      /* 配了接口地址就说明后端存在，不因为会话探测还没返回就判成无后端 */
      if (window.ARCLIGHT && window.ARCLIGHT.apiBase) return true;
      return AState.online;
    },
    /* 会话是否还在探测中（用于显示骨架屏） */
    pending: function () { return AState.online === null; },

    user: function () {
      if (AState.user) return AState.user;
      /* 会话还没回来时，先用上次登录的快照，避免每页都闪一下「未登录」 */
      if (AState.online === null) {
        try {
          var c = localStorage.getItem("fe_user_cache");
          return c ? JSON.parse(c) : null;
        } catch (e) { return null; }
      }
      return null;
    },
    accounts: function () { return AState.user ? [AState.user] : []; },
    save: function (u) { AState.user = u; },
    persist: function (u) { AState.user = u; saveOrg(u); return u; },

    register: function (name, phone, pass, captcha) {
      if (AState.demo) {
        var list = demoUsers();
        if (list.some(function (x) { return x.phone === phone; })) {
          return Promise.reject(new Error("该手机号已注册，请直接登录"));
        }
        var u = { id: Date.now(), name: name, phone: phone, member: true,
                  verified: false, company: "", joined: new Date().toISOString().slice(0, 10) };
        list.push(u);
        localStorage.setItem(DEMO_KEY, JSON.stringify(list));
        demoSet(u);
        AState.user = mergeOrg(u);
        return Promise.resolve({ ok: true });
      }
      return apiCall("/register.php", "POST",
        { name: name, phone: phone, pass: pass, captcha: captcha, captchaId: A_CAPTCHA_ID }
      ).then(function (j) {
        AState.online = true;
        AState.user = mergeOrg(j.user);
        if (j.token) { try { localStorage.setItem("fe_token", j.token); } catch (e) {} }
        return { ok: true };
      });
    },

    login: function (phone, pass) {
      if (AState.demo) {
        var u0 = demoUsers().filter(function (x) { return x.phone === phone; })[0];
        if (!u0) return Promise.reject(new Error("该手机号未注册，请先注册"));
        demoSet(u0);
        AState.user = mergeOrg(u0);
        return Promise.resolve({ ok: true });
      }
      return apiCall("/login.php", "POST", { phone: phone, pass: pass })
        .then(function (j) {
          AState.online = true;
          AState.user = mergeOrg(j.user);
          AState.progress = {};
          if (j.token) { try { localStorage.setItem("fe_token", j.token); } catch (e) {} }
          return { ok: true };
        });
    },

    logout: function () {
      /* 先把本地状态清掉，界面立刻变；接口在后台发，不等网络 */
      var wasDemo = AState.demo;
      AState.user = null;
      AState.progress = {};
      AState.online = false;
      try {
        localStorage.removeItem("fe_token");
        localStorage.removeItem("fe_user_cache");
        localStorage.removeItem("fe_last_lesson");
        localStorage.removeItem("fe_org");
      } catch (e) {}

      if (wasDemo) { try { demoSet(null); } catch (e) {} }
      else {
        apiCall("/logout.php", "POST", {}).catch(function () {});
      }
      return Promise.resolve({ ok: true });
    },

    certify: function (company, code) {
      var u = AState.user;
      if (!u) return { ok: false, msg: "请先登录" };
      u.company = company;
      u.creditCode = code;
      u.verified = true;
      u.subs = u.subs || [];
      saveOrg(u);
      return { ok: true };
    },

    addSub: function (name, phone, dept) {
      var u = AState.user;
      if (!u) return { ok: false, msg: "请先登录" };
      if (!u.verified) return { ok: false, msg: "请先完成企业认证" };
      var seats = (DATA.enterprise && DATA.enterprise.seats) || 10;
      u.subs = u.subs || [];
      if (u.subs.length >= seats) return { ok: false, msg: "子账号席位已用完（" + seats + " 个）" };
      if (u.subs.some(function (s) { return s.phone === phone; })) return { ok: false, msg: "该手机号已在子账号列表中" };
      u.subs.push({ name: name, phone: phone, dept: dept || "", addedAt: new Date().toISOString().slice(0, 10) });
      saveOrg(u);
      return { ok: true };
    },

    delSub: function (phone) {
      var u = AState.user; if (!u) return;
      u.subs = (u.subs || []).filter(function (s) { return s.phone !== phone; });
      saveOrg(u);
    },

    progress: function () { return AState.progress; },

    /* 最近一次打开的课时（本地记录，用于个人中心「最近学习」） */
    /* 修改昵称 / 头像 */
    updateProfile: function (name, avatar) {
      return apiCall('/profile.php', 'POST', { name: name, avatar: avatar || '' })
        .then(function (j) {
          AState.user = mergeOrg(j.user);
          try { localStorage.setItem('fe_user_cache', JSON.stringify(j.user)); } catch (e) {}
          return { ok: true, user: AState.user };
        });
    },

    /* 服务端返回最新用户后，刷新内存与缓存（企业认证、子账号等） */
    mergeUser: function (u) {
      if (!u) return;
      AState.user = mergeOrg(u);
      try { localStorage.setItem('fe_user_cache', JSON.stringify(u)); } catch (e) {}
    },

    /* 上报观看时长（秒），后端累加 */
    addWatch: function (seconds) {
      if (!AState.user) return Promise.resolve();
      return apiCall('/watch.php', 'POST', { seconds: seconds }).then(function (j) {
        if (j && typeof j.seconds === 'number' && AState.user) {
          AState.user.seconds = j.seconds;
          try { localStorage.setItem('fe_user_cache', JSON.stringify(AState.user)); } catch (e) {}
        }
        return j;
      }).catch(function () {});
    },

    lastLessonId: function () {
      try { return localStorage.getItem("fe_last_lesson") || ""; } catch (e) { return ""; }
    },
    markLastLesson: function (id) {
      try { localStorage.setItem("fe_last_lesson", id); } catch (e) {}
    },

    markDone: function (id) {
      AState.progress[id] = true;
      if (!AState.user) return;
      apiCall("/progress.php", "POST", { lesson: id }).catch(function () {});
    }
  };


  /* 把选择的图片压到指定边长，输出 JPEG dataURL */
  function compressImage(file, maxSide, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var w = img.width, h = img.height;
        var scale = Math.min(1, maxSide / Math.max(w, h));
        var cw = Math.round(w * scale), ch = Math.round(h * scale);
        var cv = document.createElement('canvas');
        cv.width = cw; cv.height = ch;
        cv.getContext('2d').drawImage(img, 0, 0, cw, ch);
        try { cb(cv.toDataURL('image/jpeg', 0.82)); } catch (e) { cb(''); }
      };
      img.onerror = function () { cb(''); };
      img.src = reader.result;
    };
    reader.onerror = function () { cb(''); };
    reader.readAsDataURL(file);
  }

  /* 头像上传成功后刷新个人页各处 */
  document.addEventListener('me:refresh', function () {
    if (pageKey() === 'member') memberHeroRerender();
  });

  /* 账户页重绘 */
  function accountRerender() {
    if (pageKey() !== "account") return;
    /* 未登录直接挡回登录页 */
    if (!Auth.user()) { location.replace("login.html"); return; }
    ["accountPanel", "memberBenefits", "orgPanel"].forEach(function (k) {
      var el = U.q('[data-render="' + k + '"]');
      var f = R[k];
      if (el && f) { try { f(el); } catch (e) {} }
    });
    U.qa(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* 个人页整体重绘 */
  function memberHeroRerender() {
    if (pageKey() !== "member") return;
    ["memberHero", "memberStats", "memberContinue", "progressBar", "memberLearning", "memberBenefits", "memberRights", "accountPanel"].forEach(function (k) {
      var el = U.q('[data-render="' + k + '"]');
      var f = R[k];
      if (el && f) { try { f(el); } catch (e) {} }
    });
    /* 重绘会生成新的 .reveal 节点，不补 is-in 就会一直透明 */
    U.qa(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* 计时上报：每 20 秒把「实际播放秒数」记到账号上（每次重新取 video，避免元素被替换后失效） */
  function bindWatchTimer(el) {
    if (el.dataset.watchBound === '1') return;
    el.dataset.watchBound = '1';

    var acc = 0;
    var last = 0;

    setInterval(function () {
      if (!Auth.user()) return;
      var v = el.querySelector('video');
      if (!v) return;

      if (v.paused || v.ended) { last = v.currentTime; return; }

      var delta = v.currentTime - last;
      last = v.currentTime;
      if (delta > 0 && delta < 3) {
        acc += delta;
        if (acc >= 20) {
          Auth.addWatch(Math.round(acc));
          acc = 0;
        }
      }
    }, 1000);

    window.addEventListener('beforeunload', function () {
      if (acc >= 5) { try { Auth.addWatch(Math.round(acc)); } catch (e) {} }
    });
  }

  /* 向后端要一个带签名的临时地址（2 小时 / 试看 10 分钟） */
  function loadSignedVideo(el, lessonId, wantPreview) {
    var v = el.querySelector('video');
    if (!v) return;

    apiCall('/video?lesson=' + encodeURIComponent(lessonId)).then(function (j) {
      if (!j || !j.url) throw new Error('未取到地址');
      /* 元素可能已被重新渲染，重新取一次 */
      var cur = el.querySelector('video');
      if (!cur) return;
      /* 直接挂上 src（仍保持 preload=none，不会提前下载），点击原生播放即可 */
      cur.setAttribute('src', j.url);
      cur.removeAttribute('data-src');
      if (j.preview > 0 && wantPreview) {
        cur.setAttribute('data-preview', String(j.preview));
        bindPreview(el, j.preview);
      }
      var hint = el.querySelector('.player__loading');
      if (hint) hint.remove();
    }).catch(function (err) {
      var lock = el.querySelector('.player__lock');
      if (lock) return;
      el.innerHTML =
        '<div class="player__lock">' + ICONS.lock +
          '<h3 class="h-md" style="margin-top:14px">' + (err && err.status === 401 ? '请先登录' : '视频暂时无法播放') + '</h3>' +
          '<p class="muted" style="margin:10px 0 20px;font-size:14.5px">' +
            (err && err.status === 401 ? '登录后未开通会员可试看前 3 分钟。' : '请稍后刷新重试，或联系我们。') +
          '</p>' +
          '<a class="btn btn--accent btn--lg" href="login.html">登录 / 注册</a>' +
        '</div>';
    });
  }

  /* 试看：到点暂停，且不允许拖过试看时长（监听挂容器上，video 被替换也不失效） */
  function bindPreview(el, limit) {
    if (el.dataset.previewBound === '1') return;
    el.dataset.previewBound = '1';

    function guard(v) {
      if (!v) return;
      if (v.currentTime > limit) {
        try { v.pause(); } catch (e) {}
        try { v.currentTime = limit; } catch (e) {}
        var mask = el.querySelector('.player__mask');
        if (mask) mask.hidden = false;
      }
    }

    ['timeupdate', 'seeking', 'play', 'playing'].forEach(function (evt) {
      el.addEventListener(evt, function (e) {
        if (e.target && e.target.tagName === 'VIDEO') guard(e.target);
      }, true);
    });

    /* 兜底轮询：拖到 200 秒这类跳变也能拦住 */
    var timer = setInterval(function () {
      var v = el.querySelector('video');
      if (!v) return;
      if (!document.body.contains(el)) { clearInterval(timer); return; }
      if (v.currentTime > limit) guard(v);
    }, 1000);
  }

  function toast(msg) {
    var t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("is-on"); });
    setTimeout(function () { t.classList.remove("is-on"); setTimeout(function () { t.remove(); }, 340); }, 2200);
  }

  /* ------------------------------------------------------------ 课程工具 */
  function allLessons() {
    var out = [];
    (DATA.series || []).forEach(function (s) { (s.lessons || []).forEach(function (l) { out.push({ s: s, l: l }); }); });
    return out;
  }
  function lessonTotal() { return allLessons().length; }
  function findSeries(id) { return (DATA.series || []).filter(function (s) { return s.id === id; })[0]; }
  function mainSeries() { return (DATA.series || [])[0]; }

  /* 子账号学习进度（演示：按手机号生成稳定进度，真实环境来自后端） */
  function seedOf(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
  function doneCountOf(sub) {
    var total = lessonTotal() || 16;
    return seedOf(sub.phone || sub.name || "x") % (total + 1);
  }

  /* ------------------------------------------------------------ 导航 */
  var ARC_PAGES = ["arclight", "courses", "member", "account"];
  function pageKey() { return (document.body.dataset.page || "").split("-")[0]; }
  function activeMain(page) {
    if (ARC_PAGES.indexOf(page) >= 0 || page === "login" || page === "register" || page === "product" || page === "build") return "product";
    if (page === "home") return "home";
    return page;
  }

  /* 首页用的是静态导航（不走 renderNav），这里单独同步登录态 */
  function syncStaticNav() {
    var a = document.querySelector('.nav .nav-login');
    if (!a) return;
    var u = Auth.user();
    var ORIGIN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    if (u) {
      a.setAttribute('href', 'member.html');
      a.setAttribute('aria-label', '会员中心');
      a.setAttribute('title', u.name || '会员中心');
      a.classList.add('is-in');
      var face = a.querySelector('.nav-login__face');
      if (!face) {
        a.innerHTML = '<span class="nav-login__face" aria-hidden="true"></span>';
        face = a.querySelector('.nav-login__face');
      }
      if (u.avatar) {
        face.innerHTML = '<img src="' + String(u.avatar).replace(/"/g, '&quot;') + '" alt="">';
      } else if (!face.querySelector('img')) {
        face.textContent = String(u.name || 'U').slice(0, 1);
      }
    } else {
      a.setAttribute('href', 'login.html');
      a.setAttribute('aria-label', '登录 / 会员中心');
      a.setAttribute('title', '登录 / 会员中心');
      a.classList.remove('is-in');
      if (!a.querySelector('svg')) a.innerHTML = ORIGIN_SVG;
    }
  }

  /* 导航右上角账号区：未登录→登录入口；已登录→头像 + 下拉面板 */

  /* 「预约一次进场」：会员 → 权益预约；非会员 → ARC CORE页 */
  function bindBookCta() {
    var u = Auth.user();
    var isMember = !!(u && u.member);
    var href = isMember ? 'account.html#rights' : 'arclight.html';
    U.qa('[data-book-cta]').forEach(function (a) {
      a.setAttribute('href', href);
      if (isMember) a.setAttribute('title', '查看并预约你的ARC CORE权益');
    });
  }

  function navAccount(u) {
    if (!u) {
      return '<a class="nav__acct nav__acct--login" href="login.html" aria-label="登录 / 会员中心" title="登录 / 会员中心">' + ICONS.user + '</a>';
    }

    var isMember = !!(u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));
    var s = mainSeries(), prog = Auth.progress();
    var total = (s.lessons || []).length;
    var done = (s.lessons || []).filter(function (l) { return prog[l.id]; }).length;
    var pct = total ? Math.round(done / total * 100) : 0;

    var mins = Math.round((Number(u.seconds) || 0) / 60);
    var timeText = mins >= 60 ? (Math.floor(mins / 60) + " 小时 " + (mins % 60) + " 分") : (mins + " 分钟");

    var face = u.avatar
      ? '<img class="nav-me__img" src="' + U.esc(u.avatar) + '" alt="">'
      : '<span class="nav-me__txt">' + U.esc((u.name || "U").slice(0, 1)) + '</span>';

    return '<div class="nav-me nav__acct--me" data-me>' +
      '<a class="nav-me__btn' + (isMember ? " is-member" : "") + '" href="member.html" aria-label="我的" title="进入个人中心">' +
        face +
      '</a>' +
      '<div class="nav-me__panel" role="menu">' +
        '<div class="nav-me__head">' +
          '<span class="nav-me__avatar">' + face + '</span>' +
          '<div class="nav-me__id">' +
            '<b class="nav-me__name">' + U.esc(u.name) + (isMember ? '<i class="nav-me__vip' + (u.verified ? ' nav-me__vip--org' : '') + '" title="' + (u.verified ? '企业已认证' : 'ARC CORE') + '">V</i>' : '') + '</b>' +
            '<span class="nav-me__badge' + (isMember ? " is-on" : "") + '">' + (isMember ? "ARC CORE" : "普通用户") + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="nav-me__data">' +
          '<div><b>' + done + '/' + total + '</b><span>已学课时</span></div>' +
          '<div><b>' + pct + '%</b><span>完成度</span></div>' +
          '<div><b>' + U.esc(timeText) + '</b><span>累计时长</span></div>' +
        '</div>' +
        '<div class="nav-me__links">' +
          '<a role="menuitem" href="member.html">我的课程</a>' +
          '<a role="menuitem" href="account.html">账户设置</a>' +
          '<a role="menuitem" href="account.html#org">企业认证</a>' +
          '<a role="menuitem" href="courses.html">去上课</a>' +
        '</div>' +
        '<button class="nav-me__out" type="button" data-logout>退出登录</button>' +
      '</div>' +
    '</div>';
  }

  function bindNavAccount(host) {
    var me = U.q('[data-me]', host || document);
    if (!me) return;

    var btn = U.q('.nav-me__btn', me);
    var panel = U.q('.nav-me__panel', me);

    function setOpen(on) {
      me.classList.toggle('is-open', on);
      if (btn) btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    }

    /* 头像本身是链接：点击进入个人中心；面板由悬停展开 */
    if (btn && btn.tagName === 'BUTTON') {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(!me.classList.contains('is-open'));
      });
    }

    /* 桌面端悬停展开 */
    var hoverTimer = null;
    me.addEventListener('mouseenter', function () {
      if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
        clearTimeout(hoverTimer);
        setOpen(true);
      }
    });
    me.addEventListener('mouseleave', function () {
      if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
        hoverTimer = setTimeout(function () { setOpen(false); }, 180);
      }
    });

    document.addEventListener('click', function (e) {
      if (!me.contains(e.target)) setOpen(false);
    });

    var out = U.q('[data-logout]', me);
    if (out) out.addEventListener('click', function () {
      Auth.logout();               /* 内部已 keepalive 通知服务端 */
      location.replace('index.html');
    });
  }

  function renderNav() {
    var host = U.q("#nav"); if (!host) return;
    var page = pageKey();
    /* ARC CORE子站是独立网站：不渲染主站导航，只保留ARC CORE自己的顶栏 */
    if (ARC_PAGES.indexOf(page) >= 0) { host.remove(); return; }
    var cur = activeMain(page);
    var u = Auth.user();
    var m = DATA.meta || {};

    host.className = "nav";
    host.innerHTML =
      '<div class="wrap nav__in">' +
        '<a class="nav__brand" href="index.html">' +
          '<i class="logo-mark" aria-hidden="true"></i>' +
          '<span class="nav__brand-t"><b>' + U.esc(m.company || "PROJECT ARCLIGHT") + '</b></span>' +
        '</a>' +
        '<span class="nav-slogan">Make every decision <strong>stand.</strong></span>' +
        '<nav class="nav__links">' +
          (DATA.nav || []).map(function (n) {
            var drop = (DATA.navDropdowns || {})[n.key];
            if (!drop) {
              return '<a class="nav__link' + (n.key === cur ? " is-active" : "") + '" href="' + n.href + '">' + U.esc(n.label) + '</a>';
            }
            var uid = "drop-" + n.key;
            return '<div class="nav__group' + (n.key === cur ? " is-active" : "") + '">' +
                '<a class="nav__link nav__link--has" href="' + n.href + '" aria-haspopup="true" aria-controls="' + uid + '">' + U.esc(n.label) +
                  '<svg class="nav__caret" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.4 6 7.9l3.5-3.5"/></svg>' +
                '</a>' +
                '<div class="nav__drop" id="' + uid + '">' +
                  '<div class="nav__drop-in">' +
                    '<div class="nav__drop-head">' +
                      '<span class="nav__drop-kicker">' + U.esc(drop.kicker) + '</span>' +
                      '<p>' + U.esc(drop.note) + '</p>' +
                    '</div>' +
                    drop.items.map(function (it) {
                      return '<a class="nav__pcard" href="' + it.href + '">' +
                          '<span class="nav__pcard-no">' + U.esc(it.no) + '</span>' +
                          '<span class="nav__pcard-t">' + U.esc(it.t) + '</span>' +
                          '<span class="nav__pcard-sub">' + U.esc(it.sub) + '</span>' +
                          '<span class="nav__pcard-d">' + U.esc(it.d) + '</span>' +
                          '<span class="nav__pcard-tags">' + (it.tags || []).map(function (t) { return '<i>' + U.esc(t) + '</i>'; }).join("") + '</span>' +
                          '<span class="nav__pcard-go">' + U.esc(it.cta) + ICONS.arrow + '</span>' +
                        '</a>';
                    }).join("") +
                  '</div>' +
                '</div>' +
              '</div>';
          }).join("") +
        '</nav>' +
        '<div class="nav__right">' +
          navAccount(u) +
          '<a class="btn btn--accent" href="arclight.html">了解ARC CORE</a>' +
          '<button class="nav__toggle" type="button" aria-label="打开菜单" aria-expanded="false">' +
            '<span class="nav__toggle-open">' + ICONS.menu + '</span>' +
            '<span class="nav__toggle-close">' + ICONS.close + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="nav__sheet"><div class="wrap" style="padding-block:10px">' +
        (DATA.nav || []).map(function (n, i) {
          var drop = (DATA.navDropdowns || {})[n.key];
          var main = '<a class="nav__sheet-link' + (n.key === cur ? " is-active" : "") + '" href="' + n.href + '"><i>' + String(i + 1).padStart(2, "0") + '</i>' + U.esc(n.label) + '</a>';
          if (!drop) return main;
          return main + drop.items.map(function (it, j) {
            return '<a class="nav__sheet-link nav__sheet-link--sub" href="' + it.href + '"><i>' + String(i + 1).padStart(2, "0") + "." + (j + 1) + '</i>' + U.esc(it.t) + '</a>';
          }).join("");
        }).join("") +
        (DATA.arclightNav || []).filter(function (n) { return n.key !== "member"; }).map(function (n, i) {
          return '<a class="nav__sheet-link' + (n.key === page ? " is-active" : "") + '" href="' + n.href + '"><i>A' + (i + 1) + '</i>' + U.esc(n.label) + '</a>';
        }).join("") +
        '<a class="nav__sheet-link" href="' + (u ? "member.html" : "login.html") + '"><i>' + (u ? "08" : "08") + '</i>' + (u ? "会员中心" : "登录 / 注册") + '</a>' +
        '<a class="btn btn--accent btn--block btn--lg" href="arclight.html" style="margin-top:18px">了解ARC CORE</a>' +
      '</div></div>';

    bindNavAccount(host);

    var toggle = U.q(".nav__toggle", host);
    if (toggle) {
      toggle.addEventListener("click", function () {
        var open = host.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    onScroll();
  }

  /* ARC CORE子站二级导航 */
  function renderSubnav() {
    var host = U.q("#subnav"); if (!host) return;
    var page = pageKey();
    if (ARC_PAGES.indexOf(page) < 0) { host.remove(); return; }
    document.body.classList.add("is-arc");
    var m = DATA.meta || {};
    host.className = "subnav";
    host.innerHTML =
      '<div class="wrap subnav__in">' +
        '<a class="subnav__brand" href="arclight.html">' +
          '<img class="arclight-mark" src="assets/img/arclight-mark.svg?v=20261119e" alt="" aria-hidden="true">' +
          '<div class="subnav__brand-t"><b>' + U.esc(m.brandCN || "ARC CORE") + '</b><span>' + U.esc(m.brand || "ARCLIGHT") + '</span></div>' +
        '</a>' +
        '<span class="nav-slogan subnav-slogan">Make every decision <strong>stand.</strong></span>' +
        '<span class="subnav__credit">' + U.esc(m.productCredit || "") + '</span>' +
        /* 「会员中心」只由右侧账号入口承担，避免同一条栏里出现两次 */
        (DATA.arclightNav || []).filter(function (n) { return n.key !== "member"; }).map(function (n, i) {
          return '<a class="subnav__link' + (n.key === page ? " is-active" : "") + '" href="' + n.href + '"><i>A' + String(i + 1).padStart(2, "0") + '</i>' + U.esc(n.label) + '</a>';
        }).join("") +
        '<div class="subnav__right">' +
          '<a class="subnav__back" href="index.html">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H6M11 6.5 5.5 12 11 17.5"/></svg>' +
            '<span>PROJECT ARCLIGHT</span></a>' +
          (Auth.user()
            ? navAccount(Auth.user())
            : '<a class="subnav__acct" href="login.html">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/></svg>' +
                '<span>登录</span></a>') +
          (Auth.user() ? '' : '<a class="btn btn--accent" href="register.html">加入ARC CORE</a>') +
        '</div>' +
      '</div>';

    bindNavAccount(host);
  }

  /* ------------------------------------------------------------ 页脚 */
  function renderFoot() {
    var host = U.q("#foot"); if (!host) return;
    var m = DATA.meta || {};
    host.className = "foot";
    host.innerHTML =
      '<div class="wrap">' +
        '<div class="foot__mark">' + U.esc(m.company || "PROJECT ARCLIGHT") + '</div>' +
        '<div class="foot__grid">' +
          '<div><h5>导航</h5>' +
            (DATA.nav || []).map(function (n) { return '<a href="' + n.href + '">' + U.esc(n.label) + '</a>'; }).join("") +
          '</div>' +
          '<div><h5>ARC CORE</h5>' +
            (DATA.arclightNav || []).map(function (n) { return '<a href="' + n.href + '">' + U.esc(n.label) + '</a>'; }).join("") +
            '<a href="register.html">加入ARC CORE</a>' +
          '</div>' +
          '<div><h5>开始</h5>' +
            '<a href="product.html">平台与交付</a>' +
            '<a href="arclight.html">了解ARC CORE</a>' +
            '<a href="login.html">登录</a>' +
            '<a href="register.html">注册</a>' +
            '<a href="blog.html">NEWS · 本周涌现</a>' +
            '<a href="contact.html">联系我们</a>' +
          '</div>' +
        '</div>' +
        '<div class="foot__bar">' +
          '<span>© ' + new Date().getFullYear() + ' ' + U.esc(m.company || "") + ' · ' + U.esc(m.companyLatin || "") + '</span>' +
          '<span>' + U.esc(m.company || "PROJECT ARCLIGHT") + ' / ' + U.esc(m.slogan || "") + '</span>' +
        '</div>' +
        '<div class="foot__legal">' +
          (DATA.legal && DATA.legal.icp
            ? '<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener nofollow">' + U.esc(DATA.legal.icp) + '</a>'
            : '') +
          (DATA.legal && DATA.legal.police
            ? '<a href="https://beian.mps.gov.cn/" target="_blank" rel="noopener nofollow">' + U.esc(DATA.legal.police) + '</a>'
            : '') +
          '<a href="privacy.html">隐私政策</a>' +
          '<a href="privacy.html#terms">服务条款</a>' +
        '</div>' +
      '</div>';
  }

  function serCover(s) { return U.img(s.coverPrompt || (DATA.hero && DATA.hero.coverPrompt), "landscape_16_9"); }

  function termsBlock(block, rich) {
    if (!block) return "";
    return '<div class="terms"><h4>' + U.esc(block.title) + '</h4><ul>' +
      block.items.map(function (it) {
        return rich && typeof it === "object"
          ? '<li><b>' + U.esc(it.t) + '</b><br><span class="muted">' + U.esc(it.d) + '</span></li>'
          : '<li>' + U.esc(it) + '</li>';
      }).join("") +
      '</ul>' + (block.note ? '<p class="muted" style="margin-top:14px;font-size:13.5px">' + U.esc(block.note) + '</p>' : "") + '</div>';
  }

  /* 课程视频：点击播放时才拉源。首屏只请求本地封面，不碰外站视频 */
document.addEventListener('click', function (e) {
  var t = e.target;
  var v = t && t.closest ? t.closest('video[data-src]') : null;
  if (!v) return;
  var src = v.getAttribute('data-src');
  if (src && !v.getAttribute('src')) {
    v.setAttribute('src', src);
    v.removeAttribute('data-src');
    try { v.load(); v.play(); } catch (err) {}
  }
}, true);

/* ------------------------------------------------------------ 渲染器表 */
  var R = {
    heroBg: function (el) {
      el.innerHTML = '<img src="' + U.img(DATA.hero.coverPrompt, DATA.hero.coverSize) + '" alt="" fetchpriority="high">';
    },

    ticker: function (el) {
      var parts = (DATA.ticker && DATA.ticker.length)
        ? DATA.ticker
        : (DATA.benefits || []).map(function (b) { return b.n + " · " + b.t; });
      var html = parts.map(function (p) { return "<span>" + U.esc(p) + "</span>"; }).join("");
      el.className = "marquee";
      el.innerHTML = '<div class="marquee__row">' + html + html + '</div>';
    },

    pillars: function (el) {
      el.innerHTML = (DATA.pillars || []).map(function (p) {
        return '<article class="pillar">' +
          '<div class="pillar__no">' + U.esc(p.no) + '</div>' +
          '<h3 class="pillar__t">' + U.esc(p.t) + '</h3>' +
          '<div class="pillar__d">' + U.esc(p.d) + '</div>' +
          '<p>' + U.esc(p.desc) + '</p>' +
        '</article>';
      }).join("");
    },

    stats: function (el) {
      el.className = "stats";
      el.innerHTML = (DATA.stats || []).map(function (s, i) {
        return '<div class="statx"><i>' + String(i + 1).padStart(2, "0") + '</i>' +
          '<b>' + U.esc(s.k) + '</b><span>' + U.esc(s.v) + '</span></div>';
      }).join("");
    },

    services: function (el) {
      var limit = el.dataset.limit;
      var list = (DATA.services || []).slice(0, limit ? +limit : 99);
      el.className = "rowlist";
      el.innerHTML = list.map(function (s) {
        return '<a class="rowitem" href="product.html">' +
          '<div><div class="rowitem__icon">' + (ICONS[s.icon] || ICONS.cube) + '</div>' +
          '<div class="rowitem__no">' + U.esc(s.no) + '</div></div>' +
          '<h3 class="rowitem__t">' + U.esc(s.t) + '</h3>' +
          '<p class="rowitem__d">' + U.esc(s.d) + '</p>' +
          '<div class="rowitem__meta">能力</div>' +
        '</a>';
      }).join("");
    },

    flow: function (el) {
      el.className = "rowlist";
      el.innerHTML = (DATA.capabilityFlow || []).map(function (f) {
        return '<article class="rowitem">' +
          '<div><div class="rowitem__no">' + U.esc(f.no) + '</div></div>' +
          '<h3 class="rowitem__t">' + U.esc(f.t) + '</h3>' +
          '<p class="rowitem__d">' + U.esc(f.d) + '</p>' +
          '<div class="rowitem__meta">步骤 ' + U.esc(f.no) + '</div>' +
        '</article>';
      }).join("");
    },

    /* 首页 · 精品案例 */
    cases: function (el) {
      el.className = "reveal reveal--zoom";
      el.innerHTML =
        '<div class="fan">' +
          (DATA.cases || []).map(function (c, i, arr) {
            var k = i - (arr.length - 1) / 2;      /* 距中心的带符号偏移 */
            var m1 = (c.metrics || [])[0] || { k: "", v: "" };
            return '<a class="fan__card' + (k === 0 ? " is-center" : "") + '" href="product.html" style="' +
                '--tx:calc(var(--fanc) * ' + (k * 0.52).toFixed(3) + ');' +
                '--ty:' + (Math.abs(k) * 26).toFixed(1) + 'px;' +
                '--rot:' + (k * 9).toFixed(2) + 'deg;' +
                '--sc:' + (1 - Math.abs(k) * 0.03).toFixed(3) + ';' +
                '--z:' + (30 - Math.round(Math.abs(k))) + '">' +
              '<span class="fan__no">' + U.esc(c.no) + '</span>' +
              '<img src="' + U.img(c.coverPrompt || DATA.hero.coverPrompt, "portrait_4_3") + '" alt="" loading="lazy">' +
              '<div class="fan__meta">' +
                '<div class="fan__ind">' + U.esc(c.industry) + '</div>' +
                '<div class="fan__t">' + U.esc(c.title) + '</div>' +
                '<div class="fan__m">' + U.esc(m1.k) + '</div>' +
                '<div class="fan__ml">' + U.esc(m1.v) + '</div>' +
              '</div>' +
            '</a>';
          }).join("") +
        '</div>' +
        '<p class="fan__hint">悬停查看 · 移开复位</p>';
    },

    /* 品牌故事 · 时间线 */
    brandStory: function (el) {
      el.className = "timeline";
      el.innerHTML = (DATA.brandStory || []).map(function (s) {
        return '<div class="tl">' +
          '<div class="tl__date">' + U.esc(s.date) + '</div>' +
          '<div class="tl__rail"><span class="tl__dot"></span></div>' +
          '<div class="tl__body"><h3 class="tl__t">' + U.esc(s.t) + '</h3><p class="tl__d">' + U.esc(s.d) + '</p></div>' +
        '</div>';
      }).join("");
    },

    /* BLOG · 本周涌现 大事件（杂志长文：头条 + 单栏条目） */
    blogEvents: function (el) {
      var list = (DATA.blog && DATA.blog.events) || [];
      if (!list.length) { el.innerHTML = ""; return; }
      var lead = list[0];
      el.className = "mag";
      el.innerHTML =
        '<article class="story story--lead reveal">' +
          '<div class="story__body">' +
            '<span class="story__chap">本周头条 · ' + U.esc(lead.tag) + '</span>' +
            '<h3 class="story__t">' + U.esc(lead.title) + '</h3>' +
            '<div class="story__meta"><span>' + U.md(lead.date) + '</span><span>' + U.esc(lead.source) + '</span></div>' +
            '<p class="story__p story__p--drop">' + U.esc(lead.summary) + '</p>' +
          '</div>' +
          '<figure class="story__media" data-parallax="0.15">' +
            '<div class="story__media-in">' +
              '<img src="' + U.img(lead.prompt || DATA.hero.coverPrompt, "landscape_16_9") + '" alt="" loading="lazy">' +
            '</div>' +
            '<figcaption class="story__cap">' + U.esc(lead.tag) + ' · ' + U.md(lead.date) + '</figcaption>' +
          '</figure>' +
        '</article>' +
        '<div class="stories">' +
          list.slice(1).map(function (p, i) {
            return '<article class="story story--item reveal">' +
              '<header class="story__head">' +
                '<span class="story__no">' + ("0" + (i + 2)).slice(-2) + '</span>' +
                '<span class="story__tag">' + U.esc(p.tag) + '</span>' +
                '<time class="story__date">' + U.md(p.date) + '</time>' +
              '</header>' +
              '<h3 class="story__t story__t--sm">' + U.esc(p.title) + '</h3>' +
              '<figure class="story__fig" data-parallax="0.15">' +
                '<img src="' + U.img(p.prompt || DATA.hero.coverPrompt, "landscape_16_9") + '" alt="" loading="lazy">' +
              '</figure>' +
              '<p class="story__p' + (i === 0 ? " story__p--drop" : "") + '">' + U.esc(p.summary) + '</p>' +
            '</article>';
          }).join("") +
        '</div>';
    },

    /* BLOG · 最新潮的 AI 项目（索引式长条） */
    blogProjects: function (el) {
      var list = (DATA.blog && DATA.blog.projects) || [];
      el.className = "plist";
      el.innerHTML = list.map(function (p, i) {
        return '<a class="prow reveal" href="' + U.esc(p.url || "#") + '" target="_blank" rel="noopener">' +
          '<span class="prow__no">' + ("0" + (i + 1)).slice(-2) + '</span>' +
          '<div class="prow__main">' +
            '<div class="prow__top">' +
              '<h3 class="prow__t">' + U.esc(p.name) + '</h3>' +
              '<span class="story__tag">' + U.esc(p.tag) + '</span>' +
            '</div>' +
            '<p class="prow__d">' + U.esc(p.summary) + '</p>' +
          '</div>' +
          '<div class="prow__cov"><img src="' + U.img(p.prompt || DATA.hero.coverPrompt, "landscape_16_9") + '" alt="" loading="lazy"></div>' +
          '<span class="prow__go">去看看 →</span>' +
        '</a>';
      }).join("");
    },

    /* 联系我们 */
    contactChannels: function (el) {
      el.className = "cchan";
      el.innerHTML = ((DATA.contact && DATA.contact.channels) || []).map(function (c) {
        return '<div class="cchan__row">' +
          '<div class="cchan__no">' + U.esc(c.no) + '</div>' +
          '<div><div class="cchan__t">' + U.esc(c.t) + '</div><div class="cchan__d">' + U.esc(c.d) + '</div></div>' +
          '<a class="btn" href="' + U.esc(c.action.href) + '">' + U.esc(c.action.label) + '</a>' +
        '</div>';
      }).join("");
    },

    contactInfo: function (el) {
      el.className = "cinfo";
      el.innerHTML = ((DATA.contact && DATA.contact.info) || []).map(function (i) {
        return '<div class="cinfo__i"><span class="cinfo__k">' + U.esc(i.k) + '</span><span class="cinfo__v">' + U.esc(i.v) + '</span></div>';
      }).join("");
    },

    /* 企业认证 */
    enterpriseSteps: function (el) {
      el.className = "steps";
      el.innerHTML = ((DATA.enterprise && DATA.enterprise.steps) || []).map(function (s) {
        return '<div class="step"><div class="step__no">' + U.esc(s.no) + '</div>' +
          '<div class="step__t">' + U.esc(s.t) + '</div><p class="step__d">' + U.esc(s.d) + '</p></div>';
      }).join("");
    },

    enterpriseRights: function (el) {
      el.className = "bounds";
      el.innerHTML = ((DATA.enterprise && DATA.enterprise.rights) || []).map(function (r, i) {
        return '<div class="bound"><b>' + String(i + 1).padStart(2, "0") + '</b><p>' + U.esc(r) + '</p></div>';
      }).join("");
    },

    seats: function (el) {
      var seats = (DATA.enterprise && DATA.enterprise.seats) || 10;
      var u = Auth.user();
      var used = u && u.subs ? u.subs.length : 0;
      el.className = "seats";
      var h = "";
      for (var i = 0; i < seats; i++) {
        h += '<div class="seat' + (i < used ? " is-used" : "") + '">' + String(i + 1).padStart(2, "0") + '</div>';
      }
      el.innerHTML = h;
    },

    /* 课程系列（唯一系列） */
    series: function (el) {
      el.className = "crows";
      el.innerHTML = (DATA.series || []).map(function (s) {
        return '<a class="crow" href="courses.html">' +
          '<div class="crow__no">01</div>' +
          '<div class="crow__cov"><img src="' + serCover(s) + '" alt="" loading="lazy"></div>' +
          '<div>' +
            '<div class="crow__sub">' + U.esc(s.credit) + '</div>' +
            '<h3 class="crow__t">' + U.esc(s.title) + '</h3>' +
            '<p class="crow__d">' + U.esc(s.desc) + '</p>' +
            '<div class="crow__tags">' + (s.tags || []).map(function (t) { return '<span class="tag">' + U.esc(t) + '</span>'; }).join("") + '<span class="tag">' + U.esc(s.level) + '</span></div>' +
          '</div>' +
          '<div><div class="crow__cap">更新 · ' + U.md(s.updatedAt) + '</div><div class="crow__cap" style="color:var(--cyan)">' + s.lessons.length + ' 节</div></div>' +
          '<div class="crow__arrow">' + ICONS.arrow + '</div>' +
        '</a>';
      }).join("");
    },

    lessons: function (el) {
      var s = mainSeries();
      var items = (s.lessons || []).slice().sort(function (a, b) { return (b.updatedAt || "").localeCompare(a.updatedAt || ""); }).slice(0, +el.dataset.limit || 6);
      el.className = "lesson-grid";
      el.innerHTML = items.map(function (l) {
        return '<a class="lcard" href="courses.html?lesson=' + l.id + '">' +
          '<div class="lcard__cov">' +
            (l.free ? '<span class="badge-free lcard__badge">免费试看</span>' : '<span class="tag lcard__badge" style="background:rgba(0,4,7,.7)">会员</span>') +
            '<img src="' + serCover(s) + '" alt="" loading="lazy">' +
            '<span class="lcard__play">' + ICONS.play + '</span>' +
          '</div>' +
          '<div class="lcard__body">' +
            '<div class="lcard__sub">' + U.esc(l.module || s.sub) + '</div>' +
            '<h3 class="lcard__t">' + U.esc(l.title) + '</h3>' +
            '<div class="lcard__foot"><span class="crow__cap">更新 · ' + U.md(l.updatedAt || s.updatedAt) + '</span><span class="crow__cap">' + U.esc(l.duration) + '</span></div>' +
          '</div>' +
        '</a>';
      }).join("");
    },

    changelog: function (el) {
      el.className = "card";
      el.innerHTML = '<div class="card__no">Changelog · ' + U.esc(DATA.meta.contentVersion) + '</div>' +
        '<div class="card__t">最近更新</div>' +
        '<ul class="terms" style="border:0;background:none;padding:0">' +
        (DATA.changelog || []).map(function (c) {
          return '<li><span class="mono acc">' + U.md(c.date) + '</span> · ' + U.esc(c.tag) + ' · ' + U.esc(c.text) + '</li>';
        }).join("") + '</ul>';
    },

    benefits: function (el) {
      el.className = "bene";
      el.innerHTML = (DATA.benefits || []).map(function (b) {
        /* "12 期" → 大字 12 + 小字"期"；"一批" 这种没有数字的整体放大 */
        var parts = String(b.n).trim().split(/\s+/);
        var big = parts[0] || "";
        var small = parts.length > 1 ? parts.slice(1).join(" ") : "";
        return '<div class="bene__row">' +
          '<div class="bene__n">' + U.esc(big) + '<small>' + (small ? U.esc(small) : "&nbsp;") + '</small></div>' +
          '<div class="bene__t">' + U.esc(b.t) + '</div>' +
          '<div class="bene__d">' + U.esc(b.d) + '</div>' +
          '<div class="bene__form">' + U.esc(b.form) + '</div>' +
        '</div>';
      }).join("");
    },

    boundaries: function (el) {
      var list = DATA.boundaries || [];
      el.className = "bounds" + (list.length > 3 ? " bounds--4" : "");
      el.innerHTML = list.map(function (b) {
        return '<div class="bound"><b>' + U.esc(b.no) + '</b><strong>' + U.esc(b.t) + '</strong><p>' + U.esc(b.d) + '</p></div>';
      }).join("");
    },

    /* 会员权益区只给一句话摘要，详细条款见 04 边界与条款 */
    quotaBrief: function (el) {
      var q = DATA.quota || {};
      if (!q.brief) { el.remove(); return; }
      el.className = "quota-brief";
      el.innerHTML = '<b>试跑额度</b>' + U.esc(q.brief);
    },

    quota: function (el) {
      var q = DATA.quota;
      el.className = "grid g-3";
      el.innerHTML = termsBlock(q.issue) + termsBlock(q.method) + termsBlock(q.rules) +
        '<div style="grid-column:1/-1">' + termsBlock(q.twoStage, true) + '</div>';
    },

    faq: function (el) {
      el.className = "faq";
      el.innerHTML = (DATA.faq || []).map(function (f, i) {
        return '<details class="fitem"' + (i === 0 ? " open" : "") + '>' +
          '<summary><span class="fitem__no">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="fitem__q">' + U.esc(f.q) + '</span><span class="fitem__x"></span></summary>' +
          '<div class="fitem__a">' + U.esc(f.a) + '</div>' +
        '</details>';
      }).join("");
    },

    brandPalette: function (el) {
      el.className = "swatches";
      el.innerHTML = (DATA.palette || []).map(function (c) {
        return '<div class="swatch"><div class="swatch__c" style="background:' + c.hex + '"></div>' +
          '<div class="swatch__m"><b>' + U.esc(c.name) + '</b><span>' + U.esc(c.hex) + '</span><span style="display:block;color:var(--text-2);margin-top:6px">' + U.esc(c.use) + '</span></div></div>';
      }).join("");
    },

    brandLogos: function (el) {
      el.className = "grid g-3";
      el.innerHTML =
        '<div class="card" style="display:grid;place-items:center;padding:30px 24px"><img src="assets/img/logo.svg?v=20261119c" alt="PROJECT ARCLIGHT · 主标（深色底）" style="width:100%;max-width:320px"></div>' +
        '<div class="card" style="display:grid;place-items:center;padding:30px 24px;background:#EAFEFD"><img src="assets/img/logo-dark.svg?v=20261119c" alt="PROJECT ARCLIGHT · 主标（浅色底）" style="width:100%;max-width:320px"></div>' +
        '<div class="card" style="display:flex;align-items:center;justify-content:center;gap:28px;padding:30px 24px"><img src="assets/img/logo-mark.svg?v=20261119c" alt="PROJECT ARCLIGHT · 标记" style="height:76px"><img src="assets/img/favicon.svg?v=20261119c" alt="PROJECT ARCLIGHT · favicon" style="height:52px;border-radius:13px"></div>' +
        '<div class="card" style="grid-column:1/-1;display:flex;align-items:center;gap:30px;padding:30px">' +
          '<span style="width:132px;height:132px;flex:none;display:grid;place-items:center;border-radius:14px;background:#04141a"><img src="assets/img/arclight-mark.svg?v=20261119e" alt="ARC CORE · 标记" style="width:96px;height:96px"></span>' +
          '<div><div class="card__no">ARC CORE ARCLIGHT · 标记</div>' +
          '<p class="card__d" style="max-width:62ch">ARC CORE的静态标记：品牌青玻璃棱镜 + 白色入射光 + 七彩散射。用于ARC CORE子站顶栏与登录/注册页；品牌棱镜动效另行作为「开屏动画」呈现。</p></div>' +
        '</div>';
    },

    /* --------- 课程系列页 --------- */
    courseHead: function (el) {
      var s = mainSeries();
      el.innerHTML =
        '<div class="crumb"><a href="index.html">首页</a><span>/</span><a href="product.html">产品</a><span>/</span><span class="acc">课程系列</span></div>' +
        '<h1 class="h-xl" style="margin-top:20px">' + U.esc(s.title) + '</h1>' +
        '<p class="lead" style="margin-top:18px">' + U.esc(s.desc) + '</p>' +
        '<div class="crow__tags" style="margin-top:22px">' +
          '<span class="tag tag--key">' + U.esc(s.level) + '</span>' +
          (s.tags || []).map(function (t) { return '<span class="tag">' + U.esc(t) + '</span>'; }).join("") +
        '</div>' +
        '<p class="crow__meta">共 ' + s.lessons.length + ' 节 · 更新 ' + U.md(s.updatedAt) + '</p>';
    },

    player: function (el) {
      var s = mainSeries();
      var lid = U.param("lesson");
      var cur = (s.lessons || []).filter(function (l) { return l.id === lid; })[0] || s.lessons[0];
      var u = Auth.user();
      /* 权限三档：
         免费课          → 任何人完整看
         未登录 + 付费课 → 完全锁定（不给试看）
         已登录普通用户   → 付费课试看 3 分钟
         有效会员        → 完整看 */
      var isMember = !!(u && u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));
      var canFull = !!cur.free || isMember;
      var locked = !canFull && !u;          /* 未登录：彻底锁住 */
      var trial = !canFull && !!u;          /* 登录但非会员：试看 */
      el.dataset.lesson = cur.id;

      /* 还没有视频文件：给出明确说明，不显示空播放器 */
      if (!cur.video) {
        el.innerHTML =
          '<div class="player__soon">' +
            '<span class="player__soon-k">课程录制中</span>' +
            '<h3 class="h-md" style="margin:12px 0 10px">这一节还在录，上线后在这里播放</h3>' +
            '<p class="muted" style="font-size:14.5px;line-height:1.85;max-width:34ch;margin:0 auto">' +
              '先用左侧大纲了解这一节讲什么。视频与配套材料会在 ' + lessonTotal() + ' 节全部完成后统一上线，会员无需额外付费。' +
            '</p>' +
          '</div>';
        return;
      }

      var previewSec = trial ? PREVIEW_SECONDS : 0;

      el.innerHTML =
        (locked
          ? '<video controls playsinline preload="none" poster="' + serCover(s) + '"></video>' +
            '<div class="player__lock">' + ICONS.lock +
              '<h3 class="h-md" style="margin-top:14px">该课时需要ARC CORE</h3>' +
              '<p class="muted" style="margin:10px 0 20px;font-size:14.5px">登录后未开通会员可试看前 3 分钟；开通ARC CORE可看完整 ' + lessonTotal() + ' 节。</p>' +
              '<a class="btn btn--accent btn--lg" href="login.html">登录 / 注册</a>' +
              '<p style="margin-top:12px"><a class="crumb" href="arclight.html"><span class="acc">查看ARC CORE权益 →</span></a></p>' +
            '</div>'
          : '<video controls playsinline preload="none" poster="' + serCover(s) + '"></video>' +
            '<div class="player__loading">正在准备视频…</div>') +
        (previewSec
          ? '<div class="player__trial">' +
              '<span class="player__trial-k">试看 ' + (previewSec / 60) + ' 分钟</span>' +
              '<p>这一节共 ' + U.esc(cur.duration || '') + '，开通ARC CORE可看完整版与全部 ' + lessonTotal() + ' 节。</p>' +
              '<a class="btn btn--accent" href="arclight.html">了解ARC CORE</a>' +
            '</div>' +
            '<div class="player__mask" hidden>' +
              '<h3 class="h-md">试看结束</h3>' +
              '<p class="muted" style="margin:10px 0 18px;font-size:14.5px">开通ARC CORE，继续看完这一节和其余 ' + (lessonTotal() - 1) + ' 节课程。</p>' +
              '<a class="btn btn--accent btn--lg" href="arclight.html">开通ARC CORE · 演示价 演示价 /年</a>' +
              '<p style="margin-top:12px"><a class="crumb" href="login.html"><span class="acc">已有账号？登录 →</span></a></p>' +
            '</div>'
          : '');

      Auth.markLastLesson(cur.id);
      bindWatchTimer(el);
      if (!locked) loadSignedVideo(el, cur.id, previewSec > 0);
    },

    lessonList: function (el) {
      var s = mainSeries();
      var lid = U.param("lesson");
      var cur = (s.lessons || []).filter(function (l) { return l.id === lid; })[0] || s.lessons[0];
      var prog = Auth.progress();
      el.className = "lesson-list";
      el.innerHTML = (s.lessons || []).map(function (l, i) {
        return '<a class="lesson-item' + (l.id === cur.id ? " is-on" : "") + (prog[l.id] ? " is-done" : "") + '" href="courses.html?lesson=' + l.id + '">' +
          '<span class="lesson-item__i">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="lesson-item__t">' + U.esc(l.title) + '</span>' +
          '<span class="crow__cap">' + U.esc(l.duration) + (l.free ? ' · 免费' : "") + '</span>' +
          '<span class="check">' + (prog[l.id] ? ICONS.check : "") + '</span>' +
        '</a>';
      }).join("");
    },

    progressBar: function (el) {
      var u = Auth.user();
      if (!u) { el.innerHTML = ''; return; }
      var s = mainSeries(), prog = Auth.progress();
      var total = (s.lessons || []).length;
      var done = (s.lessons || []).filter(function (l) { return prog[l.id]; }).length;
      var pct = total ? Math.round(done / total * 100) : 0;

      el.className = "me-mini-prog";
      el.innerHTML =
        '<span class="me-mini-prog__t">' + done + '/' + total + '</span>' +
        '<span class="me-mini-prog__bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="me-mini-prog__p">' + pct + '%</span>';
    },

    memberHero: function (el) {
      if (Auth.online() !== false && !Auth.user() && Auth.pending && Auth.pending()) {
        el.className = "me-card me-card--skeleton";
        el.innerHTML = '<div class="sk sk-avatar"></div><div class="sk-lines"><i class="sk"></i><i class="sk"></i></div>';
        return;
      }

      var u = Auth.user();
      if (!u) { location.replace("login.html"); return; }

      var isMember = !!(u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));
      var phone = (u.phone || "").replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");

      var s = mainSeries(), prog = Auth.progress();
      var total = (s.lessons || []).length;
      var done = (s.lessons || []).filter(function (l) { return prog[l.id]; }).length;
      var mins = Math.round((Number(u.seconds) || 0) / 60);
      var timeText = mins >= 60 ? (Math.floor(mins / 60) + ' 小时 ' + (mins % 60) + ' 分') : (mins + ' 分钟');

      var daysLeft = 0, expireText = '未开通';
      if (u.member && u.memberUntil) {
        var ms = new Date(u.memberUntil + "T00:00:00") - new Date(new Date().toISOString().slice(0, 10) + "T00:00:00");
        daysLeft = Math.max(0, Math.round(ms / 86400000));
        expireText = daysLeft > 0 ? ('剩余 ' + daysLeft + ' 天') : '已到期';
      } else if (u.member) {
        expireText = '长期有效';
      }

      var last = Auth.lastLessonId ? Auth.lastLessonId() : '';
      var lastLesson = null;
      if (last) lastLesson = (s.lessons || []).filter(function (l) { return l.id === last; })[0] || null;

      /* 下一节要学的 */
      var next = null;
      (s.lessons || []).forEach(function (l) {
        if (next) return;
        if ((isMember || l.free) && !prog[l.id]) next = l;
      });
      if (!next) {
        var pool = (s.lessons || []).filter(function (l) { return isMember || l.free; });
        next = pool[pool.length - 1] || null;
      }
      var nextIdx = next ? (s.lessons || []).indexOf(next) + 1 : 0;

      var face = u.avatar
        ? '<img src="' + U.esc(u.avatar) + '" alt="">'
        : U.esc((u.name || "U").slice(0, 1));

      el.className = "me-card";
      el.innerHTML =
        '<button class="me-card__avatar" type="button" title="更换头像" aria-label="更换头像">' + face +
          '<span class="me-card__cam">' + ICONS.camera + '</span>' +
        '</button>' +
        '<input type="file" accept="image/*" class="me-avatar-input" hidden>' +

        '<div class="me-card__body">' +
          '<div class="me-card__line1">' +
            '<h1 class="me-card__name">' +
              '<span class="me-name-txt">' + U.esc(u.name || '未命名') + '</span>' +
              (isMember
                ? '<a class="me-vip' + (u.verified ? ' me-vip--org' : '') + '" href="account.html#org" title="' +
                    (u.verified ? '企业已认证' : 'ARC CORE') + '">V</a>'
                : '') +
              '<button class="me-edit" type="button" title="修改昵称" aria-label="修改昵称">' + ICONS.pencil + '</button>' +
            '</h1>' +
            (isMember
              ? '<a class="me-tag me-tag--gold" href="account.html">' + ICONS.spark + 'ARC CORE</a>'
              : '<a class="me-tag" href="account.html">普通用户</a>') +
          '</div>' +

          '<p class="me-card__meta">' + U.esc(phone) + ' · ' + U.md(u.joined) + ' 加入</p>' +

          '<div class="me-card__nums">' +
            '<span><b>' + done + '</b>/' + total + '<i>已学课时</i></span>' +
            '<span><b>' + (timeText || '0 分钟') + '</b><i>累计学习</i></span>' +
            '<span><b>' + (lastLesson ? ('第 ' + last.replace('l', '') + ' 讲') : '—') + '</b><i>最近学习</i></span>' +
          '</div>' +

          (next
            ? '<div class="me-card__next">' +
                '<span class="me-card__next-k">' + (done ? '接着学' : '开始') + '</span>' +
                '<span class="me-card__next-t">第 ' + nextIdx + ' 讲 · ' + U.esc(next.title) + '</span>' +
                '<span class="me-card__next-d">' + U.esc(next.duration || '') + '</span>' +
                '<a class="btn btn--accent btn--sm" href="courses.html?lesson=' + next.id + '">' +
                  ICONS.play + '继续学习</a>' +
              '</div>'
            : '') +
        '</div>' +
        '<div class="me-card__side">' +
          '<a class="btn btn--sm" href="account.html">账户设置</a>' +
          '<a class="btn btn--sm' + (u.verified ? '' : ' btn--accent') + '" href="account.html#org">' +
            (u.verified ? '企业认证 · 已完成' : '企业认证') + '</a>' +
        '</div>';

      /* 头像上传 */
      var pick = U.q('.me-card__avatar', el);
      var input = U.q('.me-avatar-input', el);
      if (pick && input) {
        pick.addEventListener('click', function () { input.click(); });
        input.addEventListener('change', function () {
          var f = input.files && input.files[0];
          if (!f) return;
          if (f.size > 8 * 1024 * 1024) { toast('图片太大了，换一张小于 8MB 的'); return; }
          compressImage(f, 256, function (dataUrl) {
            Auth.updateProfile(u.name, dataUrl).then(function () {
              toast('头像已更新');
              memberHeroRerender();
              if (pageKey() === 'member') { renderSubnav(); }
            }).catch(function (e) { toast(e.message || '上传失败'); });
          });
        });
      }

      /* 改昵称 */
      var edit = U.q('.me-edit', el);
      if (edit) {
        edit.addEventListener('click', function () {
          var nameEl = U.q('.me-name-txt', el);
          var input2 = document.createElement('input');
          input2.className = 'me-name-input';
          input2.value = u.name || '';
          input2.maxLength = 20;
          nameEl.replaceWith(input2);
          edit.innerHTML = ICONS.check || ICONS.pencil;
          input2.focus();
          input2.select();

          function save() {
            var v = input2.value.trim();
            if (!v) { toast('昵称不能为空'); return; }
            Auth.updateProfile(v, u.avatar || '').then(function () {
              toast('昵称已更新');
              memberHeroRerender();
              if (pageKey() === 'member') { renderSubnav(); }
            }).catch(function (e) { toast(e.message || '保存失败'); });
          }

          edit.onclick = save;
          input2.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') save();
            if (e.key === 'Escape') memberHeroRerender();
          });
        });
      }
    },

    memberStats: function (el) { el.innerHTML = ''; },
    memberContinue: function (el) { el.innerHTML = ''; },

    memberLearning: function (el) {
      var u = Auth.user();
      if (!u) { el.innerHTML = ''; return; }
      var prog = Auth.progress(), s = mainSeries();
      var isMember = !!(u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));
      var last = Auth.lastLessonId ? Auth.lastLessonId() : '';

      el.className = "me-list";
      el.innerHTML = (s.lessons || []).map(function (l, i) {
        var playable = isMember || l.free;
        var doneNow = !!prog[l.id];
        return '<a class="me-row' + (doneNow ? ' is-done' : '') + (playable ? '' : ' is-locked') +
          (l.id === last ? ' is-last' : '') + '" href="courses.html?lesson=' + l.id + '">' +
          '<span class="me-row__no">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="me-row__t">' + U.esc(l.title) + '</span>' +
          '<span class="me-row__d">' + U.esc(l.duration || '') + '</span>' +
          '<span class="me-row__s' + (doneNow ? ' is-done' : (playable ? ' is-go' : '')) + '">' +
            (doneNow ? '已学完' : (playable ? (l.id === last ? '继续' : '去学习') : '会员')) +
          '</span>' +
        '</a>';
      }).join("");
    },


    memberBenefits: function (el) {
      var u = Auth.user();
      if (!u) { el.innerHTML = ''; return; }
      var isMember = !!(u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));
      var until = u.memberUntil ? U.md(u.memberUntil) : "";
      var daysLeft = 0;
      if (u.member && u.memberUntil) {
        var ms = new Date(u.memberUntil + "T00:00:00") - new Date(new Date().toISOString().slice(0, 10) + "T00:00:00");
        daysLeft = Math.max(0, Math.round(ms / 86400000));
      }

      el.className = "me-member";
      el.innerHTML =
        '<div class="me-member__l">' +
          '<span class="me-member__k">' + (isMember ? "会员有效" : "尚未开通") + '</span>' +
          '<b class="me-member__v">' + (isMember ? (until ? until + " 到期" : "长期有效") : "开通后解锁全部 16 节") + '</b>' +
          '<p class="me-member__d">' +
            (isMember
              ? (daysLeft > 0 ? '' : '已到期，续费后恢复完整观看')
              : '') +
          '</p>' +
        '</div>' +
        '<div class="me-member__r">' +
          (isMember ? '<a class="btn" href="arclight.html">续费与权益</a>'
                    : '<a class="btn btn--accent" href="arclight.html">开通ARC CORE</a>') +
        '</div>';
    },

    memberRights: function (el) {
      var u = Auth.user() || {};
      var isMember = !!(u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));

      var items = [
        ['16 门在线课程', isMember ? '已解锁' : '试看 3 分钟'],
        ['12 期月度课堂', isMember ? '每月 1 期' : '未开通'],
        ['4 次季度答疑', isMember ? '每季度 1 次' : '未开通'],
        ['1 场专属内训', isMember ? '1 场' : '未开通'],
        ['某云厂商额度', isMember ? '签约后到账' : '未开通']
      ];

      el.className = "me-rights";
      el.innerHTML =
        '<div class="me-rights__head">当前权益</div>' +
        '<ul class="me-rights__list">' +
          items.map(function (x) {
            return '<li><span>' + x[0] + '</span><b class="' + (isMember ? 'is-on' : '') + '">' + x[1] + '</b></li>';
          }).join("") +
        '</ul>' +
        '<p class="me-rights__foot">完整权益说明见 <a href="arclight.html">ARC CORE页</a>。</p>';
    },

    accountPanel: function (el) {
      var u = Auth.user();
      if (!u) { el.innerHTML = ''; return; }
      var phone = (u.phone || "").replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");

      el.className = "me-account";
      el.innerHTML =
        '<div class="me-account__row">' +
          '<span>登录手机号</span><b>' + U.esc(phone) + '</b>' +
        '</div>' +
        '<div class="me-account__row">' +
          '<span>昵称</span><b>' + U.esc(u.name) + '</b>' +
        '</div>' +
        '<div class="me-account__row">' +
          '<span>加入时间</span><b>' + U.md(u.joined) + '</b>' +
        '</div>' +
        '<div class="me-account__act">' +
          '<button class="btn" type="button" data-logout>退出登录</button>' +
          '<a class="btn" href="arclight.html">查看ARC CORE权益</a>' +
        '</div>';

      var out = U.q('[data-logout]', el);
      if (out) out.addEventListener('click', function () {
        Auth.logout();
        location.replace('index.html');
      });
    },

    /* 个人页重绘辅助 */
    _memberRerender: function () {},


    entitlementsPanel: function (el) { paintEntitlements(el); },
    passwordPanel: function (el) { paintPassword(el); },
    orgPanel: function (el) { paintOrg(el); }
  };


  /* 重绘指定渲染键（企业认证 / 下发子账号后局部刷新） */
  function repaint() {
    Array.prototype.slice.call(arguments).forEach(function (key) {
      U.qa('[data-render="' + key + '"]').forEach(function (n) { if (R[key]) R[key](n); });
    });
  }
  /* 页面切换用另一段闭包，这里把重绘能力暴露出去 */
  window.__feRepaint = repaint;

  /* 带登录态调用 /api/* */
  function apiAuth(path, payload, method) {
    var tk = (function () { try { return localStorage.getItem('fe_token') || ''; } catch (e) { return ''; } })();
    return fetch((DATA.apiBase || '/api') + path, {
      method: method || 'POST',
      headers: tk ? { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }
                  : { 'Content-Type': 'application/json' },
      body: payload ? JSON.stringify(payload) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return { ok: false, msg: '服务异常' }; });
    });
  }

  /* ---------------- ARC CORE权益与预约 ---------------- */
  var ENT_HINT = {
    checkup: '全年唯一一次线下，访谈 60 分钟 + 会诊 30 分钟',
    qa: '每季度一场线上答疑会，问题会前提交',
    training: '一场专属线上内训，按你们场景定制'
  };

  function paintEntitlements(el, retried) {
    var u = Auth.user();
    el.className = 'card';

    /* 会话还没回来：先等一下，就绪后自己重画，避免一直停在「去登录」 */
    if (!u && !retried) {
      el.innerHTML = '<p class="card__d" style="margin:0">正在确认登录状态…</p>';
      Auth.ready().then(function () {
        paintEntitlements(el, true);
      }).catch(function () {
        paintEntitlements(el, true);
      });
      return;
    }

    if (!u) {
      el.innerHTML = '<div class="card__t">登录后查看ARC CORE权益</div>' +
        '<p class="card__d" style="margin:8px 0 16px">用手机号登录后，这里会显示你的三项权益与剩余次数。</p>' +
        '<a class="btn btn--accent" href="login.html">去登录</a>';
      return;
    }
    if (u.isSub) {
      el.innerHTML = '<div class="card__t">子账号不单独持有权益</div>' +
        '<p class="card__d" style="margin:8px 0 0">权益由主账号「' + U.esc(u.ownerName || '—') + '」统一安排。</p>';
      return;
    }
    if (!u.member) {
      el.innerHTML = '<div class="card__no">Locked</div>' +
        '<div class="card__t">开通ARC CORE后可预约</div>' +
        '<p class="card__d" style="margin:8px 0 16px">体检、季度答疑会与专属内训都包含在ARC CORE里，开通后在这里直接预约。</p>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn--accent" href="arclight.html">了解ARC CORE</a>' +
        '<a class="btn" href="contact.html">先聊聊</a></div>';
      return;
    }

    el.innerHTML = '<p class="card__d" style="margin:0" id="entLoading">正在读取权益…</p>';

    apiAuth('/entitlements', null, 'GET').then(function (r) {
      if (!r.ok) {
        U.q('#entLoading', el).textContent = r.msg || '读取失败';
        return;
      }
      renderEntitlements(el, r);
    }).catch(function () {
      var l = U.q('#entLoading', el); if (l) l.textContent = '网络异常，请刷新重试';
    });
  }

  function renderEntitlements(el, r) {
    var until = r.until || '';
    var booked = {};
    (r.bookings || []).forEach(function (b) { booked[b.kind] = b; });

    var cards = (r.items || []).map(function (it) {
      var pct = it.total ? Math.round((it.used / it.total) * 100) : 0;
      var done = it.left <= 0;
      var bk = booked[it.kind];
      return '<div class="ent-card' + (done ? ' is-done' : '') + '">' +
        '<div class="ent-top"><b>' + U.esc(it.label) + '</b>' +
          '<span class="ent-num">' + it.left + ' / ' + it.total + ' ' + U.esc(it.unit) + '</span></div>' +
        '<div class="ent-bar"><i style="width:' + pct + '%"></i></div>' +
        '<p class="ent-hint">' + U.esc(ENT_HINT[it.kind] || it.dur) + '</p>' +
        (bk ? '<p class="ent-booked">已预约：' + U.esc(bk.slot_at) + '</p>' : '') +
        '<div class="ent-act">' +
          (done
            ? '<span class="ent-used">本年度已用完</span>'
            : '<button class="btn btn--accent btn--sm" data-book="' + it.kind + '">' +
              (bk ? '改约' : '预约') + '</button>') +
          (bk ? '<button class="btn btn--sm" data-cancel="' + bk.id + '">取消</button>' : '') +
        '</div>' +
      '</div>';
    }).join('');

    el.className = '';
    el.innerHTML =
      '<div class="card"><div class="card__no">Arclight Rights</div>' +
        '<div class="card__t">你的三项权益</div>' +
        '<p class="card__d" style="margin:6px 0 0">会员有效期至 <b>' + U.esc(until || '—') + '</b></p>' +
      '</div>' +
      '<div class="ent-grid" style="margin-top:16px">' + cards + '</div>';

    U.qa('[data-book]', el).forEach(function (btn) {
      btn.addEventListener('click', function () { openBooking(el, btn.dataset.book, r); });
    });
    U.qa('[data-cancel]', el).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!confirm('取消这条预约？权益次数会退回。')) return;
        apiAuth('/book/cancel', { id: Number(btn.dataset.cancel) }).then(function (res) {
          if (!res.ok) { toast(res.msg || '取消失败'); return; }
          toast('已取消');
          repaint('entitlementsPanel');
        });
      });
    });
  }

  function openBooking(el, kind, r) {
    var layer = document.createElement('div');
    layer.className = 'bk-layer';
    layer.innerHTML = '<div class="bk-panel"><div class="bk-head"><b>选择时段</b>' +
      '<button class="bk-x" type="button" aria-label="关闭">×</button></div>' +
      '<div class="bk-body"><p class="card__d" style="margin:0">正在读取可选时段…</p></div></div>';
    document.body.appendChild(layer);

    function close() { layer.remove(); }
    layer.addEventListener('click', function (e) { if (e.target === layer) close(); });
    U.q('.bk-x', layer).addEventListener('click', close);

    apiAuth('/slots?kind=' + encodeURIComponent(kind), null, 'GET').then(function (res) {
      var body = U.q('.bk-body', layer);
      if (!res.ok) { body.innerHTML = '<p class="card__d">' + U.esc(res.msg || '读取失败') + '</p>'; return; }
      var slots = (res.slots || []).filter(function (x) { return !x.full; });
      if (!slots.length) {
        body.innerHTML = '<p class="card__d">近期没有可约时段，请联系对接人安排。</p>';
        return;
      }
      var groups = {};
      slots.forEach(function (x) {
        var d = x.at.slice(0, 10);
        (groups[d] = groups[d] || []).push(x);
      });
      body.innerHTML = '<p class="card__d" style="margin:0 0 12px">' + U.esc(res.label || '') + '</p>' +
        Object.keys(groups).slice(0, 14).map(function (d) {
          return '<div class="bk-day"><span class="bk-date">' + d.slice(5).replace('-', ' / ') + '</span>' +
            '<div class="bk-slots">' + groups[d].map(function (x) {
              var left = x.cap - x.booked;
              return '<button class="bk-slot" data-at="' + x.at + '">' + x.at.slice(11) +
                '<i>' + (x.cap > 1 ? '剩 ' + left : '可约') + '</i></button>';
            }).join('') + '</div></div>';
        }).join('');

      U.qa('[data-at]', layer).forEach(function (b) {
        b.addEventListener('click', function () {
          b.disabled = true;
          apiAuth('/book', { kind: kind, slot: b.dataset.at }).then(function (rr) {
            b.disabled = false;
            if (!rr.ok) { toast(rr.msg || '预约失败'); return; }
            toast(rr.msg || '已预约');
            close();
            repaint('entitlementsPanel');
          });
        });
      });
    }).catch(function () {
      U.q('.bk-body', layer).innerHTML = '<p class="card__d">网络异常，请稍后再试</p>';
    });
  }

  /* ---------------- 登录密码 ---------------- */
  function paintPassword(el, retry) {
    var u = Auth.user();
    el.className = 'card';
    if (!u) {
      /* 登录态可能还在从缓存恢复，稍后重试几次 */
      el.innerHTML = '<div class="card__t">正在读取账号…</div>';
      if (!retry || retry < 4) {
        setTimeout(function () { paintPassword(el, (retry || 0) + 1); }, 700);
      } else {
        el.innerHTML = '<div class="card__t">登录后可以修改密码</div>' +
          '<p class="card__d" style="margin:8px 0 18px">用手机号登录后再回来。</p>' +
          '<a class="btn btn--accent" href="login.html">去登录</a>';
      }
      return;
    }
    el.innerHTML =
      '<div class="card__no">Security</div>' +
      '<div class="card__t">修改登录密码</div>' +
      '<p class="card__d" style="margin:8px 0 18px">修改后其它设备会被强制下线，当前设备保持登录。</p>' +
      '<form id="pwdForm" class="form" style="max-width:460px" novalidate>' +
        '<div class="field"><label for="p-old">当前密码</label><input id="p-old" name="old" type="password" autocomplete="current-password" placeholder="输入现在的密码"></div>' +
        '<div class="field"><label for="p-new">新密码</label><input id="p-new" name="new" type="password" autocomplete="new-password" placeholder="至少 8 位"></div>' +
        '<div class="field"><label for="p-new2">确认新密码</label><input id="p-new2" name="new2" type="password" autocomplete="new-password" placeholder="再输入一次"></div>' +
        '<button class="btn btn--accent" type="submit">保存新密码</button>' +
      '</form>';

    var f = U.q('#pwdForm', el);
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = U.q('[name="old"]', f).value;
      var n1 = U.q('[name="new"]', f).value;
      var n2 = U.q('[name="new2"]', f).value;
      if (!o) { toast('请输入当前密码'); return; }
      if (n1.length < 8) { toast('新密码至少 8 位'); return; }
      if (n1 !== n2) { toast('两次输入的新密码不一致'); return; }
      var btn = U.q('button', f);
      btn.disabled = true; btn.textContent = '保存中…';
      apiAuth('/password', { old: o, new: n1 }).then(function (r) {
        btn.disabled = false; btn.textContent = '保存新密码';
        if (!r.ok) { toast(r.msg || '修改失败'); return; }
        toast('密码已更新');
        f.reset();
      }).catch(function () {
        btn.disabled = false; btn.textContent = '保存新密码';
        toast('网络异常，请稍后再试');
      });
    });
  }


  /* ------------------------------------------------ 企业认证 + 子账号管理 */
  function paintOrg(el) {
    var u = Auth.user();
    var E = DATA.enterprise || { seats: 10, steps: [], rights: [], lead: "", note: "" };
    var seats = E.seats || 10;

    if (!u) {
      el.className = "card";
      el.innerHTML =
        '<div class="card__no">Enterprise</div>' +
        '<div class="card__t">登录后管理企业子账号</div>' +
        '<p class="card__d" style="margin:8px 0 20px">开通ARC CORE并完成企业认证后，可为团队成员下发 ' + seats + ' 个子账号。</p>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn--accent" href="login.html">手机号登录</a><a class="btn" href="register.html">注册</a></div>';
      return;
    }

    /* 子账号：只读 */
    if (u.isSub) {
      el.className = "card";
      el.innerHTML = '<div class="card__no">Team</div>' +
        '<div class="card__t">你是团队子账号</div>' +
        '<p class="card__d" style="margin:8px 0 0">所属主账号：' + U.esc(u.ownerName || '—') +
        '。会员权益由主账号统一开通，如需调整请联系主账号。</p>';
      return;
    }

    /* 第 1 关：未开通ARC CORE */
    if (!u.member) {
      el.className = "card";
      el.innerHTML =
        '<div class="card__no">Enterprise · Locked</div>' +
        '<div class="card__t">子账号需先开通ARC CORE</div>' +
        '<p class="card__d" style="margin:8px 0 18px">企业子账号是ARC CORE的团队功能：先开通ARC CORE，完成企业认证后即可下发 ' + seats + ' 个子账号，成员权益与主账号一致。</p>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap">' +
          '<a class="btn btn--accent" href="arclight.html">了解ARC CORE</a>' +
          '<a class="btn" href="register.html">开通会员</a>' +
        '</div>';
      return;
    }

    /* 第 2 关：会员已开通，但未做企业认证 */
    if (!u.verified) {
      el.className = "cert";
      el.innerHTML =
        '<div class="cert__t">企业认证</div>' +
        '<p class="lead" style="margin:12px 0 22px;font-size:15px;max-width:64ch">' + U.esc(E.lead || '') + '</p>' +
        '<div class="steps">' + (E.steps || []).map(function (x) {
          return '<div class="step"><span class="step__no">' + U.esc(x.no) + '</span>' +
            '<div class="step__t">' + U.esc(x.t) + '</div><div class="step__d">' + U.esc(x.d) + '</div></div>';
        }).join('') + '</div>' +
        '<form id="certForm" class="form" style="margin-top:24px;max-width:520px" novalidate>' +
          '<div class="field"><label for="c-co">企业名称</label><input id="c-co" name="company" placeholder="营业执照上的完整名称" autocomplete="organization"></div>' +
          '<div class="field"><label for="c-code">统一社会信用代码</label><input id="c-code" name="code" placeholder="18 位统一社会信用代码" autocomplete="off"></div>' +
          '<p class="form__note">' + U.esc(E.note || '') + '</p>' +
          '<button class="btn btn--accent btn--lg" type="submit">提交认证 · 开通 ' + seats + ' 个席位</button>' +
        '</form>';

      var cf = U.q('#certForm', el);
      if (cf) {
        cf.addEventListener('submit', function (e) {
          e.preventDefault();
          var co = U.q('[name="company"]', cf).value.trim();
          var code = U.q('[name="code"]', cf).value.trim();
          if (co.length < 2) { toast('请填写企业名称'); return; }
          if (code.length !== 18) { toast('统一社会信用代码应为 18 位'); return; }
          var btn = U.q('button', cf);
          btn.disabled = true; btn.textContent = '提交中…';
          apiAuth('/certify', { company: co, code: code }).then(function (r) {
            btn.disabled = false; btn.textContent = '提交认证';
            if (!r.ok) { toast(r.msg || '认证失败'); return; }
            if (r.user) Auth.mergeUser(r.user);
            toast('企业认证已通过');
            repaint('orgPanel', 'accountPanel', 'memberHero');
          }).catch(function () {
            btn.disabled = false; btn.textContent = '提交认证';
            toast('网络异常，请稍后再试');
          });
        });
      }
      return;
    }

    /* 第 3 关：已认证，可管理 */
    el.className = "";
    el.innerHTML = '<div class="card"><div class="card__no">Seats</div>' +
      '<div class="card__t">团队子账号</div>' +
      '<p class="card__d" style="margin:8px 0 0" id="teamHint">正在读取…</p></div>';

    apiAuth('/team', null, 'GET').then(function (r) {
      if (!r || !r.ok) {
        var h = U.q('#teamHint', el); if (h) h.textContent = (r && r.msg) || '读取失败';
        return;
      }
      if (r.canManage === false) {
        var reason = r.reason === 'member' ? '开通ARC CORE后才能下发子账号'
          : (r.reason === 'verify' ? '请先完成企业认证' : '当前账号无法管理子账号');
        el.innerHTML = '<div class="card"><div class="card__t">子账号暂不可用</div>' +
          '<p class="card__d" style="margin:8px 0 0">' + U.esc(reason) + '</p></div>';
        return;
      }
      renderTeam(el, r.subs || [], seats, E);
    }).catch(function () {
      var h2 = U.q('#teamHint', el); if (h2) h2.textContent = '读取失败，请刷新页面';
    });
  }

  function renderTeam(el, subs, seats, E) {
    var used = subs.length;
    var total = seats;
    var seatHTML = "";
    for (var i = 0; i < total; i++) {
      var s = subs[i];
      seatHTML += '<div class="seat' + (s ? ' is-used' : '') + '" title="' + (s ? U.esc(s.name) : '空闲席位') + '">' +
        '<span>' + String(i + 1).padStart(2, '0') + '</span></div>';
    }

    el.innerHTML =
      '<div class="card">' +
        '<div class="card__no">Team Seats</div>' +
        '<div class="card__t">团队子账号 · 已用 ' + used + ' / ' + total + '</div>' +
        '<div class="seats" style="margin-top:16px">' + seatHTML + '</div>' +
        '<p class="mono muted" style="margin-top:14px;font-size:12.5px">子账号用手机号 + 密码登录，学习进度各自独立，会员权益跟随主账号。</p>' +
      '</div>' +
      '<div class="grid g-2" style="margin-top:20px">' +
        '<div class="card"><div class="card__no">Invite</div><div class="card__t">新增子账号</div>' +
          '<form id="subForm" class="form" style="margin-top:14px" novalidate>' +
            '<div class="field"><label for="s-name">成员姓名</label><input id="s-name" name="name" placeholder="张三" autocomplete="off"></div>' +
            '<div class="field"><label for="s-phone">手机号（登录账号）</label><input id="s-phone" name="phone" inputmode="numeric" maxlength="11" placeholder="11 位手机号" autocomplete="off"></div>' +
            '<div class="field"><label for="s-pass">初始密码</label><input id="s-pass" name="pass" type="text" placeholder="至少 8 位，可稍后重置"></div>' +
            '<button class="btn btn--accent" type="submit">创建子账号</button>' +
          '</form></div>' +
        '<div class="card"><div class="card__no">Rights</div><div class="card__t">子账号权益</div>' +
          '<ul class="terms" style="border:none;padding:0;background:none;margin-top:10px">' +
            (E.rights || []).map(function (x) { return '<li>' + U.esc(x) + '</li>'; }).join('') +
          '</ul></div>' +
      '</div>' +
      '<div style="margin-top:26px">' +
        '<div class="eyebrow" style="margin-bottom:14px">已下发的子账号</div>' +
        (subs.length
          ? '<div class="orgs" style="display:flex;flex-direction:column;gap:12px">' + subs.map(function (s) {
              var on = Number(s.status) !== 0;
              var mask = (s.phone || '').replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
              return '<div class="org" data-id="' + s.id + '" style="align-items:center">' +
                '<div class="org__i">' + U.esc((s.name || 'U').slice(0, 1)) + '</div>' +
                '<div class="org__t" style="flex:1">' + U.esc(s.name) +
                  '<small>' + U.esc(mask) + ' · ' + (on ? '正常' : '已停用') + ' · 加入于 ' + U.esc(s.created || '—') + '</small>' +
                '</div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                  '<button class="btn btn--sm" data-act="toggle" data-id="' + s.id + '" data-on="' + (on ? 1 : 0) + '">' + (on ? '停用' : '启用') + '</button>' +
                  '<button class="btn btn--sm" data-act="reset" data-id="' + s.id + '">重置密码</button>' +
                  '<button class="btn btn--sm" data-act="remove" data-id="' + s.id + '">删除</button>' +
                '</div>' +
              '</div>';
            }).join('') + '</div>'
          : '<p class="empty">还没有子账号。用左侧表单创建第一个。</p>') +
      '</div>';

    var f = U.q('#subForm', el);
    if (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = U.q('[name="name"]', f).value.trim();
        var phone = U.q('[name="phone"]', f).value.trim();
        var pass = U.q('[name="pass"]', f).value;
        if (!name) { toast('请填写成员姓名'); return; }
        if (!PHONE_RE.test(phone)) { toast('请填写 11 位手机号'); return; }
        if (pass.length < 8) { toast('初始密码至少 8 位'); return; }
        var btn = U.q('button', f);
        btn.disabled = true; btn.textContent = '创建中…';
        apiAuth('/team', { name: name, phone: phone, pass: pass }).then(function (r) {
          btn.disabled = false; btn.textContent = '创建子账号';
          if (!r.ok) { toast(r.msg || '创建失败'); return; }
          toast('子账号已创建');
          repaint('orgPanel');
        }).catch(function () {
          btn.disabled = false; btn.textContent = '创建子账号';
          toast('网络异常，请稍后再试');
        });
      });
    }

    U.qa('[data-act]', el).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = Number(b.dataset.id);
        var act = b.dataset.act;
        if (act === 'toggle') {
          var on = Number(b.dataset.on) === 1;
          apiAuth('/team/status', { id: id, status: on ? 0 : 1 }).then(function (r) {
            if (!r.ok) { toast(r.msg || '操作失败'); return; }
            toast(on ? '已停用' : '已启用');
            repaint('orgPanel');
          });
        } else if (act === 'reset') {
          var np = prompt('输入新的密码（至少 8 位）');
          if (!np) return;
          if (np.length < 8) { toast('密码至少 8 位'); return; }
          apiAuth('/team/reset', { id: id, pass: np }).then(function (r) {
            if (!r.ok) { toast(r.msg || '重置失败'); return; }
            toast('密码已重置');
          });
        } else if (act === 'remove') {
          if (!confirm('删除后该成员将无法登录，学习记录一并清除。确定删除？')) return;
          apiAuth('/team/remove', { id: id }).then(function (r) {
            if (!r.ok) { toast(r.msg || '删除失败'); return; }
            toast('已删除');
            repaint('orgPanel');
          });
        }
      });
    });
  }

  /* ------------------------------------------------------------ 联系表单 */
  function initLead() {
    var f = U.q("#leadForm"); if (!f) return;

    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (U.q('[name="name"]', f).value || "").trim();
      var phone = (U.q('[name="phone"]', f).value || "").trim();
      var need = (U.q('[name="need"]', f).value || "").trim();
      if (!name) { toast("请填写称呼"); return; }
      if (!PHONE_RE.test(phone)) { toast("请填写 11 位有效手机号"); return; }
      if (!need) { toast("请简单描述你的需求"); return; }
      f.outerHTML = '<div class="form-ok">' +
        '<b>已收到，' + U.esc(name) + '</b>' +
        '<p class="muted" style="margin-top:10px">我们会在 1 个工作日内通过 ' + U.esc(phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2")) + ' 与你联系。急事可直接致电或加微信，见左侧联系方式。</p>' +
        '<p class="mono" style="color:var(--cyan);margin-top:12px;font-size:12.5px">ARCLIGHT · 已进入跟进队列</p>' +
      '</div>';
      toast("提交成功，我们会尽快联系你");
    });
  }

  /* ------------------------------------------------------- 手机号登录 / 注册 */
  function initAuth() {
    var page = pageKey();
    if (page !== "login" && page !== "register") return;
    /* 已登录还点「登录 / 注册」：直接回会员中心 */
    if (Auth.user()) { location.replace("member.html"); return; }

    var f = U.q("#authForm"); if (!f) return;

    var capImg = U.q("#capImg", f);
    function refreshCap() {
      if (!capImg) return;
      capImg.hidden = false;
      apiCall("/captcha.php?t=" + Date.now()).then(function (j) {
        A_CAPTCHA_ID = j.id || "";
        capImg.src = j.svg;
      }).catch(function () {
        capImg.hidden = true;   /* 拿不到就隐藏，不显示破图 */
      });
    }
    if (capImg) {
      capImg.addEventListener("error", function () { capImg.hidden = true; });
      capImg.addEventListener("click", refreshCap);
      refreshCap();
    }

    function val(n) { var i = f.querySelector('[name="' + n + '"]'); return i ? i.value.trim() : ""; }
    var btn = f.querySelector('button[type="submit"]');
    var btnTxt = btn ? btn.textContent : "";

    function busy(on) {
      if (!btn) return;
      btn.disabled = on;
      btn.textContent = on ? "处理中…" : btnTxt;
    }

    /* 内测演示提示 */
    if (Auth.demo() && !document.getElementById("demoTip")) {
      var tip0 = document.createElement("p");
      tip0.id = "demoTip";
      tip0.className = "demo-tip";
      tip0.textContent = "内测演示模式 · 账号只保存在这台设备的浏览器里，正式上线后需重新注册";
      f.parentNode.insertBefore(tip0, f);
    }

    f.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!Auth.online() && !Auth.demo()) {
        toast("注册登录需在正式站点使用（当前为预览环境）");
        return;
      }
      if (Auth.demo()) {
        var tip = document.getElementById("demoTip");
        if (tip) tip.hidden = false;
      }

      var name = val("name"), phone = val("phone"), pass = val("pass"), captcha = val("captcha");
      if (page === "register" && !name) { toast("请填写你的称呼"); return; }
      if (!PHONE_RE.test(phone)) { toast("请填写 11 位有效手机号（门户账号即ARC CORE账号）"); return; }
      if (pass.length < 8) { toast("密码至少 8 位"); return; }
      if (captcha.length !== 4) { toast("请填写 4 位验证码"); return; }

      busy(true);
      var p = page === "register"
        ? Auth.register(name, phone, pass, captcha)
        : Auth.login(phone, pass);

      p.then(function () {
        toast(page === "register" ? "注册成功，欢迎加入ARC CORE" : "登录成功");
        setTimeout(function () { location.href = "member.html"; }, 520);
      }).catch(function (err) {
        busy(false);
        refreshCap();
        toast((err && err.message) || "提交失败，请重试");
      });
    });
  }

  /* ------------------------------------------------------------ 课程播放 */
  function initCourse() {
    var page = pageKey();
    if (page !== "courses" && page !== "course") return;
    var box = U.q('[data-render="player"]');
    if (!box) return;
    var v = U.q("video", box);
    if (!v || !v.getAttribute("src")) return;
    var id = box.dataset.lesson;
    v.addEventListener("ended", function () {
      if (!Auth.user()) return;
      Auth.markDone(id);
      toast("已完成本节 · 进度已记录");
      repaint("lessonList", "progressBar", "memberLearning", "memberStats");
    });
  }

  /* ------------------------------------------------------------ 滚动揭示 */
  function initReveal() {
    U.qa("[data-stagger]").forEach(function (n) { n.classList.add("stagger"); });
    var list = U.qa(".reveal, .reveal--mask, .reveal--up, .reveal--zoom, .reveal--left, .reveal--right, .reveal--blur, .stagger");
    if (!("IntersectionObserver" in window)) {
      list.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    list.forEach(function (n) { io.observe(n); });
  }

  /* ARC CORE开屏动画统一由 assets/media/arclight-logo.mp4 承担（见 arclight.html 内联脚本）；
     旧的 SVG 线条 intro 已整段移除，不再叠加。 */


  /* ------------------------------------------------------------ 视差层
     design.md 的视差模式：只改 transform（translate3d），不改 top/margin/height；
     量小（BLOG 长文页）且 prefers-reduced-motion 时完全关闭。 */
  var PARALLAX = [];
  function initParallax() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    PARALLAX = U.qa("[data-parallax]").map(function (n) {
      return { el: n, rate: parseFloat(n.dataset.parallax) || 0.15 };
    });
  }
  function runParallax() {
    if (!PARALLAX.length) return;
    var vh = window.innerHeight || 1;
    PARALLAX.forEach(function (p) {
      var r = p.el.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) return;
      var mid = r.top + r.height / 2 - vh / 2;   /* 相对视口中心的位移 */
      var max = r.height * 0.09;
      var y = Math.max(-max, Math.min(max, -mid * p.rate));
      p.el.style.setProperty("--py", y.toFixed(2) + "px");
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var nav = U.q("#nav"), y = window.scrollY || window.pageYOffset || 0;
      if (nav) nav.classList.toggle("is-stuck", y > 24);
      runParallax();
      ticking = false;
    });
  }

  /* ------------------------------------------------------------ 启动 */
  function boot() {
    var page = pageKey();

    /* 会员中心必须知道登录态才能渲染；其他页面先渲染，会话到了再补 */
    if (page === "member" || page === "account") {
      /* 先把壳画出来（骨架屏），会话回来再重绘，避免整页空白 */
      paint();
      Auth.ready().then(function () {
        if (page === "member") memberHeroRerender();
        if (page === "account") accountRerender();
        syncStaticNav();
      bindBookCta();
        renderNav();
        renderSubnav();   /* 个人页/账户页属于ARC CORE子站，头像在顶栏 */
      }).catch(function () {});
      return;
    }

    paint();
    bindBookCta();                 /* 先用当前缓存状态设定一次 */
    Auth.ready().then(function () {
      bindBookCta();               /* 会话回来后按真实会员状态修正 */
      if (window.__feRepaint) {
        try {
          /* 会话回来后要重绘：否则会员看到的仍是未登录时的锁定态 */
          /* 导航与顶栏也必须重绘，否则登录后仍显示「登录」 */
          syncStaticNav();
          renderNav();
          renderSubnav();
          window.__feRepaint("orgPanel", "memberStats", "memberLearning", "player", "lessonList", "progressBar", "memberBenefits");
        } catch (e) {}
      }
    }).catch(function () {});
  }

  function paint() {
    syncStaticNav();
    renderNav();
    renderSubnav();
    renderFoot();

    U.qa("[data-render]").forEach(function (el) {
      var f = R[el.dataset.render];
      if (f) { try { f(el); } catch (err) { if (window.console) console.warn("[render:" + el.dataset.render + "]", err); } }
    });

    initLead();
    initAuth();
    initCourse();
    initParallax();
    initReveal();
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* ============================================================================
   页面切换 · 青色幕布擦除（首页 ⇄ 内页 ⇄ 内页 统一）
   ============================================================================ */
(function () {
  var KEY = 'fe-wipe';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function curtain() {
    var el = document.querySelector('.page-wipe');
    if (!el) {
      el = document.createElement('div');
      el.className = 'page-wipe';
      el.setAttribute('aria-hidden', 'true');
      document.body.appendChild(el);
    }
    return el;
  }
  function read(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  /* 进入页面：若由擦除跳转而来，则把幕布揭开 */
  if (!reduce && read(KEY) === '1') {
    write(KEY, '0');
    var el = curtain();
    el.style.transition = 'none';
    el.style.transform = 'translateX(0)';
    void el.offsetWidth;
    requestAnimationFrame(function () {
      el.style.transition = 'transform .6s cubic-bezier(.72,0,.18,1)';
      el.style.transform = 'translateX(101%)';
    });
  }

  /* 离开页面：点击站内链接时先拉幕布，再跳转 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;
    if (a.host && a.host !== location.host) return;

    /* 同一个页面内只换参数（如课程 ?lesson=x）：原地渲染，不做整页跳转，也不放幕布 */
    var target;
    try { target = new URL(a.href, location.href); } catch (err) { target = null; }
    if (target && target.pathname === location.pathname) {
      /* 同页链接一律拦截：不跳转、不拉幕布。
         注意不能只在"参数不同"时拦截——连点第二下时参数已经相同，
         会漏到下面的普通跳转分支，幕布就又出来了。 */
      e.preventDefault();
      if (target.search && target.search !== location.search) {
        history.replaceState(null, '', target.pathname + target.search + target.hash);
        if (window.__feRepaint) window.__feRepaint('player', 'lessonList', 'progressBar', 'memberLearning', 'memberStats');
        var pl = document.querySelector('.player');
        if (pl) { try { pl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err2) { pl.scrollIntoView(); } }
      }
      return;
    }
    e.preventDefault();
    if (reduce) { location.href = href; return; }
    write(KEY, '1');
    var el = curtain();
    el.style.transition = 'none';
    el.style.transform = 'translateX(-101%)';
    void el.offsetWidth;
    requestAnimationFrame(function () {
      el.style.transition = 'transform .45s cubic-bezier(.72,0,.18,1)';
      el.style.transform = 'translateX(0)';
    });
    setTimeout(function () { location.href = href; }, 470);
  });
})();

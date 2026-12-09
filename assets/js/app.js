/* 占位注释 */
(function () {
  "use strict";

  var DATA = window.PLACEHOLDER || { meta: {}, series: [], benefits: [], services: [] };

  /* 占位注释 */
  var U = {
    /* 占位注释 */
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

  /* 占位注释 */
  var KEY = { user: "fe_user", acct: "fe_accounts", prog: "fe_progress" };
  var PHONE_RE = /^1[3-9]\d{9}$/;

  /* 占位注释 */
  var PREVIEW_SECONDS = 180;

  /* 占位注释 */
  var A_CAPTCHA_ID = '';

  function readJSON(k, def) {
    try { return JSON.parse(localStorage.getItem(k) || def); } catch (e) { return JSON.parse(def); }
  }

  /* 占位注释 */
  var API_BASE = (window.PLACEHOLDER && window.PLACEHOLDER.apiBase) || "/api";
  var AState = { user: null, progress: {}, ready: null, online: null, demo: false };

  /* 占位注释 */
  var DEMO_KEY = "fe_demo_users";
  function demoHost() {
    /* 占位注释 */
    if (window.PLACEHOLDER && window.PLACEHOLDER.apiBase) return false;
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
    /* 占位注释 */
    var tk = null;
    try { tk = localStorage.getItem("fe_token"); } catch (e) {}
    if (tk) opt.headers["Authorization"] = "Bearer " + tk;
    if (payload) {
      opt.body = JSON.stringify(payload);
      opt.headers["Content-Type"] = "application/json";
    }

    /* 占位注释 */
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
          var msg = (j && j.msg) || ("短文案占位，展示一行文字" + r.status + "）");
          var err = new Error(msg);
          err.status = r.status;
          throw err;
        }
        return j;
      });
    }, function () {
      var e2 = new Error("短文案占位，展示一行文字");
      e2.offline = true;
      throw e2;
    });
  }

  /* 占位注释 */
  function orgOverlay() { return readJSON("fe_org", "{}") || {}; }
  function mergeOrg(u) {
    /* 占位注释 */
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
    /* 占位注释 */
    ready: function () {
      if (!AState.ready) AState.ready = Auth._boot();
      return AState.ready;
    },
    _boot: function () {
      var once = function () { return apiCall("/me.php"); };
      return once().catch(function () {
        /* 占位注释 */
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

        /* 占位注释 */
        if (window.PLACEHOLDER && window.PLACEHOLDER.apiBase) {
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
      /* 占位注释 */
      if (window.PLACEHOLDER && window.PLACEHOLDER.apiBase) return true;
      return AState.online;
    },
    /* 占位注释 */
    pending: function () { return AState.online === null; },

    user: function () {
      if (AState.user) return AState.user;
      /* 占位注释 */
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
          return Promise.reject(new Error("短文案占位，展示一行文字"));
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
        if (!u0) return Promise.reject(new Error("短文案占位，展示一行文字"));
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
      /* 占位注释 */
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
      if (!u) return { ok: false, msg: "短语占位" };
      u.company = company;
      u.creditCode = code;
      u.verified = true;
      u.subs = u.subs || [];
      saveOrg(u);
      return { ok: true };
    },

    addSub: function (name, phone, dept) {
      var u = AState.user;
      if (!u) return { ok: false, msg: "要点占位" };
      if (!u.verified) return { ok: false, msg: "短文案占位，展示一行文字" };
      var seats = (DATA.enterprise && DATA.enterprise.seats) || 10;
      u.subs = u.subs || [];
      if (u.subs.length >= seats) return { ok: false, msg: "短文案占位，展示一行文字" + seats + "短语占位" };
      if (u.subs.some(function (s) { return s.phone === phone; })) return { ok: false, msg: "短文案占位，展示一行文字" };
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

    /* 占位注释 */
    /* 占位注释 */
    updateProfile: function (name, avatar) {
      return apiCall('/profile.php', 'POST', { name: name, avatar: avatar || '' })
        .then(function (j) {
          AState.user = mergeOrg(j.user);
          try { localStorage.setItem('fe_user_cache', JSON.stringify(j.user)); } catch (e) {}
          return { ok: true, user: AState.user };
        });
    },

    /* 占位注释 */
    mergeUser: function (u) {
      if (!u) return;
      AState.user = mergeOrg(u);
      try { localStorage.setItem('fe_user_cache', JSON.stringify(u)); } catch (e) {}
    },

    /* 占位注释 */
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


  /* 占位注释 */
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

  /* 占位注释 */
  document.addEventListener('me:refresh', function () {
    if (pageKey() === 'member') memberHeroRerender();
  });

  /* 占位注释 */
  function accountRerender() {
    if (pageKey() !== "account") return;
    /* 占位注释 */
    if (!Auth.user()) { location.replace("login.html"); return; }
    ["accountPanel", "memberBenefits", "orgPanel"].forEach(function (k) {
      var el = U.q('[data-render="' + k + '"]');
      var f = R[k];
      if (el && f) { try { f(el); } catch (e) {} }
    });
    U.qa(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* 占位注释 */
  function memberHeroRerender() {
    if (pageKey() !== "member") return;
    ["memberHero", "memberStats", "memberContinue", "progressBar", "memberLearning", "memberBenefits", "memberRights", "accountPanel"].forEach(function (k) {
      var el = U.q('[data-render="' + k + '"]');
      var f = R[k];
      if (el && f) { try { f(el); } catch (e) {} }
    });
    /* 占位注释 */
    U.qa(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* 占位注释 */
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

  /* 占位注释 */
  function loadSignedVideo(el, lessonId, wantPreview) {
    var v = el.querySelector('video');
    if (!v) return;

    apiCall('/video?lesson=' + encodeURIComponent(lessonId)).then(function (j) {
      if (!j || !j.url) throw new Error('短语占位');
      /* 占位注释 */
      var cur = el.querySelector('video');
      if (!cur) return;
      /* 占位注释 */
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
          '<h3 class="h-md" style="margin-top:14px">' + (err && err.status === 401 ? '说明占位' : '短文案占位，展示一行文字') + '</h3>' +
          '<p class="muted" style="margin:10px 0 20px;font-size:14.5px">' +
            (err && err.status === 401 ? '短文案占位，展示一行文字' : '短文案占位，展示一行文字') +
          '</p>' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '</div>';
    });
  }

  /* 占位注释 */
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

    /* 占位注释 */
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

  /* 占位注释 */
  function allLessons() {
    var out = [];
    (DATA.series || []).forEach(function (s) { (s.lessons || []).forEach(function (l) { out.push({ s: s, l: l }); }); });
    return out;
  }
  function lessonTotal() { return allLessons().length; }
  function findSeries(id) { return (DATA.series || []).filter(function (s) { return s.id === id; })[0]; }
  function mainSeries() { return (DATA.series || [])[0]; }

  /* 占位注释 */
  function seedOf(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
  function doneCountOf(sub) {
    var total = lessonTotal() || 16;
    return seedOf(sub.phone || sub.name || "x") % (total + 1);
  }

  /* 占位注释 */
  var ARC_PAGES = ["arclight", "courses", "member", "account"];
  function pageKey() { return (document.body.dataset.page || "").split("-")[0]; }
  function activeMain(page) {
    if (ARC_PAGES.indexOf(page) >= 0 || page === "login" || page === "register" || page === "product" || page === "build") return "product";
    if (page === "home") return "home";
    return page;
  }

  /* 占位注释 */
  function syncStaticNav() {
    var a = document.querySelector('.nav .nav-login');
    if (!a) return;
    var u = Auth.user();
    var ORIGIN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    if (u) {
      a.setAttribute('href', 'member.html');
      a.setAttribute('aria-label', '说明占位');
      a.setAttribute('title', u.name || '短语占位');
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
      a.setAttribute('aria-label', '短文案占位，展示一行文字');
      a.setAttribute('title', '短文案占位，展示一行文字');
      a.classList.remove('is-in');
      if (!a.querySelector('svg')) a.innerHTML = ORIGIN_SVG;
    }
  }

  /* 占位注释 */

  /* 占位注释 */
  function bindBookCta() {
    var u = Auth.user();
    var isMember = !!(u && u.member);
    var href = isMember ? 'account.html#rights' : 'arclight.html';
    U.qa('[data-book-cta]').forEach(function (a) {
      a.setAttribute('href', href);
      if (isMember) a.setAttribute('title', '短文案占位，展示一行文字');
    });
  }

  function navAccount(u) {
    if (!u) {
      return '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + ICONS.user + '</a>';
    }

    var isMember = !!(u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));
    var s = mainSeries(), prog = Auth.progress();
    var total = (s.lessons || []).length;
    var done = (s.lessons || []).filter(function (l) { return prog[l.id]; }).length;
    var pct = total ? Math.round(done / total * 100) : 0;

    var mins = Math.round((Number(u.seconds) || 0) / 60);
    var timeText = mins >= 60 ? (Math.floor(mins / 60) + "要点占位" + (mins % 60) + "要点占位") : (mins + "说明占位");

    var face = u.avatar
      ? '<img class="nav-me__img" src="' + U.esc(u.avatar) + '" alt="">'
      : '<span class="nav-me__txt">' + U.esc((u.name || "U").slice(0, 1)) + '</span>';

    return '<div class="nav-me nav__acct--me" data-me>' +
      '<a class="nav-me__btn' + (isMember ? " is-member" : "") + '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        face +
      '</a>' +
      '<div class="nav-me__panel" role="menu">' +
        '<div class="nav-me__head">' +
          '<span class="nav-me__avatar">' + face + '</span>' +
          '<div class="nav-me__id">' +
            '<b class="nav-me__name">' + U.esc(u.name) + (isMember ? '<i class="nav-me__vip' + (u.verified ? ' nav-me__vip--org' : '') + '" title="' + (u.verified ? '说明占位' : 'PRODUCT-A') + '">V</i>' : '') + '</b>' +
            '<span class="nav-me__badge' + (isMember ? " is-on" : "") + '">' + (isMember ? "PRODUCT-A" : "说明占位") + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="nav-me__data">' +
          '<div><b>' + done + '/' + total + '中等长度文案占位，用于展示两行以内的排版效果' +
          '<div><b>' + pct + '中等长度文案占位，用于展示两行以内的排版效果' +
          '<div><b>' + U.esc(timeText) + '中等长度文案占位，用于展示两行以内的排版效果' +
        '</div>' +
        '<div class="nav-me__links">' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '</div>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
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

    /* 占位注释 */
    if (btn && btn.tagName === 'BUTTON') {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(!me.classList.contains('is-open'));
      });
    }

    /* 占位注释 */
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
      Auth.logout();               /* 占位注释 */
      location.replace('index.html');
    });
  }

  function renderNav() {
    var host = U.q("#nav"); if (!host) return;
    var page = pageKey();
    /* 占位注释 */
    if (ARC_PAGES.indexOf(page) >= 0) { host.remove(); return; }
    var cur = activeMain(page);
    var u = Auth.user();
    var m = DATA.meta || {};

    host.className = "nav";
    host.innerHTML =
      '<div class="wrap nav__in">' +
        '<a class="nav__brand" href="index.html">' +
          '<i class="logo-mark" aria-hidden="true"></i>' +
          '<span class="nav__brand-t"><b>' + U.esc(m.company || "PLACEHOLDER") + '</b></span>' +
        '</a>' +
        '<span class="nav-slogan">Placeholder <strong>tagline.</strong></span>' +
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
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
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
        '<a class="nav__sheet-link" href="' + (u ? "member.html" : "login.html") + '"><i>' + (u ? "08" : "08") + '</i>' + (u ? "短语占位" : "短文案占位，展示一行文字") + '</a>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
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

  /* 占位注释 */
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
          '<div class="subnav__brand-t"><b>' + U.esc(m.brandCN || "PRODUCT-A") + '</b><span>' + U.esc(m.brand || "PLACEHOLDER") + '</span></div>' +
        '</a>' +
        '<span class="nav-slogan subnav-slogan">Placeholder <strong>tagline.</strong></span>' +
        '<span class="subnav__credit">' + U.esc(m.productCredit || "") + '</span>' +
        /* 占位注释 */
        (DATA.arclightNav || []).filter(function (n) { return n.key !== "member"; }).map(function (n, i) {
          return '<a class="subnav__link' + (n.key === page ? " is-active" : "") + '" href="' + n.href + '"><i>A' + String(i + 1).padStart(2, "0") + '</i>' + U.esc(n.label) + '</a>';
        }).join("") +
        '<div class="subnav__right">' +
          '<a class="subnav__back" href="index.html">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H6M11 6.5 5.5 12 11 17.5"/></svg>' +
            '<span>PLACEHOLDER</span></a>' +
          (Auth.user()
            ? navAccount(Auth.user())
            : '<a class="subnav__acct" href="login.html">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/></svg>' +
                '中等长度文案占位，用于展示两行以内的排版效果') +
          (Auth.user() ? '' : '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。') +
        '</div>' +
      '</div>';

    bindNavAccount(host);
  }

  /* 占位注释 */
  function renderFoot() {
    var host = U.q("#foot"); if (!host) return;
    var m = DATA.meta || {};
    host.className = "foot";
    host.innerHTML =
      '<div class="wrap">' +
        '<div class="foot__mark">' + U.esc(m.company || "PLACEHOLDER") + '</div>' +
        '<div class="foot__grid">' +
          '短文案占位，展示一行文字' +
            (DATA.nav || []).map(function (n) { return '<a href="' + n.href + '">' + U.esc(n.label) + '</a>'; }).join("") +
          '</div>' +
          '<div><h5>PRODUCT-A</h5>' +
            (DATA.arclightNav || []).map(function (n) { return '<a href="' + n.href + '">' + U.esc(n.label) + '</a>'; }).join("") +
            '中等长度文案占位，用于展示两行以内的排版效果' +
          '</div>' +
          '短文案占位，展示一行文字' +
            '中等长度文案占位，用于展示两行以内的排版效果' +
            '中等长度文案占位，用于展示两行以内的排版效果' +
            '中等长度文案占位，用于展示两行以内的排版效果' +
            '中等长度文案占位，用于展示两行以内的排版效果' +
            '中等长度文案占位，用于展示两行以内的排版效果' +
            '中等长度文案占位，用于展示两行以内的排版效果' +
          '</div>' +
        '</div>' +
        '<div class="foot__bar">' +
          '<span>© ' + new Date().getFullYear() + ' ' + U.esc(m.company || "") + ' · ' + U.esc(m.companyLatin || "") + '</span>' +
          '<span>' + U.esc(m.company || "PLACEHOLDER") + ' / ' + U.esc(m.slogan || "") + '</span>' +
        '</div>' +
        '<div class="foot__legal">' +
          (DATA.legal && DATA.legal.icp
            ? '<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener nofollow">' + U.esc(DATA.legal.icp) + '</a>'
            : '') +
          (DATA.legal && DATA.legal.police
            ? '<a href="https://beian.mps.gov.cn/" target="_blank" rel="noopener nofollow">' + U.esc(DATA.legal.police) + '</a>'
            : '') +
          '中等长度文案占位，用于展示两行以内的排版效果' +
          '中等长度文案占位，用于展示两行以内的排版效果' +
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

  /* 占位注释 */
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

/* 占位注释 */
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
          '中等长度文案占位，用于展示两行以内的排版效果' +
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
          '中等长度文案占位，用于展示两行以内的排版效果' + U.esc(f.no) + '</div>' +
        '</article>';
      }).join("");
    },

    /* 占位注释 */
    cases: function (el) {
      el.className = "reveal reveal--zoom";
      el.innerHTML =
        '<div class="fan">' +
          (DATA.cases || []).map(function (c, i, arr) {
            var k = i - (arr.length - 1) / 2;      /* 占位注释 */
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
        '中等长度文案占位，用于展示两行以内的排版效果';
    },

    /* 占位注释 */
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

    /* 占位注释 */
    blogEvents: function (el) {
      var list = (DATA.blog && DATA.blog.events) || [];
      if (!list.length) { el.innerHTML = ""; return; }
      var lead = list[0];
      el.className = "mag";
      el.innerHTML =
        '<article class="story story--lead reveal">' +
          '<div class="story__body">' +
            '中等长度文案占位，用于展示两行以内的排版效果' + U.esc(lead.tag) + '</span>' +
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

    /* 占位注释 */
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
          '中等长度文案占位，用于展示两行以内的排版效果' +
        '</a>';
      }).join("");
    },

    /* 占位注释 */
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

    /* 占位注释 */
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

    /* 占位注释 */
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
          '中等长度文案占位，用于展示两行以内的排版效果' + U.md(s.updatedAt) + '</div><div class="crow__cap" style="color:var(--cyan)">' + s.lessons.length + '短文案占位，展示一行文字' +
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
            (l.free ? '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' : '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。') +
            '<img src="' + serCover(s) + '" alt="" loading="lazy">' +
            '<span class="lcard__play">' + ICONS.play + '</span>' +
          '</div>' +
          '<div class="lcard__body">' +
            '<div class="lcard__sub">' + U.esc(l.module || s.sub) + '</div>' +
            '<h3 class="lcard__t">' + U.esc(l.title) + '</h3>' +
            '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + U.md(l.updatedAt || s.updatedAt) + '</span><span class="crow__cap">' + U.esc(l.duration) + '</span></div>' +
          '</div>' +
        '</a>';
      }).join("");
    },

    changelog: function (el) {
      el.className = "card";
      el.innerHTML = '<div class="card__no">Changelog · ' + U.esc(DATA.meta.contentVersion) + '</div>' +
        '中等长度文案占位，用于展示两行以内的排版效果' +
        '<ul class="terms" style="border:0;background:none;padding:0">' +
        (DATA.changelog || []).map(function (c) {
          return '<li><span class="mono acc">' + U.md(c.date) + '</span> · ' + U.esc(c.tag) + ' · ' + U.esc(c.text) + '</li>';
        }).join("") + '</ul>';
    },

    benefits: function (el) {
      el.className = "bene";
      el.innerHTML = (DATA.benefits || []).map(function (b) {
        /* 占位注释 */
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

    /* 占位注释 */
    quotaBrief: function (el) {
      var q = DATA.quota || {};
      if (!q.brief) { el.remove(); return; }
      el.className = "quota-brief";
      el.innerHTML = '短文案占位，展示一行文字' + U.esc(q.brief);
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
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '<div class="card" style="grid-column:1/-1;display:flex;align-items:center;gap:30px;padding:30px">' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '</div>';
    },

    /* 占位注释 */
    courseHead: function (el) {
      var s = mainSeries();
      el.innerHTML =
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '<h1 class="h-xl" style="margin-top:20px">' + U.esc(s.title) + '</h1>' +
        '<p class="lead" style="margin-top:18px">' + U.esc(s.desc) + '</p>' +
        '<div class="crow__tags" style="margin-top:22px">' +
          '<span class="tag tag--key">' + U.esc(s.level) + '</span>' +
          (s.tags || []).map(function (t) { return '<span class="tag">' + U.esc(t) + '</span>'; }).join("") +
        '</div>' +
        '中等长度文案占位，用于展示两行以内的排版效果' + s.lessons.length + '短语占位' + U.md(s.updatedAt) + '</p>';
    },

    player: function (el) {
      var s = mainSeries();
      var lid = U.param("lesson");
      var cur = (s.lessons || []).filter(function (l) { return l.id === lid; })[0] || s.lessons[0];
      var u = Auth.user();
      /* 占位注释 */
      var isMember = !!(u && u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));
      var canFull = !!cur.free || isMember;
      var locked = !canFull && !u;          /* 占位注释 */
      var trial = !canFull && !!u;          /* 占位注释 */
      el.dataset.lesson = cur.id;

      /* 占位注释 */
      if (!cur.video) {
        el.innerHTML =
          '<div class="player__soon">' +
            '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
            '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
            '<p class="muted" style="font-size:14.5px;line-height:1.85;max-width:34ch;margin:0 auto">' +
              '中等长度文案占位，用于展示两行以内的排版效果' + lessonTotal() + '中等长度文案占位，用于展示两行以内的排版效果' +
            '</p>' +
          '</div>';
        return;
      }

      var previewSec = trial ? PREVIEW_SECONDS : 0;

      el.innerHTML =
        (locked
          ? '<video controls playsinline preload="none" poster="' + serCover(s) + '"></video>' +
            '<div class="player__lock">' + ICONS.lock +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + lessonTotal() + '要点占位' +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
            '</div>'
          : '<video controls playsinline preload="none" poster="' + serCover(s) + '"></video>' +
            '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。') +
        (previewSec
          ? '<div class="player__trial">' +
              '中等长度文案占位，用于展示两行以内的排版效果' + (previewSec / 60) + '短文案占位，展示一行文字' +
              '短文案占位，展示一行文字' + U.esc(cur.duration || '') + '中等长度文案占位，用于展示两行以内的排版效果' + lessonTotal() + '要点占位' +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
            '</div>' +
            '<div class="player__mask" hidden>' +
              '中等长度文案占位，用于展示两行以内的排版效果' +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + (lessonTotal() - 1) + '短文案占位，展示一行文字' +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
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
          '<span class="crow__cap">' + U.esc(l.duration) + (l.free ? '说明占位' : "") + '</span>' +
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
      var timeText = mins >= 60 ? (Math.floor(mins / 60) + '说明占位' + (mins % 60) + '要点占位') : (mins + '说明占位');

      var daysLeft = 0, expireText = '短语占位';
      if (u.member && u.memberUntil) {
        var ms = new Date(u.memberUntil + "T00:00:00") - new Date(new Date().toISOString().slice(0, 10) + "T00:00:00");
        daysLeft = Math.max(0, Math.round(ms / 86400000));
        expireText = daysLeft > 0 ? ('短语占位' + daysLeft + '说明占位') : '说明占位';
      } else if (u.member) {
        expireText = '短语占位';
      }

      var last = Auth.lastLessonId ? Auth.lastLessonId() : '';
      var lastLesson = null;
      if (last) lastLesson = (s.lessons || []).filter(function (l) { return l.id === last; })[0] || null;

      /* 占位注释 */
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
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + face +
          '<span class="me-card__cam">' + ICONS.camera + '</span>' +
        '</button>' +
        '<input type="file" accept="image/*" class="me-avatar-input" hidden>' +

        '<div class="me-card__body">' +
          '<div class="me-card__line1">' +
            '<h1 class="me-card__name">' +
              '<span class="me-name-txt">' + U.esc(u.name || '要点占位') + '</span>' +
              (isMember
                ? '<a class="me-vip' + (u.verified ? ' me-vip--org' : '') + '" href="account.html#org" title="' +
                    (u.verified ? '说明占位' : 'PRODUCT-A') + '">V</a>'
                : '') +
              '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + ICONS.pencil + '</button>' +
            '</h1>' +
            (isMember
              ? '<a class="me-tag me-tag--gold" href="account.html">' + ICONS.spark + 'PRODUCT-A</a>'
              : '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。') +
          '</div>' +

          '<p class="me-card__meta">' + U.esc(phone) + ' · ' + U.md(u.joined) + '短语占位' +

          '<div class="me-card__nums">' +
            '<span><b>' + done + '</b>/' + total + '短文案占位，展示一行文字' +
            '<span><b>' + (timeText || '短语占位') + '中等长度文案占位，用于展示两行以内的排版效果' +
            '<span><b>' + (lastLesson ? ('要点占位' + last.replace('l', '') + '短语占位') : '—') + '中等长度文案占位，用于展示两行以内的排版效果' +
          '</div>' +

          (next
            ? '<div class="me-card__next">' +
                '<span class="me-card__next-k">' + (done ? '说明占位' : '短语占位') + '</span>' +
                '中等长度文案占位，用于展示两行以内的排版效果' + nextIdx + '短语占位' + U.esc(next.title) + '</span>' +
                '<span class="me-card__next-d">' + U.esc(next.duration || '') + '</span>' +
                '<a class="btn btn--accent btn--sm" href="courses.html?lesson=' + next.id + '">' +
                  ICONS.play + '短文案占位，展示一行文字' +
              '</div>'
            : '') +
        '</div>' +
        '<div class="me-card__side">' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '<a class="btn btn--sm' + (u.verified ? '' : ' btn--accent') + '" href="account.html#org">' +
            (u.verified ? '短文案占位，展示一行文字' : '短语占位') + '</a>' +
        '</div>';

      /* 占位注释 */
      var pick = U.q('.me-card__avatar', el);
      var input = U.q('.me-avatar-input', el);
      if (pick && input) {
        pick.addEventListener('click', function () { input.click(); });
        input.addEventListener('change', function () {
          var f = input.files && input.files[0];
          if (!f) return;
          if (f.size > 8 * 1024 * 1024) { toast('短文案占位，展示一行文字'); return; }
          compressImage(f, 256, function (dataUrl) {
            Auth.updateProfile(u.name, dataUrl).then(function () {
              toast('说明占位');
              memberHeroRerender();
              if (pageKey() === 'member') { renderSubnav(); }
            }).catch(function (e) { toast(e.message || '说明占位'); });
          });
        });
      }

      /* 占位注释 */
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
            if (!v) { toast('说明占位'); return; }
            Auth.updateProfile(v, u.avatar || '').then(function () {
              toast('短语占位');
              memberHeroRerender();
              if (pageKey() === 'member') { renderSubnav(); }
            }).catch(function (e) { toast(e.message || '说明占位'); });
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
            (doneNow ? '要点占位' : (playable ? (l.id === last ? '要点占位' : '短语占位') : '说明占位')) +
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
          '<span class="me-member__k">' + (isMember ? "要点占位" : "短语占位") + '</span>' +
          '<b class="me-member__v">' + (isMember ? (until ? until + "短语占位" : "要点占位") : "短文案占位，展示一行文字") + '</b>' +
          '<p class="me-member__d">' +
            (isMember
              ? (daysLeft > 0 ? '' : '短文案占位，展示一行文字')
              : '') +
          '</p>' +
        '</div>' +
        '<div class="me-member__r">' +
          (isMember ? '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。'
                    : '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。') +
        '</div>';
    },

    memberRights: function (el) {
      var u = Auth.user() || {};
      var isMember = !!(u.member && (!u.memberUntil || u.memberUntil >= new Date().toISOString().slice(0, 10)));

      var items = [
        ['短文案占位，展示一行文字', isMember ? '说明占位' : '短文案占位，展示一行文字'],
        ['短文案占位，展示一行文字', isMember ? '要点占位' : '短语占位'],
        ['短文案占位，展示一行文字', isMember ? '短文案占位，展示一行文字' : '短语占位'],
        ['短文案占位，展示一行文字', isMember ? '要点占位' : '要点占位'],
        ['说明占位', isMember ? '说明占位' : '要点占位']
      ];

      el.className = "me-rights";
      el.innerHTML =
        '中等长度文案占位，用于展示两行以内的排版效果' +
        '<ul class="me-rights__list">' +
          items.map(function (x) {
            return '<li><span>' + x[0] + '</span><b class="' + (isMember ? 'is-on' : '') + '">' + x[1] + '</b></li>';
          }).join("") +
        '</ul>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';
    },

    accountPanel: function (el) {
      var u = Auth.user();
      if (!u) { el.innerHTML = ''; return; }
      var phone = (u.phone || "").replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");

      el.className = "me-account";
      el.innerHTML =
        '<div class="me-account__row">' +
          '中等长度文案占位，用于展示两行以内的排版效果' + U.esc(phone) + '</b>' +
        '</div>' +
        '<div class="me-account__row">' +
          '短文案占位，展示一行文字' + U.esc(u.name) + '</b>' +
        '</div>' +
        '<div class="me-account__row">' +
          '中等长度文案占位，用于展示两行以内的排版效果' + U.md(u.joined) + '</b>' +
        '</div>' +
        '<div class="me-account__act">' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '</div>';

      var out = U.q('[data-logout]', el);
      if (out) out.addEventListener('click', function () {
        Auth.logout();
        location.replace('index.html');
      });
    },

    /* 占位注释 */
    _memberRerender: function () {},


    entitlementsPanel: function (el) { paintEntitlements(el); },
    passwordPanel: function (el) { paintPassword(el); },
    orgPanel: function (el) { paintOrg(el); }
  };


  /* 占位注释 */
  function repaint() {
    Array.prototype.slice.call(arguments).forEach(function (key) {
      U.qa('[data-render="' + key + '"]').forEach(function (n) { if (R[key]) R[key](n); });
    });
  }
  /* 占位注释 */
  window.__feRepaint = repaint;

  /* 占位注释 */
  function apiAuth(path, payload, method) {
    var tk = (function () { try { return localStorage.getItem('fe_token') || ''; } catch (e) { return ''; } })();
    return fetch((DATA.apiBase || '/api') + path, {
      method: method || 'POST',
      headers: tk ? { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }
                  : { 'Content-Type': 'application/json' },
      body: payload ? JSON.stringify(payload) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return { ok: false, msg: '短语占位' }; });
    });
  }

  /* 占位注释 */
  var ENT_HINT = {
    checkup: '中等长度文案占位，用于展示两行以内的排版效果',
    qa: '短文案占位，展示一行文字',
    training: '短文案占位，展示一行文字'
  };

  function paintEntitlements(el, retried) {
    var u = Auth.user();
    el.className = 'card';

    /* 占位注释 */
    if (!u && !retried) {
      el.innerHTML = '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';
      Auth.ready().then(function () {
        paintEntitlements(el, true);
      }).catch(function () {
        paintEntitlements(el, true);
      });
      return;
    }

    if (!u) {
      el.innerHTML = '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';
      return;
    }
    if (u.isSub) {
      el.innerHTML = '中等长度文案占位，用于展示两行以内的排版效果' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + U.esc(u.ownerName || '—') + '短文案占位，展示一行文字';
      return;
    }
    if (!u.member) {
      el.innerHTML = '<div class="card__no">Locked</div>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';
      return;
    }

    el.innerHTML = '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';

    apiAuth('/entitlements', null, 'GET').then(function (r) {
      if (!r.ok) {
        U.q('#entLoading', el).textContent = r.msg || '短语占位';
        return;
      }
      renderEntitlements(el, r);
    }).catch(function () {
      var l = U.q('#entLoading', el); if (l) l.textContent = '短文案占位，展示一行文字';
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
        (bk ? '中等长度文案占位，用于展示两行以内的排版效果' + U.esc(bk.slot_at) + '</p>' : '') +
        '<div class="ent-act">' +
          (done
            ? '中等长度文案占位，用于展示两行以内的排版效果'
            : '<button class="btn btn--accent btn--sm" data-book="' + it.kind + '">' +
              (bk ? '短语占位' : '要点占位') + '</button>') +
          (bk ? '<button class="btn btn--sm" data-cancel="' + bk.id + '短文案占位，展示一行文字' : '') +
        '</div>' +
      '</div>';
    }).join('');

    el.className = '';
    el.innerHTML =
      '<div class="card"><div class="card__no">Arclight Rights</div>' +
        '中等长度文案占位，用于展示两行以内的排版效果' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + U.esc(until || '—') + '</b></p>' +
      '</div>' +
      '<div class="ent-grid" style="margin-top:16px">' + cards + '</div>';

    U.qa('[data-book]', el).forEach(function (btn) {
      btn.addEventListener('click', function () { openBooking(el, btn.dataset.book, r); });
    });
    U.qa('[data-cancel]', el).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!confirm('短文案占位，展示一行文字')) return;
        apiAuth('/book/cancel', { id: Number(btn.dataset.cancel) }).then(function (res) {
          if (!res.ok) { toast(res.msg || '短语占位'); return; }
          toast('要点占位');
          repaint('entitlementsPanel');
        });
      });
    });
  }

  function openBooking(el, kind, r) {
    var layer = document.createElement('div');
    layer.className = 'bk-layer';
    layer.innerHTML = '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
      '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
      '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';
    document.body.appendChild(layer);

    function close() { layer.remove(); }
    layer.addEventListener('click', function (e) { if (e.target === layer) close(); });
    U.q('.bk-x', layer).addEventListener('click', close);

    apiAuth('/slots?kind=' + encodeURIComponent(kind), null, 'GET').then(function (res) {
      var body = U.q('.bk-body', layer);
      if (!res.ok) { body.innerHTML = '<p class="card__d">' + U.esc(res.msg || '说明占位') + '</p>'; return; }
      var slots = (res.slots || []).filter(function (x) { return !x.full; });
      if (!slots.length) {
        body.innerHTML = '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';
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
                '<i>' + (x.cap > 1 ? '说明占位' + left : '说明占位') + '</i></button>';
            }).join('') + '</div></div>';
        }).join('');

      U.qa('[data-at]', layer).forEach(function (b) {
        b.addEventListener('click', function () {
          b.disabled = true;
          apiAuth('/book', { kind: kind, slot: b.dataset.at }).then(function (rr) {
            b.disabled = false;
            if (!rr.ok) { toast(rr.msg || '要点占位'); return; }
            toast(rr.msg || '说明占位');
            close();
            repaint('entitlementsPanel');
          });
        });
      });
    }).catch(function () {
      U.q('.bk-body', layer).innerHTML = '中等长度文案占位，用于展示两行以内的排版效果';
    });
  }

  /* 占位注释 */
  function paintPassword(el, retry) {
    var u = Auth.user();
    el.className = 'card';
    if (!u) {
      /* 占位注释 */
      el.innerHTML = '中等长度文案占位，用于展示两行以内的排版效果';
      if (!retry || retry < 4) {
        setTimeout(function () { paintPassword(el, (retry || 0) + 1); }, 700);
      } else {
        el.innerHTML = '中等长度文案占位，用于展示两行以内的排版效果' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';
      }
      return;
    }
    el.innerHTML =
      '<div class="card__no">Security</div>' +
      '中等长度文案占位，用于展示两行以内的排版效果' +
      '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
      '<form id="pwdForm" class="form" style="max-width:460px" novalidate>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
      '</form>';

    var f = U.q('#pwdForm', el);
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = U.q('[name="old"]', f).value;
      var n1 = U.q('[name="new"]', f).value;
      var n2 = U.q('[name="new2"]', f).value;
      if (!o) { toast('短文案占位，展示一行文字'); return; }
      if (n1.length < 8) { toast('短文案占位，展示一行文字'); return; }
      if (n1 !== n2) { toast('短文案占位，展示一行文字'); return; }
      var btn = U.q('button', f);
      btn.disabled = true; btn.textContent = '说明占位';
      apiAuth('/password', { old: o, new: n1 }).then(function (r) {
        btn.disabled = false; btn.textContent = '说明占位';
        if (!r.ok) { toast(r.msg || '说明占位'); return; }
        toast('要点占位');
        f.reset();
      }).catch(function () {
        btn.disabled = false; btn.textContent = '说明占位';
        toast('短文案占位，展示一行文字');
      });
    });
  }


  /* 占位注释 */
  function paintOrg(el) {
    var u = Auth.user();
    var E = DATA.enterprise || { seats: 10, steps: [], rights: [], lead: "", note: "" };
    var seats = E.seats || 10;

    if (!u) {
      el.className = "card";
      el.innerHTML =
        '<div class="card__no">Enterprise</div>' +
        '中等长度文案占位，用于展示两行以内的排版效果' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + seats + '短文案占位，展示一行文字' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';
      return;
    }

    /* 占位注释 */
    if (u.isSub) {
      el.className = "card";
      el.innerHTML = '<div class="card__no">Team</div>' +
        '中等长度文案占位，用于展示两行以内的排版效果' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + U.esc(u.ownerName || '—') +
        '中等长度文案占位，用于展示两行以内的排版效果';
      return;
    }

    /* 占位注释 */
    if (!u.member) {
      el.className = "card";
      el.innerHTML =
        '<div class="card__no">Enterprise · Locked</div>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + seats + '中等长度文案占位，用于展示两行以内的排版效果' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap">' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        '</div>';
      return;
    }

    /* 占位注释 */
    if (!u.verified) {
      el.className = "cert";
      el.innerHTML =
        '中等长度文案占位，用于展示两行以内的排版效果' +
        '<p class="lead" style="margin:12px 0 22px;font-size:15px;max-width:64ch">' + U.esc(E.lead || '') + '</p>' +
        '<div class="steps">' + (E.steps || []).map(function (x) {
          return '<div class="step"><span class="step__no">' + U.esc(x.no) + '</span>' +
            '<div class="step__t">' + U.esc(x.t) + '</div><div class="step__d">' + U.esc(x.d) + '</div></div>';
        }).join('') + '</div>' +
        '<form id="certForm" class="form" style="margin-top:24px;max-width:520px" novalidate>' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '<p class="form__note">' + U.esc(E.note || '') + '</p>' +
          '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + seats + '短文案占位，展示一行文字' +
        '</form>';

      var cf = U.q('#certForm', el);
      if (cf) {
        cf.addEventListener('submit', function (e) {
          e.preventDefault();
          var co = U.q('[name="company"]', cf).value.trim();
          var code = U.q('[name="code"]', cf).value.trim();
          if (co.length < 2) { toast('短文案占位，展示一行文字'); return; }
          if (code.length !== 18) { toast('短文案占位，展示一行文字'); return; }
          var btn = U.q('button', cf);
          btn.disabled = true; btn.textContent = '要点占位';
          apiAuth('/certify', { company: co, code: code }).then(function (r) {
            btn.disabled = false; btn.textContent = '短语占位';
            if (!r.ok) { toast(r.msg || '说明占位'); return; }
            if (r.user) Auth.mergeUser(r.user);
            toast('短文案占位，展示一行文字');
            repaint('orgPanel', 'accountPanel', 'memberHero');
          }).catch(function () {
            btn.disabled = false; btn.textContent = '要点占位';
            toast('短文案占位，展示一行文字');
          });
        });
      }
      return;
    }

    /* 占位注释 */
    el.className = "";
    el.innerHTML = '<div class="card"><div class="card__no">Seats</div>' +
      '中等长度文案占位，用于展示两行以内的排版效果' +
      '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。';

    apiAuth('/team', null, 'GET').then(function (r) {
      if (!r || !r.ok) {
        var h = U.q('#teamHint', el); if (h) h.textContent = (r && r.msg) || '短语占位';
        return;
      }
      if (r.canManage === false) {
        var reason = r.reason === 'member' ? '短文案占位，展示一行文字'
          : (r.reason === 'verify' ? '短文案占位，展示一行文字' : '短文案占位，展示一行文字');
        el.innerHTML = '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '<p class="card__d" style="margin:8px 0 0">' + U.esc(reason) + '</p></div>';
        return;
      }
      renderTeam(el, r.subs || [], seats, E);
    }).catch(function () {
      var h2 = U.q('#teamHint', el); if (h2) h2.textContent = '短文案占位，展示一行文字';
    });
  }

  function renderTeam(el, subs, seats, E) {
    var used = subs.length;
    var total = seats;
    var seatHTML = "";
    for (var i = 0; i < total; i++) {
      var s = subs[i];
      seatHTML += '<div class="seat' + (s ? ' is-used' : '') + '" title="' + (s ? U.esc(s.name) : '要点占位') + '">' +
        '<span>' + String(i + 1).padStart(2, '0') + '</span></div>';
    }

    el.innerHTML =
      '<div class="card">' +
        '<div class="card__no">Team Seats</div>' +
        '中等长度文案占位，用于展示两行以内的排版效果' + used + ' / ' + total + '</div>' +
        '<div class="seats" style="margin-top:16px">' + seatHTML + '</div>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
      '</div>' +
      '<div class="grid g-2" style="margin-top:20px">' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '<form id="subForm" class="form" style="margin-top:14px" novalidate>' +
            '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
            '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
            '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
            '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '</form></div>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
          '<ul class="terms" style="border:none;padding:0;background:none;margin-top:10px">' +
            (E.rights || []).map(function (x) { return '<li>' + U.esc(x) + '</li>'; }).join('') +
          '</ul></div>' +
      '</div>' +
      '<div style="margin-top:26px">' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
        (subs.length
          ? '<div class="orgs" style="display:flex;flex-direction:column;gap:12px">' + subs.map(function (s) {
              var on = Number(s.status) !== 0;
              var mask = (s.phone || '').replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
              return '<div class="org" data-id="' + s.id + '" style="align-items:center">' +
                '<div class="org__i">' + U.esc((s.name || 'U').slice(0, 1)) + '</div>' +
                '<div class="org__t" style="flex:1">' + U.esc(s.name) +
                  '<small>' + U.esc(mask) + ' · ' + (on ? '要点占位' : '短语占位') + '说明占位' + U.esc(s.created || '—') + '</small>' +
                '</div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                  '<button class="btn btn--sm" data-act="toggle" data-id="' + s.id + '" data-on="' + (on ? 1 : 0) + '">' + (on ? '说明占位' : '说明占位') + '</button>' +
                  '<button class="btn btn--sm" data-act="reset" data-id="' + s.id + '短文案占位，展示一行文字' +
                  '<button class="btn btn--sm" data-act="remove" data-id="' + s.id + '短文案占位，展示一行文字' +
                '</div>' +
              '</div>';
            }).join('') + '</div>'
          : '中等长度文案占位，用于展示两行以内的排版效果') +
      '</div>';

    var f = U.q('#subForm', el);
    if (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = U.q('[name="name"]', f).value.trim();
        var phone = U.q('[name="phone"]', f).value.trim();
        var pass = U.q('[name="pass"]', f).value;
        if (!name) { toast('短文案占位，展示一行文字'); return; }
        if (!PHONE_RE.test(phone)) { toast('短文案占位，展示一行文字'); return; }
        if (pass.length < 8) { toast('短文案占位，展示一行文字'); return; }
        var btn = U.q('button', f);
        btn.disabled = true; btn.textContent = '短语占位';
        apiAuth('/team', { name: name, phone: phone, pass: pass }).then(function (r) {
          btn.disabled = false; btn.textContent = '要点占位';
          if (!r.ok) { toast(r.msg || '要点占位'); return; }
          toast('短语占位');
          repaint('orgPanel');
        }).catch(function () {
          btn.disabled = false; btn.textContent = '要点占位';
          toast('短文案占位，展示一行文字');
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
            if (!r.ok) { toast(r.msg || '说明占位'); return; }
            toast(on ? '短语占位' : '要点占位');
            repaint('orgPanel');
          });
        } else if (act === 'reset') {
          var np = prompt('短文案占位，展示一行文字');
          if (!np) return;
          if (np.length < 8) { toast('短文案占位，展示一行文字'); return; }
          apiAuth('/team/reset', { id: id, pass: np }).then(function (r) {
            if (!r.ok) { toast(r.msg || '说明占位'); return; }
            toast('要点占位');
          });
        } else if (act === 'remove') {
          if (!confirm('中等长度文案占位，用于展示两行以内的排版效果')) return;
          apiAuth('/team/remove', { id: id }).then(function (r) {
            if (!r.ok) { toast(r.msg || '说明占位'); return; }
            toast('要点占位');
            repaint('orgPanel');
          });
        }
      });
    });
  }

  /* 占位注释 */
  function initLead() {
    var f = U.q("#leadForm"); if (!f) return;

    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (U.q('[name="name"]', f).value || "").trim();
      var phone = (U.q('[name="phone"]', f).value || "").trim();
      var need = (U.q('[name="need"]', f).value || "").trim();
      if (!name) { toast("短语占位"); return; }
      if (!PHONE_RE.test(phone)) { toast("短文案占位，展示一行文字"); return; }
      if (!need) { toast("短文案占位，展示一行文字"); return; }
      f.outerHTML = '<div class="form-ok">' +
        '短文案占位，展示一行文字' + U.esc(name) + '</b>' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' + U.esc(phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2")) + '中等长度文案占位，用于展示两行以内的排版效果' +
        '此处为正文占位文字，用于展示段落的字号、行距与阅读节奏，实际内容将替换为真实文字。' +
      '</div>';
      toast("短文案占位，展示一行文字");
    });
  }

  /* 占位注释 */
  function initAuth() {
    var page = pageKey();
    if (page !== "login" && page !== "register") return;
    /* 占位注释 */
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
        capImg.hidden = true;   /* 占位注释 */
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
      btn.textContent = on ? "要点占位" : btnTxt;
    }

    /* 占位注释 */
    if (Auth.demo() && !document.getElementById("demoTip")) {
      var tip0 = document.createElement("p");
      tip0.id = "demoTip";
      tip0.className = "demo-tip";
      tip0.textContent = "中等长度文案占位，用于展示两行以内的排版效果";
      f.parentNode.insertBefore(tip0, f);
    }

    f.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!Auth.online() && !Auth.demo()) {
        toast("中等长度文案占位，用于展示两行以内的排版效果");
        return;
      }
      if (Auth.demo()) {
        var tip = document.getElementById("demoTip");
        if (tip) tip.hidden = false;
      }

      var name = val("name"), phone = val("phone"), pass = val("pass"), captcha = val("captcha");
      if (page === "register" && !name) { toast("短文案占位，展示一行文字"); return; }
      if (!PHONE_RE.test(phone)) { toast("中等长度文案占位，用于展示两行以内的排版效果"); return; }
      if (pass.length < 8) { toast("短文案占位，展示一行文字"); return; }
      if (captcha.length !== 4) { toast("短文案占位，展示一行文字"); return; }

      busy(true);
      var p = page === "register"
        ? Auth.register(name, phone, pass, captcha)
        : Auth.login(phone, pass);

      p.then(function () {
        toast(page === "register" ? "短文案占位，展示一行文字" : "短语占位");
        setTimeout(function () { location.href = "member.html"; }, 520);
      }).catch(function (err) {
        busy(false);
        refreshCap();
        toast((err && err.message) || "短文案占位，展示一行文字");
      });
    });
  }

  /* 占位注释 */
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
      toast("短文案占位，展示一行文字");
      repaint("lessonList", "progressBar", "memberLearning", "memberStats");
    });
  }

  /* 占位注释 */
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

  /* 占位注释 */


  /* 占位注释 */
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
      var mid = r.top + r.height / 2 - vh / 2;   /* 占位注释 */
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

  /* 占位注释 */
  function boot() {
    var page = pageKey();

    /* 占位注释 */
    if (page === "member" || page === "account") {
      /* 占位注释 */
      paint();
      Auth.ready().then(function () {
        if (page === "member") memberHeroRerender();
        if (page === "account") accountRerender();
        syncStaticNav();
      bindBookCta();
        renderNav();
        renderSubnav();   /* 占位注释 */
      }).catch(function () {});
      return;
    }

    paint();
    bindBookCta();                 /* 占位注释 */
    Auth.ready().then(function () {
      bindBookCta();               /* 占位注释 */
      if (window.__feRepaint) {
        try {
          /* 占位注释 */
          /* 占位注释 */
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

/* 占位注释 */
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

  /* 占位注释 */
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

  /* 占位注释 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;
    if (a.host && a.host !== location.host) return;

    /* 占位注释 */
    var target;
    try { target = new URL(a.href, location.href); } catch (err) { target = null; }
    if (target && target.pathname === location.pathname) {
      /* 占位注释 */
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

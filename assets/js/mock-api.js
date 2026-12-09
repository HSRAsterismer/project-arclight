/* 作品集演示用的本地 Mock API：拦截 /api/*，不连任何后端 */
(function () {
  var REAL = window.fetch.bind(window);
  var DB_KEY = 'arc_demo_users';
  var SESSION_KEY = 'arc_demo_session';

  function readUsers() {
    try { return JSON.parse(localStorage.getItem(DB_KEY) || '{}'); } catch (e) { return {}; }
  }
  function writeUsers(o) { try { localStorage.setItem(DB_KEY, JSON.stringify(o)); } catch (e) {} }
  function current() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { return null; }
  }
  function setSession(u) { try { localStorage.setItem(SESSION_KEY, JSON.stringify(u)); } catch (e) {} }
  function clearSession() { try { localStorage.removeItem(SESSION_KEY); } catch (e) {} }

  function json(body, status) {
    return Promise.resolve(new Response(JSON.stringify(body), {
      status: status || 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    }));
  }

  /* 演示账号：首次访问自动建好，方便直接登录体验 */
  function seed() {
    var users = readUsers();
    if (!Object.keys(users).length) {
      users['13800000000'] = {
        id: 1, name: '演示会员', phone: '13800000000', pass: 'demo12345',
        member: 1, memberUntil: '2027-12-31', verified: 1, company: '示例科技（演示）',
        avatar: '', seconds: 4260, joined: '2026-09-01', isSub: false
      };
      writeUsers(users);
    }
  }
  seed();

  var captchaSeq = 0;
  function fakeCaptcha() {
    captchaSeq++;
    var code = ('DEMO' + captchaSeq).slice(-4);
    var dots = '';
    for (var i = 0; i < 18; i++) {
      dots += '<circle cx="' + (Math.random() * 96).toFixed(1) + '" cy="' + (Math.random() * 40).toFixed(1) +
        '" r="' + (Math.random() * 1.4 + 0.4).toFixed(1) + '" fill="#30DCD5" opacity=".35"/>';
    }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="40" viewBox="0 0 96 40">' +
      '<rect width="96" height="40" fill="#04191b"/>' + dots +
      '<text x="48" y="27" font-family="monospace" font-size="19" fill="#E3F4F4" text-anchor="middle" letter-spacing="3">' +
      code + '</text></svg>';
    return { id: 'demo-' + captchaSeq, code: code, svg: 'data:image/svg+xml;base64,' + btoa(svg) };
  }
  var lastCaptcha = null;

  function userPayload(u) {
    return {
      id: u.id, name: u.name, phone: u.phone, email: '', member: !!u.member,
      memberUntil: u.memberUntil || '', isSub: false, ownerName: '', ownerId: 0,
      avatar: u.avatar || '', seconds: Number(u.seconds || 0), verified: !!u.verified,
      company: u.company || '', creditCode: '', joined: u.joined || ''
    };
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var m = url.match(/\/api\/([a-z0-9._\/]+)/i);
    if (!m) return REAL(input, init);

    var path = m[1];
    var body = {};
    try { body = init && init.body ? JSON.parse(init.body) : {}; } catch (e) {}

    if (path === 'captcha.php') {
      lastCaptcha = fakeCaptcha();
      return json({ ok: true, id: lastCaptcha.id, svg: lastCaptcha.svg });
    }

    if (path === 'register.php') {
      if (body.captcha && lastCaptcha && String(body.captcha).toUpperCase() !== lastCaptcha.code) {
        return json({ ok: false, msg: '验证码不正确（演示环境请填写图中字符）' }, 400);
      }
      var users = readUsers();
      if (!body.phone || !/^\d{11}$/.test(body.phone)) return json({ ok: false, msg: '请填写 11 位手机号' }, 400);
      if (users[body.phone]) return json({ ok: false, msg: '该手机号已注册（演示环境）' }, 409);
      var nu = {
        id: Date.now(), name: String(body.name || '演示用户').slice(0, 20), phone: body.phone,
        pass: String(body.pass || ''), member: 0, memberUntil: '', verified: 0, company: '',
        avatar: '', seconds: 0, joined: new Date().toISOString().slice(0, 10)
      };
      users[body.phone] = nu;
      writeUsers(users);
      setSession(nu);
      return json({ ok: true, token: 'demo-token-' + nu.id, user: userPayload(nu) });
    }

    if (path === 'login.php') {
      var us = readUsers();
      var u2 = us[body.phone];
      if (!u2 || u2.pass !== body.pass) return json({ ok: false, msg: '账号或密码不正确' }, 401);
      setSession(u2);
      return json({ ok: true, token: 'demo-token-' + u2.id, user: userPayload(u2) });
    }

    if (path === 'logout.php') { clearSession(); return json({ ok: true }); }

    if (path === 'me.php') {
      var u3 = current();
      if (!u3) return json({ ok: true, user: null, progress: [] });
      var prog = [];
      try { prog = JSON.parse(localStorage.getItem('arc_demo_progress') || '[]'); } catch (e) {}
      return json({ ok: true, user: userPayload(u3), progress: prog });
    }

    if (path === 'profile.php') {
      var u4 = current();
      if (!u4) return json({ ok: false, msg: '请先登录' }, 401);
      var us4 = readUsers();
      u4.name = String(body.name || u4.name).slice(0, 20);
      if (typeof body.avatar === 'string') u4.avatar = body.avatar;
      us4[u4.phone] = u4;
      writeUsers(us4);
      setSession(u4);
      return json({ ok: true, user: userPayload(u4) });
    }

    if (path === 'password.php') {
      var u5 = current();
      if (!u5) return json({ ok: false, msg: '请先登录' }, 401);
      if (u5.pass !== body.old) return json({ ok: false, msg: '旧密码不正确' }, 400);
      if (String(body.new || '').length < 8) return json({ ok: false, msg: '新密码至少 8 位' }, 400);
      var us5 = readUsers();
      u5.pass = body.new;
      us5[u5.phone] = u5;
      writeUsers(us5);
      setSession(u5);
      return json({ ok: true, msg: '密码已更新（演示环境）' });
    }

    if (path === 'progress.php') {
      try {
        var arr = JSON.parse(localStorage.getItem('arc_demo_progress') || '[]');
        if (arr.indexOf(body.lesson) < 0) arr.push(body.lesson);
        localStorage.setItem('arc_demo_progress', JSON.stringify(arr));
      } catch (e) {}
      return json({ ok: true });
    }

    if (path === 'watch.php') {
      var u6 = current();
      if (!u6) return json({ ok: true, skipped: true });
      u6.seconds = Number(u6.seconds || 0) + Math.min(300, Number(body.seconds) || 0);
      var us6 = readUsers();
      us6[u6.phone] = u6;
      writeUsers(us6);
      setSession(u6);
      return json({ ok: true, seconds: u6.seconds });
    }

    if (path === 'entitlements.php' || path === 'entitlements') {
      var u7 = current();
      if (!u7) return json({ ok: false, msg: '请先登录' }, 401);
      var member = !!u7.member;
      return json({
        ok: true, member: member, until: u7.memberUntil || '',
        items: [
          { kind: 'checkup', label: 'AI 起航体检', unit: '次', dur: '60 分钟访谈 + 30 分钟会诊', total: 1, used: 0, left: 1 },
          { kind: 'qa', label: '季度护航答疑会', unit: '次', dur: '90 分钟线上', total: 4, used: 1, left: 3 },
          { kind: 'training', label: '专属线上内训', unit: '场', dur: '90 分钟线上', total: 1, used: 0, left: 1 }
        ],
        bookings: []
      });
    }

    if (path === 'video.php') {
      return json({ ok: true, url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', preview: 180, member: false });
    }

    if (path === 'slots' || path === 'book' || path === 'book/cancel') {
      return json({ ok: false, msg: '演示环境未开放预约（原系统可预约）' }, 400);
    }

    return json({ ok: false, msg: '演示环境未实现该接口：' + path }, 404);
  };
})();

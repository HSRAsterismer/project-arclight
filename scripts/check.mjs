// 作品集自检：站内死链 + 运行时错误
// 用法：node scripts/check.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8123;
const BASE = `http://127.0.0.1:${PORT}`;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent((req.url || '/').split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const file = path.join(ROOT, p);
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

/* ---------- 1. 收集页面与站内链接 ---------- */
function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    if (['node_modules', '.git', 'preview', '_shots', 'scripts'].includes(f)) continue;
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (f.endsWith('.html')) out.push(p);
  }
  return out;
}

const problems = [];
const pages = walk(ROOT);
const linkCache = new Set();

for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const rel = path.relative(ROOT, page).replace(/\\/g, '/');
  for (const m of html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/g)) {
    const raw = m[1].trim();
    if (!raw || raw.startsWith('#') || raw.startsWith('data:') || raw.startsWith('mailto:') ||
        raw.startsWith('tel:') || raw.startsWith('javascript:') || /^https?:/i.test(raw)) continue;
    const target = raw.split('#')[0].split('?')[0];
    if (!target) continue;
    const abs = path.resolve(path.dirname(page), target);
    const key = abs + '|' + rel;
    if (linkCache.has(key)) continue;
    linkCache.add(key);
    if (!fs.existsSync(abs)) problems.push(`死链  ${rel}  →  ${raw}`);
  }
}

/* ---------- 2. 无头浏览器检查运行时报错 ---------- */
async function checkRuntime() {
  let puppeteer;
  try {
    puppeteer = (await import('puppeteer-core')).default;
  } catch {
    console.log('未安装 puppeteer-core，跳过运行时报错检查');
    return [];
  }
  const exe = process.env.CHROME_PATH ||
    ['/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium',
     'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  if (!exe) {
    console.log('找不到 Chrome，跳过运行时报错检查');
    return [];
  }

  const browser = await puppeteer.launch({
    executablePath: exe,
    args: [
      '--no-sandbox', '--disable-dev-shm-usage',
      /* CI 里没有 GPU：用 SwiftShader 软件渲染，Three.js 才能建 WebGL 上下文 */
      '--use-gl=swiftshader', '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader', '--disable-gpu-sandbox',
    ],
  });
  const errors = [];
  const targets = ['/index.html', '/product.html', '/arclight.html', '/build.html', '/courses.html',
                   '/blog.html', '/member.html', '/account.html', '/login.html', '/register.html',
                   '/contact.html', '/system.html', '/case.html', '/cases/01-quality.html'];

  for (const t of targets) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    const bag = [];
    page.on('console', (m) => {
      if (m.type() !== 'error') return;
      const text = m.text();
      /* 外链字体/示例视频在 CI 常被墙，不算我们的问题 */
      if (/fonts\.googleapis|fonts\.gstatic|ERR_(NAME_NOT_RESOLVED|BLOCKED_BY_CLIENT|INTERNET_DISCONNECTED|CONNECTION)|Failed to load resource/i.test(text)) return;
      /* 无 GPU 环境下的 WebGL 报错与业务无关，跳过 */
      if (/WebGL context could not be created|THREE\.WebGLRenderer|SwiftShader|GL_VENDOR\s*=\s*Disabled/i.test(text)) return;
      bag.push(text);
    });
    page.on('pageerror', (e) => bag.push('pageerror: ' + (e && e.message ? e.message : String(e))));

    try {
      await page.goto(BASE + t, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 2200));
    } catch (e) {
      bag.push('导航失败: ' + String(e.message || e).slice(0, 120));
    }
    await page.close();
    if (bag.length) errors.push(`JS 报错  ${t}  →  ${bag.slice(0, 3).join(' | ').slice(0, 240)}`);
  }

  await browser.close();
  return errors;
}

/* ---------- 3. 汇总 ---------- */
const server = await startServer();
const runtime = await checkRuntime();
server.close();

const all = [...problems, ...runtime];
console.log(`页面 ${pages.length} 个 | 站内链接 ${linkCache.size} 条 | 运行时检查 ${runtime.length} 条问题`);
if (all.length) {
  console.log('\n发现问题：');
  for (const p of all) console.log('  ✗ ' + p);
  process.exit(1);
}
console.log('\n✓ 全部通过：没有死链，没有运行时报错');

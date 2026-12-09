# PROJECT ARCLIGHT

**一个面向经营者的内容与会员平台 · 可交互作品集副本**

15 个前台页面、6 个独立设计的案例页、会员与权益体系、站内预约、内容发布与审核链路。

数据全部虚构，接口由浏览器内的 Mock 层接管，不连接任何后端。

**[→ 在线演示](https://hsrasterismer.github.io/project-arclight/)**

---

## 预览

### 首页

[![首页](preview/01-home.jpg)](https://hsrasterismer.github.io/project-arclight/index.html)

### 产品 · 三本书的 3D 场景

[![产品](preview/02-product.jpg)](https://hsrasterismer.github.io/project-arclight/product.html)

### 项目库 · 六张卡片进入六套独立设计的案例页

[![项目库](preview/03-cases.jpg)](https://hsrasterismer.github.io/project-arclight/build.html)

### 账户设置 · 会员权益与预约

[![账户设置](preview/04-account.jpg)](https://hsrasterismer.github.io/project-arclight/account.html)

### 系统说明 · 架构与工程

[![系统说明](preview/05-system.jpg)](https://hsrasterismer.github.io/project-arclight/system.html)

---

## 怎么跑起来

纯静态，无构建步骤：

```bash
git clone https://github.com/HSRAsterismer/project-arclight.git
cd project-arclight
python -m http.server 8099
# 打开 http://127.0.0.1:8099
```

也可以直接双击 `index.html`。

### 演示账号

```
手机号  13800000000
密码    demo12345
```

这是「已认证会员」账号，能看到蓝 V、企业信息与三项权益。也可以自己注册新号——数据只写进浏览器本地。

---

## 页面

| 页面 | 文件 | 说明 |
|---|---|---|
| 首页 | `index.html` | 6 屏叙述式首页、滚动吸附、开场动效 |
| 产品 | `product.html` | 三本书的 WebGL 场景，可悬停与点击 |
| 会员产品 | `arclight.html` | 开屏动画、3D 棱镜首屏 |
| 项目库 | `build.html` | 6 张卡片，进入 6 个独立设计的案例页 |
| 课程 | `courses.html` | 课程列表、播放器、学习进度 |
| 资讯 | `blog.html` · `article.html` | 列表与正文 |
| 会员中心 | `member.html` | 学习进度、权益概览 |
| 账户设置 | `account.html` | 资料、密码、企业认证、权益预约 |
| 登录 / 注册 | `login.html` · `register.html` | 图形验证码、会话保持 |
| 系统说明 | `system.html` | 架构、规模、发布链路、后台示意 |
| 404 / 隐私 | `404.html` · `privacy.html` | 兜底与声明 |

---

## 工程规模

| 项 | 数量 |
|---|---|
| 前台页面 | 15 |
| 前端主逻辑 | 2,278 行（`assets/js/app.js`） |
| 样式系统 | 3,536 行（`assets/css/style.css`） |
| 业务接口（原系统） | 20 个 |
| 后台接口（原系统） | 28 个 |
| 数据表 | 15 张 |
| 自动化测试脚本 | 188 个 |

---

## 哪些是真的，哪些是假的

**真的**

- 全部页面结构、样式系统、交互逻辑
- 3D 书本与棱镜首屏、开屏动画、滚动叙事
- 会员体系前端状态机（未登录 / 普通 / 会员 / 企业认证 / 子账号）
- 响应式布局（1440 / 1024 / 768 / 390 四档验证）

**假的**

- 品牌、合作方、云厂商、价格、联系方式、域名均为代号或占位
- 用户、预约、企业、课程数据为虚构
- `/api/*` 请求由 `assets/js/mock-api.js` 在浏览器内接管
- 课程播放使用公开示例视频

---

## 自动化检查

每次 push 会跑两件事（见 `.github/workflows/check.yml`）：

1. **死链检查**：扫描所有页面的 `href` / `src`，确认站内目标都存在
2. **运行时报错检查**：用无头 Chrome 打开每个页面，收集 `console.error` 与未捕获异常

本地也可以跑：

```bash
npm install
node scripts/check.mjs
```

---

## 许可

页面与代码仅作作品展示，其中的文案、图形与交互设计版权归作者所有。

# PLACEHOLDER

**一个内容与账户平台的**可交互作品集副本**（全部文案为占位内容）**

15 个页面、6 个独立设计的条目页、账户与额度体系、排期、内容发布与审核链路。

数据全部虚构，接口由浏览器内的 Mock 层接管，不连接任何后端。

**[→ 在线演示](https://hsrasterismer.github.io/project-arclight/)**

---

## 关于「占位」

这个仓库用于展示**设计与工程实现**，所以：

- 品牌、标识（logo）、产品名、导航里的业务名词，全部是占位（`PLACEHOLDER` / `PRODUCT-A` / `示例标识`）
- 页面文案统一替换为占位文字（标题占位 / 短文案占位 / 正文占位）
- 列表、卡片、条目、账户、额度等数据均为虚构
- 唯一保留真实信息的是**代码结构、样式系统、交互逻辑与工程指标**

---

## 预览

### 首页

[![首页](preview/01-home.jpg)](https://hsrasterismer.github.io/project-arclight/index.html)

### 产品 · 3D 场景

[![产品](preview/02-product.jpg)](https://hsrasterismer.github.io/project-arclight/product.html)

### 条目库 · 六张卡片进入六套独立设计

[![条目库](preview/03-cases.jpg)](https://hsrasterismer.github.io/project-arclight/build.html)

### 账户设置 · 额度与排期

[![账户设置](preview/04-account.jpg)](https://hsrasterismer.github.io/project-arclight/account.html)

### 系统说明 · 架构与工程

[![系统说明](preview/05-system.jpg)](https://hsrasterismer.github.io/project-arclight/system.html)

---

## 跑起来

纯静态，无构建：

```bash
git clone https://github.com/HSRAsterismer/project-arclight.git
cd project-arclight
python -m http.server 8099
# http://127.0.0.1:8099
```

也可以直接双击 `index.html`。

### 演示账号

```
手机号  13800000000
密码    demo12345
```

数据只写进浏览器本地（localStorage），不会上传。

---

## 页面

| 页面 | 文件 | 说明 |
|---|---|---|
| 首页 | `index.html` | 6 屏叙述式首页、滚动吸附、开场动效 |
| 产品 | `product.html` | 三本书的 WebGL 场景，可悬停与点击 |
| 产品详情 | `arclight.html` | 开屏动画、3D 棱镜首屏 |
| 条目库 | `build.html` | 6 张卡片，进入 6 个独立设计的条目页 |
| 列表 | `courses.html` | 列表、播放器、进度 |
| 资讯 | `blog.html` · `article.html` | 列表与正文 |
| 账户 | `member.html` | 进度、额度概览 |
| 账户设置 | `account.html` | 资料、密码、组织认证、额度与排期 |
| 登录 / 注册 | `login.html` · `register.html` | 图形验证码、会话保持 |
| 系统说明 | `system.html` | 架构、规模、发布链路、控制台示意 |
| 404 / 声明 | `404.html` · `privacy.html` | 兜底与声明 |

---

## 工程规模

| 项 | 数量 |
|---|---|
| 页面 | 15 |
| 前端逻辑 | 2,278 行（`assets/js/app.js`） |
| 样式系统 | 3,536 行（`assets/css/style.css`） |
| 业务接口（原系统） | 20 |
| 后台接口（原系统） | 28 |
| 数据表 | 15 |
| 自动化测试脚本 | 188 |

---

## 自动化检查

每次 push 会跑（见 `.github/workflows/check.yml`）：

1. **死链扫描**：所有页面的 `href` / `src`，确认站内目标存在
2. **运行时报错**：无头 Chrome 打开每个页面，收集 `console.error` 与未捕获异常

本地也可以跑：

```bash
npm install
node scripts/check.mjs
```

---

## 许可

页面与代码仅作作品展示；占位文案与占位图形可自由替换。

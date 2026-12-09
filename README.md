# PROJECT ARCLIGHT · 作品集副本

这是从一个真实上线项目导出的**脱敏可交互副本**，用来演示前端视觉、交互、信息架构与工程能力。

## 怎么打开

直接双击 `index.html` 即可（纯静态，不需要服务器、不需要联网后台）。

如果浏览器对本地文件有限制，可以起一个静态服务器：

```bash
# 任选一种
python -m http.server 8099
npx serve .
```

然后访问 <http://127.0.0.1:8099/index.html>。

## 演示账号

```
手机号  13800000000
密码    demo12345
```

这个账号是「已认证会员」，能看到蓝 V、企业信息与三项权益。
也可以自己注册新号——数据只写进你浏览器本地，不会上传。

## 包含哪些页面

| 页面 | 文件 | 说明 |
|---|---|---|
| 首页 | `index.html` | 6 屏叙述式首页，滚轮吸附、开场动画 |
| 产品 | `product.html` | 三本书的 3D 场景（WebGL），可悬停/点击 |
| 会员产品 | `arclight.html` | 开屏动画 + 3D 棱镜首屏 |
| 方法论 | `build.html` | 项目库，6 张卡片进入 6 套独立设计的案例页 |
| 课程 | `courses.html` | 课程列表 + 播放器 + 进度 |
| 资讯 | `blog.html` / `article.html` | 列表与正文 |
| 会员中心 | `member.html` | 学习进度与权益 |
| 账户设置 | `account.html` | 资料、密码、企业认证、ARC CORE 权益 |
| 登录 / 注册 | `login.html` / `register.html` | 图形验证码、会话保持 |
| 系统说明 | `system.html` | 架构、规模、发布链路、后台示意 |

## 哪些是假的

- **品牌**：`PROJECT ARCLIGHT` 为代号，真实品牌已移除
- **数据**：用户、预约、企业、课程均为虚构
- **接口**：`assets/js/mock-api.js` 在浏览器内接管所有 `/api/*` 请求
- **视频**：课程播放使用公开示例视频，不是真实课程内容
- **联系方式**：邮箱与微信均为占位

## 哪些是真的

- 全部页面结构、样式系统、交互逻辑
- 3D 书本与棱镜首屏、开屏动画、滚动叙事
- 会员体系的前端状态机（登录态、会员态、认证态、子账号态）
- 响应式布局（1440 / 1024 / 768 / 390 四档验证过）

## 目录

```
portfolio/
  index.html … system.html     15 个页面
  cases/                       6 个独立设计语言的案例页
  assets/css/style.css         3,536 行样式系统
  assets/js/app.js             2,278 行前端逻辑
  assets/js/mock-api.js        Mock 接口层（仅演示用）
  assets/data/*.js             内容数据
  assets/img / vendor / media  图片、Three.js、开屏视频
  _shots/                      预览截图
```

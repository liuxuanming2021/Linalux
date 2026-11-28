# Linalux 官网（静态站）

Minecraft 1.16.5 纯净粘液生存服务器 **Linalux** 的官方网站。纯静态 HTML / CSS / JS，
没有构建步骤、没有第三方依赖，把整个目录丢到任何静态托管（GitHub Pages、Cloudflare Pages、
Nginx、OSS）即可访问。

- 官网：<https://nalxer.top/>（GitHub Pages，仓库 [liuxuanming2021/Linalux](https://github.com/liuxuanming2021/Linalux)）
- 服务器地址：`Linalux.nalxer.top`
- QQ 群：`755616372`
- 服主：`Linux582021`

## 目录结构

```
LinaluxWeb/
├── index.html            首页（首屏 / 特色 bento / 玩法 / 进服 / 规则梯度 / 社区）
├── rules.html            玩家行为规范（7 章 + 三档惩罚表 + 粘性目录）
├── sponsor.html          赞助页（仅微信收款码）
├── download.html         下载页（Android APK / iOS 13+ 原生版 / iOS 12 兼容版）
├── download/             安装包本体（页面按钮直接链到这里，点击即下载）
│   ├── LinuxAPP-android.apk                    3.2 MB
│   ├── LinuxAPP-ios-native-unsigned.ipa        3.3 MB（iOS 13+）
│   └── LinuxAPP-ios12-unsigned.ipa            16.0 MB（iOS 12 及以下）
├── assets/
│   ├── site.css          全站样式（设计变量、组件、三个断点）
│   ├── v3.css            深色首屏 / 状态条 / App 区块 / 下载页等 v3 增量样式
│   ├── site.js           复制、移动端菜单、滚动入场、回到顶部、在线状态、目录高亮
│   └── img/
│       ├── hero.jpg      首屏画面（1920×1080）
│       ├── server-icon.png   服务器图标（64×64，favicon + 导航 logo）
│       ├── icon-192.png  iOS 主屏图标
│       ├── icon-512.png  og:image / 大图标
│       └── wechat.jpg    微信收款码（赞助页）
├── .nojekyll             让 GitHub Pages 原样发布（不套 Jekyll）
└── README.md
```

## 改内容时改哪里

1. **服务器地址** —— 三处：
   - `index.html`：首屏按钮、浮动地址卡、进服第二步的 `copy-chip`、社区卡片、页脚 `data-copy`；
   - `rules.html` / `sponsor.html`：页脚 `data-copy`；
   - `assets/site.js` 第 10 行 `var serverHost = 'Linalux.nalxer.top';` —— 只影响首页「服务器状态」
     的在线人数查询（走 `api.mcsrvstat.us`），查不到时保持「开放中」。
2. **QQ 群号** —— `index.html` 社区卡片 + 页脚、`rules.html` 申诉流程与页脚。
3. **赞助收款码** —— 替换 `assets/img/wechat.jpg`（保持文件名即可，建议正方形或稍高）。
4. **服务器图标** —— 替换 `assets/img/server-icon.png`，再同步生成 `icon-192.png` / `icon-512.png`。
5. **App 安装包** —— 三个按钮直接指向 `download/` 里的文件，点击就从站点下载，无需登录。
   有新构建时，用同名文件覆盖下面三个即可（页面上的文件大小文案顺手改一下）：
   - `download/LinuxAPP-android.apk`（Android）
   - `download/LinuxAPP-ios-native-unsigned.ipa`（iOS 13+）
   - `download/LinuxAPP-ios12-unsigned.ipa`（iOS 12 及以下）
   构建来源是 [liuxuanming2021/LinuxAPP](https://github.com/liuxuanming2021/LinuxAPP/actions) 的 GitHub Actions。
6. **配色** —— `assets/site.css` 顶部 `:root` 的 `--sky-*` 与 `--navy`，改这几个变量即可全站换色。
7. **新增页面** —— 复制任意页的 `header` / `footer` 两段（导航与页脚在所有页面保持一致），
   记得把当前页的 `class="is-active"` 放到对应链接上。

## 本地预览

```bash
cd LinaluxWeb
python -m http.server 8899 --bind 127.0.0.1
# 打开 http://127.0.0.1:8899/
```

直接双击 `index.html` 也能看，但「复制地址」在 `file://` 下会退化到兼容方案，
在线状态查询不会发起（只有 `http(s)` 才查）。

## 部署（当前方案：GitHub Pages）

站点已经发布在 **<https://nalxer.top/>**：

- 仓库：`liuxuanming2021/Linalux`，`main` 分支根目录，`.nojekyll` 已就位；
- 自定义域名：仓库根目录 `CNAME` 内容为 `nalxer.top`，Pages 里设置为该域名并开启 Enforce HTTPS；
- DNS（域名商处）：
  - `@` → A `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
  - `www` → CNAME `liuxuanming2021.github.io`
  - 可选 AAAA → `2606:50c0:8000::153`、`2606:50c0:8001::153`、`2606:50c0:8002::153`、`2606:50c0:8003::153`

改完推 `main` 即自动构建（Actions 里的 `pages build and deployment` 跑完约 30~60 秒）。
`download/` 里的安装包会一起发布，单文件远小于 Pages 的 100 MB 上限。

其它托管也行：Cloudflare Pages / Vercel 构建命令留空、输出目录填本目录；自有服务器把目录丢到
Nginx 的 `root`（全是静态文件，页面间用相对链接）。

上线后建议自测：首页三个断点（桌面 / 平板 / 手机）、复制按钮 toast、导航锚点、
`rules.html` 手机端顶栏下方的横向目录条、`sponsor.html` 收款码能否长按识别。

## 说明

页面里的服务器名、群号、赞助文案均可直接编辑文本；本站不采集任何用户数据，
唯一的对外请求是首页的 `api.mcsrvstat.us` 在线状态查询（失败时静默降级）。
站点与 Mojang Studios / Microsoft 无隶属关系；服务器规则最终解释权归服主 Linux582021 所有。

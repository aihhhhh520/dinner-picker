# 今晚吃啥 · 时令晚餐选择器

移动端 H5 网页，四种推荐模式解决"晚餐选择困难症"。

## 四种推荐模式

| 模式 | 说明 |
|------|------|
| 🎲 随机 | 从全部~400道菜中随机抽一道，附带季节/节日标签 |
| 🌸 季节 | 按春/夏/秋/冬筛选时令菜品 |
| 🎉 节日 | 按春节/元宵/清明/端午/中秋/冬至/腊八筛选节日特色菜 |
| 🍽️ 套餐 | **三菜一汤** 或 **两菜一汤** 随机搭配，菜不重样 |

## H5 部署指南

### 方案一：Vercel（推荐，免费 HTTPS + 自动部署）

1. **注册 Vercel 账号**：打开 https://vercel.com，用 GitHub 登录
2. **安装 CLI**（可选）：
   ```bash
   npm install -g vercel
   ```
3. **部署**：
   ```bash
   cd dinner-h5
   vercel --prod
   ```
4. **绑定域名**：Vercel 控制台 → Project → Settings → Domains → 添加自定义域名

### 方案二：Netlify（拖拽部署）

1. 打开 https://netlify.com 并登录
2. 将 `dinner-h5/` 文件夹直接拖拽到 Netlify 的 Deploy 区域
3. 自动生成公网链接，可绑定自定义域名

### 方案三：腾讯云静态托管

1. 进入 https://console.cloud.tencent.com/tcb/hosting
2. 上传 `dinner-h5/` 目录下所有文件
3. 绑定域名，开启 HTTPS

### 方案四：微信小程序内嵌

1. 将整个 `dinner-h5/` 目录上传到你的服务器（支持 HTTPS）
2. 微信小程序用 `<web-view src="https://你的域名/index.html">` 嵌入
3. 注意微信小程序 `web-view` 需要配置业务域名白名单

### 方案五：移动端本地测试

```bash
# 本机启动服务
cd dinner-h5
python -m http.server 8080

# 查看本机局域网 IP（Windows）
ipconfig
# 找到 IPv4 地址，例如 192.168.1.100

# 手机浏览器打开
# http://192.168.1.100:8080
```

## 项目结构

```
dinner-h5/
├── index.html        # 主页面（微信分享 og 标签已配置）
├── manifest.json     # PWA 配置（添加到手机桌面）
├── sw.js             # Service Worker（离线缓存）
├── README.md         # 本文件
├── css/
│   └── style.css     # 移动端自适应样式
├── js/
│   ├── data.js       # 菜单数据（约400道菜，含季节/节日标注）
│   ├── logic.js      # 核心逻辑（随机、筛选、组合、localStorage）
│   └── ui.js         # 界面渲染与交互事件
└── icons/
    ├── icon-192.svg  # PWA 图标 192px
    └── icon-512.svg  # PWA 图标 512px
```

## 自定义菜单

编辑 `js/data.js` 中的 `menu` 数组：

```javascript
{ name: "菜名", season: ["春","夏","秋","冬"], festival: "春节" }
```

- `season`：数组，所属季节，可多季
- `festival`：节日专属（空字符串表示非节日菜）
- 菜品分类由程序自动判断（含"汤/羹"→汤，含"饭/面/粉/饺"→主食，其余→菜）

## 技术栈

- 原生 HTML5 + CSS3 + ES6+ JavaScript
- PWA（manifest.json + Service Worker）
- localStorage 本地持久化（try-catch 防隐私模式报错）
- 移动端自适应（viewport-fit=cover + safe-area-inset）
- 微信分享优化（og:title / og:description / og:image）

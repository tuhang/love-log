# Love Log

电影画册风格的开源情侣时光纪念馆：内置 **GPU 实时 WebGL 光影着色器**、**View Transitions 圆形涟漪双主题切换（昼光画册 / 子夜星幕）**、实时 Temporal 恋爱时钟、3D 胶片暗房展廊、百事手记与复古电影票根 PNG 导出，支持本地一键运行与 **GitHub Actions 自动部署到 GitHub Pages**。

在线访问:
- Cloudflare 专属域名: [https://love.hangtu.top/](https://love.hangtu.top/)
- GitHub Pages 镜像: [https://tuhang.github.io/love-log/](https://tuhang.github.io/love-log/)

## 视觉与交互特性

- **GPU 实时光影背景**: 自研轻量 GLSL 片元着色器，在昼光模式呈现流光瓷白丝绸波纹，在星幕模式切换为深蓝绯红星云与微烁星尘，并跟随指针柔和流动（支持顶部一键暂停）。
- **双主题圆形涟漪切换**: 遵循系统明暗偏好，点击顶部主题按钮触发 `View Transitions` 圆形涟漪扩散切换，支持防闪烁首屏加载与跨标签页同步。
- **电影画册首屏**: 雕塑感衬线大字计时器 + 细线实时秒表 + 可交互 3D 重叠双人肖像画框 + 磁吸物理按钮。
- **轨道纪念日全景**: 自动计算下一个整百天（100 / 520 / 1000 / 1314 天等）与双方生日、周年纪念，附带 SVG 轨道进度环，纪念日当天自动燃放礼花。
- **宽屏光影纪事 & 3D 暗房展廊**: 左侧粘性目录筛选回忆章节，3D 景深 Coverflow 胶片展廊支持接触印相缩略条切换与原生 `<dialog>` 全屏灯箱。
- **百事手记 & 纪念票根压印**: 双栏极简手记支持本地打卡持久化；内置复古艺术影院票根设计，一键将当前相恋天数与短笺导出为高清 PNG。
- **内置环境电钢伴奏 & 在线定制**: 点击配乐按钮播放内置 Web Audio 温暖和弦（也可配置自定义 MP3），点击设置图标即可在线修改资料并一键复制 JSON。

## 本地运行

需要 Node.js 20+：

```bash
git clone https://github.com/tuhang/love-log.git
cd love-log
npm install
npm run dev
```

本地预览生产构建产物：

```bash
npm run build
npm run preview
```

## 三步上线你的专属站点 (GitHub Pages)

1. **Fork 本仓库** 到你的 GitHub 账号。
2. **自定义内容**:
   - 编辑 `src/config/couple.ts`，修改双方昵称、相恋日期、纪念日、光影纪事、胶片相册与愿望清单（或先在网页中点击「定制你们的纪念册」实时预览并复制 JSON）。
   - 替换 `public/images/` 下的示例摄影图片（`partner1.jpg`、`partner2.jpg`、`memory-*.jpg`）。
3. **开启 GitHub Pages**:
   - 进入仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
   - 推送提交到 `main` 分支（或在 Actions 页面手动运行 `Deploy to GitHub Pages`），完成后即可访问 `https://<你的用户名>.github.io/love-log/`。

## 部署到 Cloudflare（推荐，支持专属域名）

项目已内置 `cloudflare.config.ts`（Workers Static Assets）：

```bash
# 预检部署
npm run deploy:cf:dry

# 一键部署到 Cloudflare 并自动绑定自定义域名
npm run deploy:cf
```

如需在推送 `main` 时由 GitHub Actions 自动同步部署到 Cloudflare，在仓库 **Settings → Secrets and variables → Actions** 中添加 `CLOUDFLARE_API_TOKEN`（可选 `CLOUDFLARE_ACCOUNT_ID`）即可，仓库已自带 `.github/workflows/deploy-cloudflare.yml`。

## 分支说明

- `main`: 电影画册高定版（WebGL 着色器 + 3D 暗房展廊 + 纪念票根）
- `feat/v2-classic`: 上一版卡片式经典实现归档

## 开源协议

[MIT License](LICENSE)

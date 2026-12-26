# Love Log

一个开箱即用的情侣时光纪念册，支持 **晨曦 / 星空双主题一键切换**、实时秒级恋爱时钟、纪念日倒计时、互动故事时间轴、拍立得照片灯箱、愿望清单打卡与 **GitHub Actions 自动部署到 GitHub Pages**。

在线访问: [https://tuhang.github.io/love-log/](https://tuhang.github.io/love-log/)

## 功能亮点

- **双主题一键切换**: 跟随系统明暗偏好，顶部一键切换「晨曦浅色」与「星空深色」，内置防闪烁首屏脚本与跨标签页同步。
- **动态氛围背景**: 浅色柔光微粒、深色星空与偶发流星，点击页面空白处绽放爱心粒子，并提供顶部动效暂停/播放控制。
- **实时恋爱时钟**: 基于 `Temporal`（不支持环境自动按需加载 `temporal-polyfill`）精确计算年、月、天、时、分、秒与总天数。
- **3D 视差情侣舞台**: 鼠标悬停呈现细腻的 3D 倾角与光泽跟随效果，头像缺失自动优雅降级为首字母卡片。
- **纪念日倒计时**: 自动计算下一个整百天（100 / 520 / 1000 / 1314 天等）及双方生日、周年纪念，当天自动燃放礼花。
- **故事时间轴 & 拍立得相册**: 支持按标签筛选与全文展开，点击照片打开原生 `<dialog>` 沉浸式灯箱（支持键盘左右键与点击遮罩关闭）。
- **愿望清单 & 纪念卡片导出**: 点击清单条目即可打卡并持久化到本地浏览器；支持一键将当前情话与纪念天数导出为高清 PNG 卡片。
- **内置环境伴奏 & 实时定制面板**: 点击音乐按钮播放内置温暖电钢和弦（也可配置自定义 MP3），点击设置图标即可在线修改昵称/日期并导出 JSON 配置。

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
   - 编辑 `src/config/couple.ts`，修改双方昵称、相恋日期、纪念日、故事、相册与愿望清单（也可以先在网页里点「定制你们的主页」实时预览并复制 JSON）。
   - 替换 `public/images/` 下的示例图片（`partner1.jpg`、`partner2.jpg`、`memory-*.jpg`）。
3. **开启 GitHub Pages**:
   - 进入仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
   - 推送任意提交到 `main` 分支（或在 Actions 页面手动触发 `Deploy to GitHub Pages`），稍等约 30 秒即可通过 `https://<你的用户名>.github.io/love-log/` 访问。

## 技术栈

- Vite 6 + React 18 + TypeScript
- Tailwind CSS v4 + Motion (`motion/react`) + Phosphor Icons
- Temporal API (`temporal-polyfill` 按需回退) + Canvas Confetti + `html-to-image`
- GitHub Actions (`actions/deploy-pages`)

## 开源协议

[MIT License](LICENSE)

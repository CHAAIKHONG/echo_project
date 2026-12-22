# 盲区调查局 · Blindspot Bureau

你看到的只是一部分。说出来，拼起来，破案。

1–6 人合作侦探解谜，在浏览器里直接玩：**https://chaaikhong.github.io/echo_project/**

- 3 条故事线，9 个案子，15 种锁，答案每次都不同
- 每日谜案（全世界同一份）和无限的随机悬案
- 房间码联机、内置语音、聊天、共用笔记、标记；一个人也能玩，带三片镜片
- 3D 第一人称和俯视随时切换，电脑和手机都行，中文 / English

*A co-op detective puzzle game for 1–6 players. Every document can be read through only one colour of lens, so you have to talk. Plays in the browser, in English and Chinese.*

## 开发

需要 Node 24。

```
npm install
npm start               # 打包并在 http://localhost:8173 打开
npm test                # 每个案子在 2–6 人时都可解、答案唯一
npm run e2e             # 用真的 Chrome 通关每个案子
npm run e2e:online      # 两个浏览器经过 Firebase 一起通关
npm run e2e:portal      # CrazyGames 版本，用模拟的 SDK
npm run build           # dist/web，放到 gh-pages 分支
npm run build:crazygames
```

- `js/levels.js` 案子和故事，`js/puzzles.js` 谜题，`js/docs.js` 文件画面，`js/locks.js` 锁具
- `js/scenery.js` 场景，`js/textures.js` 全部由程序画出来的材质，`js/audio.js` 全部由程序合成的音乐和音效
- `js/platform.js` 网页、CrazyGames、桌面版的差别都在这里
- 加案子：在 `js/levels.js` 某条故事线的 `levels` 里加一项，然后跑 `npm test`

## 联机设置（Firebase）

`js/firebase-config.js` 放 Firebase 网页设置，`database.rules.json` 放到 Realtime Database 的 Rules，并启用 Anonymous 登录。设成 `null` 就只剩单人和本机测试。

## 广告（可选）

`js/links.js` 的 `ADSENSE_CLIENT` 是空的时候，网页版没有广告，所有案子玩过上一个就能打开。填上通过 Google H5 Games Ads 审核的编号后，每条故事线 `free` 之后的案子会封存，看一支广告或上一案拿三星就能打开。在网址后面加 `?ads=test` 可以用 Google 的示范广告试玩。

## 已知限制

- 免费的 Firebase 方案同时最多 100 人连线。
- 语音是玩家之间直连，有些公司或手机网络会连不上，这时用文字聊天。
- 答案在玩家的浏览器里计算，懂程序的人可以作弊。
- 拿到房间码的人就能进大厅。最后一个人从菜单离开时房间会删除；大家直接关掉网页的话，房间会留在数据库里。

## 授权

标题字体 ZCOOL QingKe HuangYou 使用 SIL Open Font License（`tools/fonts/OFL.txt`）。Three.js 使用 MIT，Firebase SDK 使用 Apache 2.0。

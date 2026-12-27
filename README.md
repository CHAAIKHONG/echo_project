# 盲区调查局 · Blindspot Bureau

你看到的只是一部分。说出来，拼起来，破案。

1–6 人合作侦探解谜，在浏览器里直接玩：**https://chaaikhong.github.io/echo_project/**

- 4 个主题（旧档案馆、空间站、侦探、矿井），每个 6 关，共 24 关。每个主题有自己的谜题，答案每次都不同
- 每道锁的线索和人数一样多：两个人两条，四个人四条
- 第一次玩先上一课新手教学，卡住了有一步一步的提示
- 每日谜案（全世界同一份）和每个主题的随机案子
- 新房间从第一关开始，房间就是存档，下次可以继续
- 房间码联机、内置语音、聊天、共用笔记、标记；一个人也能玩，带三片镜片
- 第一人称和第三人称随时切换（按 V），电脑和手机都行，中文 / English

*A co-op detective puzzle game for 1–6 players. Every document can be read through only one colour of lens, so you have to talk. Plays in the browser, in English and Chinese.*

## 开发

需要 Node 24。

```
npm install
npm start               # 打包并在 http://localhost:8173 打开
npm test                # 每个案子在 2–6 人时都可解、答案唯一；统计的名字都符合数据库规则
npm run e2e             # 用真的 Chrome 通关每个案子
npm run e2e:online      # 两个浏览器经过 Firebase 一起通关
npm run e2e:portal      # CrazyGames 版本，用模拟的 SDK
npm run build           # dist/web，放到 gh-pages 分支
npm run build:crazygames
npm run build:meta        # Facebook 小游戏，把 dist/meta 里面的东西打包成 zip
npm run e2e:meta          # Facebook 版本，用模拟的 SDK 和一样严格的网址限制
```

- `js/levels.js` 主题、案子和故事；谜题在 `js/puzzles-archive.js`、`puzzles-station.js`、`puzzles-detective.js`、`puzzles-mine.js`
- `js/docs.js` 线索画面，`js/locks.js` 锁具，`js/pictures.js` 两边共用的图
- `js/rooms.js` 房间存档
- `js/scenery.js` 场景，`js/textures.js` 全部由程序画出来的材质，`js/audio.js` 全部由程序合成的音乐和音效
- `js/platform.js` 网页、CrazyGames、Facebook、桌面版的差别都在这里
- 加案子：在 `js/levels.js` 某个主题的 `levels` 里加一项，然后跑 `npm test`
- 主题照片：改了场景以后跑 `node tools/build.mjs test && node tools/photos.mjs`，照片存到 `img/`

## 联机设置（Firebase）

`js/firebase-config.js` 放 Firebase 网页设置，`database.rules.json` 放到 Realtime Database 的 Rules，并启用 Anonymous 登录。设成 `null` 就只剩单人和本机测试。

## 后台

`admin.html` 是站长的后台：访客、开局、每一关的过关率、从哪里来、几点最多人。打开它，照着页面上的步骤开启邮箱登录，再把它给你的规则贴到 Realtime Database 的 Rules。`database.rules.json` 里的 `OWNER_UID` 就是站长账号的编号，换掉以前没有人能看数据。

`js/stats.js` 只送匿名的总数。`js/consent.js` 是 Cookie 提示：玩家还没选以前，只数不需要在设备上留记号的东西；选“只要必要的”就什么都不数。`admin.html?demo=1` 用示范数据看样子。

## 广告（可选）

都在 `js/links.js`。

- `ADSENSE_CLIENT`：填上以后，网页会带着 Google 审核要看的编号，也会生成 `ads.txt`。
- `H5_ADS`：Google H5 Games Ads 也通过了才改成 `true`。这时每个主题 `free` 之后的案子会封存，看一支广告或上一案拿三星就能打开。在这之前网页游戏没有广告，所有案子玩过上一个就能打开。
- `META_ADS`：Facebook 版的广告位编号。空的就没有广告。
- `SITE_URL`：搬到自己的网址以后填上，旧网址的玩家会带着存档自动过去。

在网址后面加 `?ads=test` 可以用 Google 的示范广告试玩。

## 已知限制

- 免费的 Firebase 方案同时最多 100 人连线。
- 语音是玩家之间直连，有些公司或手机网络会连不上，这时用文字聊天。
- 答案在玩家的浏览器里计算，懂程序的人可以作弊。
- 拿到房间码的人就能进大厅。
- 房间会留在数据库里当存档，直到房里每个人都在“继续上次的房间”那里按删除。清掉浏览器资料的人看不到自己的存档列表，但输入房间码还是进得去。

## 授权

标题字体 ZCOOL QingKe HuangYou 使用 SIL Open Font License（`tools/fonts/OFL.txt`）。Three.js 使用 MIT，Firebase SDK 使用 Apache 2.0。

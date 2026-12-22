# ECHO · 回声

网页版合作调查解谜游戏。2–6 人，每个人看到的只是一部分线索，要靠沟通破关。

- 3 条故事线 × 3 关 = 9 关
- 3D 第一人称和 2D 俯视随时切换，电脑和手机都能玩
- 中文 / English
- 房间码联机、内置语音、文字聊天、团队笔记本、标记
- 纯静态网页，不需要编译

## 设置联机（Firebase，免费）

没设置时游戏是“本机测试模式”：只有同一个浏览器的多个标签页能互相看到。

1. 打开 https://console.firebase.google.com ，用 Google 账号登录，**创建项目**（Google Analytics 可以关掉）。
2. 左侧 **Build → Authentication → Get started → Sign-in method**，启用 **Anonymous（匿名）**。
3. 左侧 **Build → Realtime Database → Create database**，选离你近的地区（例如 Singapore），用 **locked mode**。
4. 在 Database 的 **Rules** 页，把 `database.rules.json` 的内容贴进去，按 **Publish**。
5. 项目设置（齿轮）→ **Your apps → Web（`</>`）**，注册应用，复制它给出的 `firebaseConfig`。
6. 贴进 `js/firebase-config.js`，替换掉 `export const firebaseConfig = null;`。确认里面有 `databaseURL` 这一行。
7. 在 **Authentication → Settings → Authorized domains** 加上 `你的用户名.github.io`。

## 放到 GitHub Pages

仓库里放这个文件夹的全部内容，然后 **Settings → Pages → Deploy from a branch → main / (root)**。

## 本机运行

```
npm start      # http://localhost:8173
npm test       # 检查每一关在 2–6 人时都可解
```

直接双击 `index.html` 打不开（浏览器不允许本地文件载入模块），要用上面的命令或 GitHub Pages。

## 已知限制

- 语音是玩家之间直连，只用公共 STUN 服务器；部分公司网络或手机网络可能连不上，这时改用文字聊天或微信语音。
- 谜题答案在玩家浏览器里计算，懂代码的人可以作弊。适合朋友之间玩，不适合排行榜比赛。
- 拿到房间码的人就能进大厅，房间数据不会自动清除。

## 加关卡

关卡和故事在 `js/levels.js`，谜题类型在 `js/puzzles.js`。往某条故事线的 `levels` 里加一项就会出现在大厅。加完跑 `npm test`。

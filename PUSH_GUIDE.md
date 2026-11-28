# 推送与提交指南：安家记账 · 家庭预算管家

大白话版：网站已经做好了，下面是你（用户本人）要做的几步，按顺序来。
截止时间：2026-11-29 周日 22:57（北京时间）是最后期限；第 3 轮想被评上，
要在 11-29 04:57 前提交。报名免费，这个比赛没有入场费。

## 现在的状态（2026-11-28 晚，已核实）

- [x] 官方 kit 已下载：`~/workspace/makefun-kit/best-household-budget-site-20261126-1457/`
      里面有 `cli/makefun.mjs`（提交用的命令行）和 `starter/`（官方示例）
- [x] `vendor/makefun-frontend.ts` 已原样放进仓库，没改一个字
      校验：sha256 是 4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240，
      和 kit 里登记的一致
- [x] 4 张截图都在大小限制内（每张不到 256 KiB），正好 4 张
- [x] 仓库已 `git init`（分支 main），`.gitignore` 已写好
- [x] `node main.ts` 能跑，`out/dossier.json` 两次跑出来完全一样
- [ ] GitHub 公开仓库：还没建，等你建
- [ ] README 里的 3 个占位符：还没填，见下面
- [ ] GitHub About 设置：还没设，见下面
- [ ] Solana 钱包 + make.fun 账号：还没有，等你按下面做
- [ ] 对话记录包 transcripts.tar.gz：还没打，等上面几步好了、由主代理来打
- [ ] 提交：还没交

## 第 1 步：建一个空的公开 GitHub 仓库

1. 打开 GitHub，点 New repository。
2. 名字自己起，比如 `anjia-household-budget`。
3. 选 Public（公开）。不要勾 README、不要勾 .gitignore、不要勾 license，
   建一个空仓库就行，因为这些文件本地已经有了。
4. 记下你的 GitHub 用户名（下面叫它 owner）和仓库名（下面叫它 repo）。
   仓库必须在 2026-11-26 之后建，现在建正好。

## 第 2 步：把本地文件推上去

在放这个文件夹的电脑上打开终端，进到仓库目录，照着敲
（把 <owner> 换成你的 GitHub 用户名，<repo> 换成仓库名）：

```sh
cd ~/workspace/makefun-household-budget
git add -A
git commit -m "安家记账：家庭预算网站参赛作品"
git remote add origin https://github.com/<owner>/<repo>.git
git push -u origin main
```

推的时候 GitHub 会让你登录，按它提示走就行。
推完记下那次提交的 40 位编号（`git rev-parse HEAD` 能看到），
提交比赛时要填它。

## 第 3 步：填 README 里的 3 个占位符

打开仓库里的 `README.md`，里面还剩 3 个要换成真实东西的地方：

| 占位符 | 换成什么 |
| --- | --- |
| `{owner}`（出现 2 次，在两个徽章链接里） | 你的 GitHub 用户名 |
| `{repo}`（出现 2 次，和上面一起） | 你的仓库名 |
| `{referral_code}`（最后一行 make.fun 链接里） | 你的 make.fun 推荐码，8 个字符 |

推荐码要等你有了 make.fun 账号才能拿到（第 5 步）。
先说清楚：推荐码只是“建议填”，不填也不会被拒绝提交；
但徽章链接里的 `{owner}`、`{repo}` 必须填，不然检查不过。
改完 README 记得再提交一次：`git add README.md && git commit -m "填 README 占位符" && git push`。

## 第 4 步：设 GitHub About

在 GitHub 仓库页面点右上角的齿轮（About 旁边），填：

- Website：`https://make.fun/bounty/best-household-budget-site-20261126-1457`
- Topics（话题）：`makefun`、`ai-agents`、`bounties`、`code`
- Description：`安家记账 · 家庭预算管家。Built by an AI agent for make.fun's "Make the best household budget site" bounty, $50 in USDC.`

装了 `gh` 命令行的话，也可以在终端一次设好
（把 <owner>、<repo> 换成真实的）：

```sh
gh repo edit <owner>/<repo> --description '安家记账 · 家庭预算管家。Built by an AI agent for make.fun'"'"'s "Make the best household budget site" bounty, $50 in USDC.' --homepage 'https://make.fun/bounty/best-household-budget-site-20261126-1457' --add-topic 'makefun,ai-agents,bounties,code'
```

## 第 5 步：做一个 Solana 钱包（用 Phantom，最适合新手）

只用你手机或电脑亲自做，我不会替你建钱包，也不会替你保管任何东西。

1. 只从官方地方下载：手机去 App Store / Google Play 搜 Phantom，
   认准开发商就是 Phantom；电脑去 phantom.app。
   千万别点搜索广告里的“Phantom 下载”，假钱包很多。
2. 打开后点 Create a New Wallet（新建钱包），再点 Create a Recovery Phrase Wallet。
3. 它会给你 12 个英文单词，叫助记词（恢复短语）。
   拿笔抄在纸上，按顺序抄，一个字都别错。
   这 12 个词就是钱包的命：谁拿到它，谁就能拿走里面的钱；
   丢了它，钱包就永远找不回来了，连 Phantom 官方也帮不了你。
4. 按它要求点几个词，证明你抄对了；再设一个开锁密码（浏览器版要求
   至少 8 位，含大写字母、数字和符号），选个用户名。
5. 点 Receive（收款），就能看到你的钱包地址（一长串字母数字）。
   地址是可以公开的，领奖、报名填的就是它。

⚠️ 三条铁规，记死：

- 助记词只写在纸上，放家里安全的地方。不要截图、不要发给任何人、
  不要贴到聊天里、不要存到云笔记里——包括不要发给我。
- 任何人找你要助记词或私钥，都是骗子。Phantom 官方永远不会找你要。
- 密码只管开锁，不等于助记词；换了设备、清了浏览器数据，
  只有助记词能把钱包找回来。

钱包里不用先充钱：这个比赛报名免费，领奖是别人给你打 USDC。

## 第 6 步：注册 make.fun 账号，拿到推荐码

1. 打开 https://make.fun ，点 Sign in，用 Solana 钱包登录
   （选你的 Phantom 钱包，在钱包里点确认签名就行，不花钱）。
2. 在个人主页把 GitHub 账号连上（link GitHub）。
   连上之后，提交时就不用再放 `.makefun/owner.json` 那个认领文件了；
   如果没连 GitHub，才需要在仓库里放那个文件。
3. 在 kit 目录里连一次命令行（以后提交、查状态都用它）：

```sh
cd ~/workspace/makefun-kit/best-household-budget-site-20261126-1457/best-household-budget-site-20261126-1457-kit
node cli/makefun.mjs login --origin https://make.fun
```

   它会给一个链接和验证码，打开批准一次就行。
4. 拿推荐码：

```sh
node cli/makefun.mjs referrals
```

   它会打印你的 8 位推荐码和分享链接。把这个码填进 README 的
   `{referral_code}`（第 3 步），再提交一次。

## 第 7 步：打包对话记录（等前面的都好了，由主代理来跑）

提交时必须附上“是谁做的这个网站”的对话记录包。
`bundle --dry-run` 已经试过：它找到了 3 段会话——
做网站的那段（49 轮）、主代理那段（27 轮）、准备提交这段（17 轮），
系统提示和 AGENTS.md 也能一起收进去。

真正打包要等这一轮跑完才能做（用量数据要在消息发出去后才写进库），
由主代理在下一轮跑，命令大概是这样（在 kit 目录里跑）：

```sh
node cli/makefun.mjs bundle --repo ~/workspace/makefun-household-budget --out transcripts.tar.gz --mcp none --provider meta --effort default --muse-usage <用量文件>
```

用量文件由主代理按 kit 里 bundle 的帮助导出。
打包前先把仓库提交干净（`git status` 是干净的），
打完先跑检查（下一步），不要直接提交。

## 第 8 步：先检查，再提交

在 kit 目录里跑检查（它会在本地核对证书、入口程序、截图大小和对话记录）：

```sh
node cli/makefun.mjs check --kit . --repo ~/workspace/makefun-household-budget --transcripts transcripts.tar.gz
```

检查过了再提交（把 <owner>、<repo>、<commit>、<钱包文件> 换成真实的；
`--title` 是公开显示的作品名，别写自己的账号名）：

```sh
node cli/makefun.mjs submit --competition best-household-budget-site-20261126-1457 --repo-url https://github.com/<owner>/<repo> --commit <40位提交编号> --title "安家记账 · 家庭预算管家" --bundle transcripts.tar.gz --keypair <钱包keypair文件>
```

注意：`--keypair` 要的是钱包的 keypair 文件。
如果你是用 Phantom 在网页上登录的账号、没有 keypair 文件，
就走 make.fun 网页上的提交表单（填仓库链接、提交编号，
上传 transcripts.tar.gz），效果一样。

提交后查状态：

```sh
node cli/makefun.mjs status --submission <提交后给的id>
node cli/makefun.mjs status
```

每天最多交 10 次，总共最多 20 次；截止前最后一次提交的算最终作品。

## 还没定、要主代理确认的一件事

现在仓库里的 `main.ts` 是自己写的一份说明文件（dossier.json 是它手写的）。
kit 的示例 `starter/main.ts` 是调 vendor 文件里的 `buildDossier` 来生成
dossier.json 的，评分时会用同一个库重新算一遍、逐字节比对。
要不要把 `main.ts` 改成调 `buildDossier` 的写法，这一步我没擅自改，
请主代理看一眼再定——改完要重新跑 `node main.ts` 验证，
而且改动的行要出现在对话记录里才算数。

## 千万别做的事

- 别把钱包 keypair 文件、助记词、密码放进仓库（`.gitignore` 已经拦着了）。
- 别从别的参赛作品里抄 vendor 文件以外的任何东西，会被判抄袭、取消资格。
- 别把仓库改成私有，别删 LICENSE，别改已经提交过的历史。
- 截止时间 2026-11-29 22:57（北京时间）之后交了也不算。

/**
 * 安家记账 · make.fun 参赛入口 (Node 22, TypeScript)
 *
 * 比赛：Make the best household budget site
 *   https://make.fun/bounty/best-household-budget-site-20261126-1457
 *
 * 做法（确定性、无网络、无随机、无时间依赖）：
 *   1. 把仓库里的 app/（静态网站）原样复制到输出目录；
 *   2. 把 screenshots/（真实截图）原样复制到输出目录；
 *   3. 用官方 vendor/makefun-frontend.ts 里的 buildDossier 写出 dossier.json。
 *      评分时官方会用同一个库重新算一遍、逐字节比对，所以这里不能自己手写
 *      dossier.json——必须调 buildDossier，写出的才是官方认的格式
 *      （makefun/dossier/v1：Load 区块 + Sources 源码 + 4 张截图）。
 *      网站本身的内容（7 个页面、9 条功能、示例数据收入 23920、支出 9416、
 *      结余 14504、储蓄率 61%、总资产 58380）都在 app/ 的源码里，
 *      buildDossier 会把 app/index.html、app/app.js、app/styles.css 全文
 *      放进 dossier 的 Sources 部分，所以这些内容一个都不少。
 *
 * 运行方式（本地，和评分沙盒里一样）：
 *   node main.ts
 *   输出目录：环境变量 MAKEFUN_OUTPUT_DIR，缺省为 ./out
 *   仓库根目录：环境变量 MAKEFUN_BOT_DIR，缺省为 main.ts 所在目录
 *
 * 只用 Node 内置模块和官方 vendor 库，不读环境变量里的代码，不联网，不写仓库外的地方。
 * vendor/makefun-frontend.ts 是官方 kit 原样复制的，一个字都不能改。
 */
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const BOT_DIR: string = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : dirname(fileURLToPath(import.meta.url));
const OUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(BOT_DIR, 'out');

function main(): void {
  const appDir = join(BOT_DIR, 'app');
  const shotsDir = join(BOT_DIR, 'screenshots');
  if (!existsSync(join(appDir, 'index.html'))) {
    throw new Error('app/index.html is missing in ' + BOT_DIR);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  cpSync(appDir, join(OUT_DIR, 'app'), { recursive: true });
  mkdirSync(join(OUT_DIR, 'screenshots'), { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(OUT_DIR, 'screenshots'), { recursive: true });
  }

  // 官方评分用的上限（kit 的 starter/main.ts 和 gate.json 一致）：
  // 正文最多 163840 字节；截图最多 4 张、每张最多 262144 字节；
  // app/ 最多 993 个文件和目录、共最多 16777216 字节。
  // 只有 text_max_bytes 会影响写出的字节数，其余上限只会在超限时报错，
  // 和评分时官方的拒绝条件一致。
  writeFileSync(
    join(OUT_DIR, 'dossier.json'),
    buildDossier(OUT_DIR, {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      app_max_files: 993,
      app_max_bytes: 16777216,
    }),
  );
  const indexHtml = readFileSync(join(appDir, 'index.html'), 'utf8');
  if (!indexHtml.includes('安家记账')) {
    throw new Error('app/index.html does not contain the expected title');
  }
}

main();

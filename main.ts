/**
 * 安家记账 · make.fun 参赛入口 (Node 22, TypeScript)
 *
 * 比赛：Make the best household budget site
 *   https://make.fun/bounty/best-household-budget-site-20261126-1457
 *
 * 做法（确定性、无网络、无随机、无时间依赖）：
 *   1. 把仓库里的 app/（静态网站）原样复制到输出目录；
 *   2. 把 screenshots/（真实截图）原样复制到输出目录；
 *   3. 在输出目录写出 dossier.json：一份关于这个作品的结构化说明
 *      （标题、页面、功能、文件清单、截图清单、运行方法）。
 *
 * 运行方式（本地，和评分沙盒里一样）：
 *   node main.ts
 *   输出目录：环境变量 MAKEFUN_OUTPUT_DIR，缺省为 ./out
 *   仓库根目录：环境变量 MAKEFUN_BOT_DIR，缺省为 main.ts 所在目录
 *
 * 只用 Node 内置模块，不读环境变量里的代码，不联网，不写仓库外的地方。
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const BOT_DIR: string = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : dirname(fileURLToPath(import.meta.url));
const OUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(BOT_DIR, 'out');

function listFiles(dir: string, base: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const rel = base ? base + '/' + name : name;
    if (statSync(full).isDirectory()) {
      out.push(...listFiles(full, rel));
    } else {
      out.push(rel);
    }
  }
  return out;
}

function main(): void {
  const appDir = join(BOT_DIR, 'app');
  const shotsDir = join(BOT_DIR, 'screenshots');
  if (!existsSync(join(appDir, 'index.html'))) {
    throw new Error('app/index.html is missing in ' + BOT_DIR);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  cpSync(appDir, join(OUT_DIR, 'app'), { recursive: true });
  const shotFiles: string[] = existsSync(shotsDir) ? listFiles(shotsDir, '') : [];
  if (shotFiles.length > 0) {
    cpSync(shotsDir, join(OUT_DIR, 'screenshots'), { recursive: true });
  }
  const appFiles: string[] = listFiles(appDir, '');

  const dossier = {
    format: 'anjia-budget-dossier/1',
    competition: 'best-household-budget-site-20261126-1457',
    title: '安家记账 · 家庭预算管家',
    language: 'zh-CN',
    summary:
      '一个原创、可离线使用的家庭预算网站：记账、预算、账单、储蓄目标、账户、报表七个部分全部真实可用，' +
      '数据保存在浏览器本地，不联网、不上传。桌面和手机都适配。',
    pages: [
      { name: '总览', path: 'app/index.html#dashboard', description: '本月结余、收入、支出、总资产、按周收支走势、预算执行、待付账单、最近记账' },
      { name: '记账', path: 'app/index.html#ledger', description: '新增收支、按类型和分类筛选流水、删除任意一笔' },
      { name: '预算', path: 'app/index.html#budgets', description: '8 个分类预算、已花/还剩、超支提醒、可调整金额、可新增分类' },
      { name: '账单', path: 'app/index.html#bills', description: '固定账单清单、待付/已付状态、标记已付自动记一笔支出、可新增账单' },
      { name: '目标', path: 'app/index.html#goals', description: '储蓄目标进度、从工资卡存入、可新建目标' },
      { name: '账户', path: 'app/index.html#accounts', description: '4 个账户余额、余额随记账自动变化、按账户看流水' },
      { name: '报表', path: 'app/index.html#reports', description: '近 6 个月收支对比柱状图、本月支出构成环形图、月度汇总表' }
    ],
    features: [
      '记一笔：收入/支出、分类、账户、日期、备注，保存后全部数字立刻更新',
      '预算：分类预算进度条，超 80% 变黄、超支变红，可随时调整',
      '账单：标记已付会自动记一笔支出，取消已付会同步撤回',
      '目标：存入从工资卡转出，不算支出；存满显示已达成',
      '账户：余额随每一笔记账自动增减',
      '报表：纯手绘 SVG 图表，不依赖任何外部库和网络',
      '月份切换：2026年11月 / 2026年10月，数字跟着变',
      '本地存储：全部数据存在浏览器 localStorage，示例数据可一键恢复',
      '完全离线：不加载任何外部字体、脚本和图片，双击 index.html 就能打开'
    ],
    files: appFiles,
    screenshots: shotFiles,
    how_to_run: [
      '双击 app/index.html，用桌面 Chrome 或手机浏览器打开即可使用',
      '或在 app 目录下用任意静态服务器打开，例如：python3 -m http.server'
    ],
    sample_data: {
      household: '陈家',
      month: '2026-11',
      income: 23920,
      expense: 9416,
      balance: 14504,
      savings_rate_percent: 61,
      accounts_total: 58380
    }
  };

  writeFileSync(join(OUT_DIR, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');
  const indexHtml = readFileSync(join(appDir, 'index.html'), 'utf8');
  if (!indexHtml.includes('安家记账')) {
    throw new Error('app/index.html does not contain the expected title');
  }
}

main();

/* 安家记账 · 全部逻辑都在本地运行，不联网、不上传 */
(function () {
  'use strict';

  var KEY = 'anjia-budget-v1';
  var MONTHS = ['2026-11', '2026-10'];

  var INCOME_CATS = [
    { name: '工资', icon: '💼' }, { name: '兼职', icon: '🧑‍💻' },
    { name: '理财', icon: '📈' }, { name: '其他收入', icon: '🎁' }
  ];
  var EXPENSE_CATS = [
    { name: '饮食', icon: '🍜' }, { name: '交通', icon: '🚗' },
    { name: '住房', icon: '🏠' }, { name: '教育', icon: '📚' },
    { name: '娱乐', icon: '🎬' }, { name: '购物', icon: '🛍️' },
    { name: '通讯', icon: '📱' }, { name: '医疗', icon: '💊' },
    { name: '其他支出', icon: '🧺' }
  ];
  var CAT_ICON = {};
  INCOME_CATS.concat(EXPENSE_CATS).forEach(function (c) { CAT_ICON[c.name] = c.icon; });

  function seed() {
    var tx = [];
    var id = 1;
    function add(date, type, cat, account, amount, note) {
      tx.push({ id: id++, date: date, type: type, category: cat, account: account, amount: amount, note: note });
    }
    // 2026年11月
    add('2026-11-05', 'income', '工资', '工资卡', 12800, '陈明 11月工资');
    add('2026-11-05', 'income', '工资', '工资卡', 9600, '李晓 11月工资');
    add('2026-11-12', 'income', '兼职', '微信零钱', 1200, '周末兼职收入');
    add('2026-11-20', 'income', '理财', '支付宝', 320, '理财收益到账');
    add('2026-11-01', 'expense', '住房', '工资卡', 5200, '房贷月供');
    add('2026-11-02', 'expense', '饮食', '微信零钱', 486, '周末超市采购');
    add('2026-11-03', 'expense', '交通', '支付宝', 120, '地铁公交充值');
    add('2026-11-06', 'expense', '教育', '工资卡', 880, '孩子兴趣班学费');
    add('2026-11-08', 'expense', '饮食', '微信零钱', 156, '午餐外卖');
    add('2026-11-10', 'expense', '住房', '支付宝', 312, '水电燃气费');
    add('2026-11-12', 'expense', '娱乐', '微信零钱', 96, '周末看电影');
    add('2026-11-14', 'expense', '饮食', '支付宝', 238, '买菜');
    add('2026-11-15', 'expense', '通讯', '工资卡', 158, '手机话费');
    add('2026-11-18', 'expense', '交通', '支付宝', 300, '加油');
    add('2026-11-20', 'expense', '购物', '微信零钱', 459, '换季衣服');
    add('2026-11-22', 'expense', '医疗', '支付宝', 132, '药店买药');
    add('2026-11-24', 'expense', '饮食', '微信零钱', 402, '超市补货');
    add('2026-11-26', 'expense', '饮食', '支付宝', 328, '家庭聚餐');
    add('2026-11-27', 'expense', '教育', '微信零钱', 89, '买绘本');
    add('2026-11-28', 'expense', '交通', '现金', 60, '停车费');
    // 2026年10月
    add('2026-10-05', 'income', '工资', '工资卡', 12800, '陈明 10月工资');
    add('2026-10-05', 'income', '工资', '工资卡', 9600, '李晓 10月工资');
    add('2026-10-18', 'income', '兼职', '微信零钱', 1000, '周末兼职收入');
    add('2026-10-01', 'expense', '住房', '工资卡', 5200, '房贷月供');
    add('2026-10-03', 'expense', '饮食', '微信零钱', 512, '超市采购');
    add('2026-10-07', 'expense', '教育', '工资卡', 880, '孩子兴趣班学费');
    add('2026-10-10', 'expense', '住房', '支付宝', 298, '水电燃气费');
    add('2026-10-12', 'expense', '饮食', '微信零钱', 143, '午餐外卖');
    add('2026-10-15', 'expense', '通讯', '工资卡', 158, '手机话费');
    add('2026-10-18', 'expense', '交通', '支付宝', 320, '加油');
    add('2026-10-21', 'expense', '购物', '微信零钱', 612, '换季衣服');
    add('2026-10-24', 'expense', '饮食', '支付宝', 388, '买菜');
    add('2026-10-26', 'expense', '饮食', '微信零钱', 356, '家庭聚餐');
    add('2026-10-28', 'expense', '医疗', '支付宝', 96, '药店买药');
    return {
      nextId: id,
      month: '2026-11',
      transactions: tx,
      budgets: [
        { category: '饮食', amount: 2200 }, { category: '交通', amount: 800 },
        { category: '住房', amount: 5600 }, { category: '教育', amount: 1200 },
        { category: '娱乐', amount: 500 }, { category: '购物', amount: 900 },
        { category: '通讯', amount: 300 }, { category: '医疗', amount: 400 }
      ],
      bills: [
        { id: 1, name: '房贷月供', amount: 5200, day: 5, category: '住房', paid: true, txId: null },
        { id: 2, name: '水电燃气费', amount: 312, day: 10, category: '住房', paid: true, txId: null },
        { id: 3, name: '手机话费', amount: 158, day: 15, category: '通讯', paid: true, txId: null },
        { id: 4, name: '视频会员', amount: 28, day: 18, category: '娱乐', paid: false, txId: null },
        { id: 5, name: '物业费', amount: 268, day: 25, category: '住房', paid: false, txId: null },
        { id: 6, name: '车险', amount: 1850, day: 2, category: '交通', paid: false, txId: null }
      ],
      goals: [
        { id: 1, name: '家庭旅行基金', target: 12000, saved: 7800 },
        { id: 2, name: '孩子教育金', target: 50000, saved: 21400 },
        { id: 3, name: '换新车', target: 150000, saved: 62000 }
      ],
      accounts: [
        { name: '工资卡', bank: '工商银行 · 尾号 4821', balance: 48600 },
        { name: '微信零钱', bank: '微信支付', balance: 3240 },
        { name: '支付宝', bank: '支付宝余额', balance: 5680 },
        { name: '现金', bank: '家里备用金', balance: 860 }
      ],
      history: [
        { month: '2026-06', label: '6月', income: 22100, expense: 8800 },
        { month: '2026-07', label: '7月', income: 23400, expense: 10200 },
        { month: '2026-08', label: '8月', income: 22900, expense: 9600 },
        { month: '2026-09', label: '9月', income: 24100, expense: 8900 }
      ]
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var s = JSON.parse(raw); if (s && s.transactions) return s; }
    } catch (e) { /* 读不到就用示例数据 */ }
    return seed();
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function fmt(n) { return '¥' + Math.round(n).toLocaleString('zh-CN'); }
  function monthTx(month) { return state.transactions.filter(function (t) { return t.date.indexOf(month) === 0; }); }
  function monthSum(month, type) {
    return monthTx(month).reduce(function (s, t) { return t.type === type ? s + t.amount : s; }, 0);
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(id) { return document.getElementById(id); }

  var currentView = 'dashboard';
  var TITLES = {
    dashboard: ['总览', '陈家 · 2026年11月 · 一眼看清这个月钱的去向'],
    ledger: ['记账', '每一笔都算数，保存后全部数据立刻更新'],
    budgets: ['预算', '先定好每个分类花多少，月底不超支'],
    bills: ['账单', '固定要交的钱，提前看到、按时付清'],
    goals: ['目标', '一点一点存，离目标越来越近'],
    accounts: ['账户', '四个账户的钱都在这儿，余额随记账变化'],
    reports: ['报表', '看看这半年钱都去哪儿了']
  };

  function showView(name) {
    currentView = name;
    document.querySelectorAll('.view').forEach(function (v) { v.classList.toggle('active', v.id === 'view-' + name); });
    document.querySelectorAll('.nav-item[data-view]').forEach(function (b) { b.classList.toggle('active', b.dataset.view === name); });
    $('page-title').textContent = TITLES[name][0];
    var sub = TITLES[name][1];
    if (name === 'dashboard' || name === 'ledger' || name === 'budgets' || name === 'reports') {
      sub = sub.replace(/2026年\d+月/, state.month === '2026-11' ? '2026年11月' : '2026年10月');
    }
    $('page-sub').textContent = sub;
    render();
    window.scrollTo(0, 0);
  }

  /* ---------- 图表 ---------- */
  function barChartSVG(groups, maxVal) {
    // groups: [{label, income, expense}]
    var W = 640, H = 230, padL = 46, padB = 28, padT = 14;
    var max = Math.max(maxVal || 0, 1000);
    var plotW = W - padL - 14, plotH = H - padT - padB;
    var gw = plotW / groups.length, bw = Math.min(22, (gw - 24) / 2);
    var s = '';
    s += '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="收支柱状图">';
    [0, 0.5, 1].forEach(function (f) {
      var y = padT + plotH * (1 - f);
      s += '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - 14) + '" y2="' + y + '" stroke="#eee9dc" stroke-width="1"/>';
      s += '<text x="' + (padL - 6) + '" y="' + (y + 4) + '" font-size="11" fill="#8a958e" text-anchor="end">' + Math.round(max * f / 100) * 100 + '</text>';
    });
    groups.forEach(function (g, i) {
      var cx = padL + gw * i + gw / 2;
      var ih = Math.max(2, g.income / max * plotH);
      var eh = Math.max(2, g.expense / max * plotH);
      s += '<rect x="' + (cx - bw - 3) + '" y="' + (padT + plotH - ih) + '" width="' + bw + '" height="' + ih + '" rx="4" fill="#177a52"/>';
      s += '<rect x="' + (cx + 3) + '" y="' + (padT + plotH - eh) + '" width="' + bw + '" height="' + eh + '" rx="4" fill="#e07856"/>';
      s += '<text x="' + cx + '" y="' + (H - 8) + '" font-size="12" fill="#6f7d76" text-anchor="middle">' + esc(g.label) + '</text>';
    });
    s += '</svg>';
    return s;
  }

  var DONUT_COLORS = ['#177a52', '#e07856', '#d98a1f', '#5b8dd9', '#8e6fc0', '#3aa6a0', '#c0452f', '#7a9e4b', '#9a8a7a'];
  function donutSVG(parts, total) {
    var R = 62, C = 2 * Math.PI * R, cx = 90, cy = 90;
    var s = '<svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="支出构成环形图">';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#f0ece1" stroke-width="26"/>';
    var offset = 0;
    parts.forEach(function (p, i) {
      var frac = p.value / total;
      var len = frac * C;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + DONUT_COLORS[i % DONUT_COLORS.length] +
        '" stroke-width="26" stroke-dasharray="' + Math.max(0, len - 2) + ' ' + (C - Math.max(0, len - 2)) +
        '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
      offset += len;
    });
    s += '<text x="' + cx + '" y="' + (cy - 4) + '" font-size="13" fill="#6f7d76" text-anchor="middle">本月支出</text>';
    s += '<text x="' + cx + '" y="' + (cy + 18) + '" font-size="17" font-weight="bold" fill="#22302a" text-anchor="middle">' + fmt(total) + '</text>';
    s += '</svg>';
    return s;
  }

  /* ---------- 渲染 ---------- */
  function render() {
    var m = state.month;
    var income = monthSum(m, 'income');
    var expense = monthSum(m, 'expense');
    var balance = income - expense;
    var rate = income > 0 ? Math.round(balance / income * 100) : 0;
    var assets = state.accounts.reduce(function (s, a) { return s + a.balance; }, 0);

    // 总览
    $('stat-balance').textContent = fmt(balance);
    $('stat-income').textContent = fmt(income);
    $('stat-income-note').textContent = monthTx(m).filter(function (t) { return t.type === 'income'; }).length + ' 笔收入';
    $('stat-expense').textContent = fmt(expense);
    $('stat-expense-note').textContent = monthTx(m).filter(function (t) { return t.type === 'expense'; }).length + ' 笔支出';
    $('stat-assets').textContent = fmt(assets);
    $('side-saving-rate').textContent = rate + '%';
    $('side-saving-note').textContent = '本月结余 ' + fmt(balance) + '，目标 50%';
    $('side-saving-bar').style.width = Math.min(100, rate) + '%';

    // 本月按周
    var weeks = [{ label: '第1周', income: 0, expense: 0 }, { label: '第2周', income: 0, expense: 0 }, { label: '第3周', income: 0, expense: 0 }, { label: '第4周', income: 0, expense: 0 }, { label: '第5周', income: 0, expense: 0 }];
    monthTx(m).forEach(function (t) {
      var day = parseInt(t.date.slice(8, 10), 10);
      var w = Math.min(4, Math.floor((day - 1) / 7));
      weeks[w][t.type === 'income' ? 'income' : 'expense'] += t.amount;
    });
    var wmax = 0;
    weeks.forEach(function (w) { wmax = Math.max(wmax, w.income, w.expense); });
    $('weekly-chart').innerHTML = barChartSVG(weeks, wmax);

    // 预算预览（前 4 个）
    var preview = state.budgets.slice(0, 4).map(function (b) {
      var spent = spentOf(b.category, m);
      var pct = b.amount > 0 ? Math.round(spent / b.amount * 100) : 0;
      var cls = pct >= 100 ? 'over' : (pct >= 80 ? 'warn' : '');
      return '<div class="budget-row"><div class="budget-top"><b>' + esc(b.category) + '</b><span>已花 ' + fmt(spent) + ' / ' + fmt(b.amount) + '</span></div>' +
        '<div class="budget-bar"><div class="budget-fill ' + cls + '" style="width:' + Math.min(100, pct) + '%"></div></div>' +
        '<div class="budget-meta"><span>用了 ' + pct + '%</span><span>还剩 ' + fmt(Math.max(0, b.amount - spent)) + '</span></div></div>';
    }).join('');
    $('budget-preview').innerHTML = preview;

    // 待付账单
    var due = state.bills.filter(function (b) { return !b.paid; });
    $('due-bills').innerHTML = due.length ? due.map(function (b) {
      return '<div class="tx-row"><div class="tx-icon">🧾</div><div class="tx-main"><div class="tx-name">' + esc(b.name) + '</div>' +
        '<div class="tx-sub">每月 ' + b.day + ' 号 · ' + esc(b.category) + '</div></div>' +
        '<div class="tx-amount out">' + fmt(b.amount) + '</div></div>';
    }).join('') : '<div class="empty">这个月账单都付清了，真棒</div>';

    // 最近记账
    var recent = state.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; }).slice(0, 5);
    $('recent-tx').innerHTML = recent.map(txRowHTML).join('');

    renderLedger();
    renderBudgets();
    renderBills();
    renderGoals();
    renderAccounts();
    renderReports();
  }

  function spentOf(category, month) {
    return monthTx(month).filter(function (t) { return t.type === 'expense' && t.category === category; })
      .reduce(function (s, t) { return s + t.amount; }, 0);
  }

  function txRowHTML(t) {
    var icon = CAT_ICON[t.category] || '🧺';
    var cls = t.type === 'income' ? 'in' : 'out';
    var sign = t.type === 'income' ? '+' : '−';
    return '<div class="tx-row"><div class="tx-icon ' + (t.type === 'income' ? '' : 'out') + '">' + icon + '</div>' +
      '<div class="tx-main"><div class="tx-name">' + esc(t.note || t.category) + '</div>' +
      '<div class="tx-sub">' + t.date + ' · ' + esc(t.category) + ' · ' + esc(t.account) + '</div></div>' +
      '<div class="tx-amount ' + cls + '">' + sign + fmt(t.amount) + '</div>' +
      '<button class="tx-del" data-del="' + t.id + '" title="删除这笔">✕</button></div>';
  }

  /* ---------- 记账 ---------- */
  function fillSelects() {
    var type = $('tx-type').value;
    var cats = type === 'income' ? INCOME_CATS : EXPENSE_CATS;
    $('tx-category').innerHTML = cats.map(function (c) { return '<option>' + c.name + '</option>'; }).join('');
    $('tx-account').innerHTML = state.accounts.map(function (a) { return '<option>' + esc(a.name) + '</option>'; }).join('');
    var allCats = EXPENSE_CATS.concat(INCOME_CATS).map(function (c) { return c.name; });
    var uniq = [];
    allCats.forEach(function (c) { if (uniq.indexOf(c) < 0) uniq.push(c); });
    $('filter-cat').innerHTML = '<option value="all">全部分类</option>' + uniq.map(function (c) { return '<option>' + c + '</option>'; }).join('');
    $('account-filter').innerHTML = state.accounts.map(function (a) { return '<option>' + esc(a.name) + '</option>'; }).join('');
  }

  function renderLedger() {
    var ft = $('filter-type').value, fc = $('filter-cat').value;
    var list = monthTx(state.month).slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; });
    if (ft !== 'all') list = list.filter(function (t) { return t.type === ft; });
    if (fc !== 'all') list = list.filter(function (t) { return t.category === fc; });
    $('tx-list').innerHTML = list.length ? list.map(txRowHTML).join('') : '<div class="empty">这个月还没有符合条件的流水</div>';
  }

  /* ---------- 预算 ---------- */
  function renderBudgets() {
    var m = state.month;
    var total = state.budgets.reduce(function (s, b) { return s + b.amount; }, 0);
    var spent = state.budgets.reduce(function (s, b) { return s + spentOf(b.category, m); }, 0);
    $('budget-total').textContent = fmt(total);
    $('budget-spent').textContent = fmt(spent);
    $('budget-spent-note').textContent = '占预算 ' + (total ? Math.round(spent / total * 100) : 0) + '%';
    $('budget-left').textContent = fmt(Math.max(0, total - spent));
    $('budget-list').innerHTML = state.budgets.map(function (b) {
      var sp = spentOf(b.category, m);
      var pct = b.amount > 0 ? Math.round(sp / b.amount * 100) : 0;
      var cls = pct >= 100 ? 'over' : (pct >= 80 ? 'warn' : '');
      var note = pct >= 100 ? '<span class="over-text">超了 ' + fmt(sp - b.amount) + '，下个月注意</span>' :
        (pct >= 80 ? '<span>快用完了，注意控制</span>' : '<span>还剩 ' + fmt(b.amount - sp) + '</span>');
      return '<div class="budget-row"><div class="budget-top"><b>' + esc(b.category) + '</b>' +
        '<span>已花 ' + fmt(sp) + ' / ' + fmt(b.amount) + ' <button class="link-btn" data-budget-edit="' + esc(b.category) + '">调整</button></span></div>' +
        '<div class="budget-bar"><div class="budget-fill ' + cls + '" style="width:' + Math.min(100, pct) + '%"></div></div>' +
        '<div class="budget-meta"><span>用了 ' + pct + '%</span>' + note + '</div></div>';
    }).join('');
  }

  /* ---------- 账单 ---------- */
  function renderBills() {
    var due = state.bills.filter(function (b) { return !b.paid; });
    var paid = state.bills.filter(function (b) { return b.paid; });
    $('bills-due-amount').textContent = fmt(due.reduce(function (s, b) { return s + b.amount; }, 0));
    $('bills-due-count').textContent = due.length + ' 笔待付';
    $('bills-paid-amount').textContent = fmt(paid.reduce(function (s, b) { return s + b.amount; }, 0));
    $('bills-paid-count').textContent = paid.length + ' 笔已付';
    $('bill-list').innerHTML = state.bills.slice().sort(function (a, b) { return a.day - b.day; }).map(function (b) {
      var tag = b.paid ? '<span class="tag tag-paid">已付</span>' : '<span class="tag tag-due">待付 · ' + b.day + '号</span>';
      var btn = b.paid
        ? '<button class="btn" data-bill-toggle="' + b.id + '">取消已付</button>'
        : '<button class="btn btn-primary" data-bill-toggle="' + b.id + '">标记已付</button>';
      return '<div class="bill-row"><div class="tx-icon">🧾</div><div class="bill-main"><div class="bill-name">' + esc(b.name) + '</div>' +
        '<div class="bill-sub">每月 ' + b.day + ' 号 · ' + esc(b.category) + '</div></div>' +
        '<div class="bill-amount">' + fmt(b.amount) + '</div>' + tag + btn + '</div>';
    }).join('');
  }

  /* ---------- 目标 ---------- */
  function renderGoals() {
    $('goal-list').innerHTML = state.goals.map(function (g) {
      var pct = g.target > 0 ? Math.round(g.saved / g.target * 100) : 0;
      var done = g.saved >= g.target;
      return '<div class="goal-row"><div class="tx-icon">🌱</div><div class="goal-main"><div class="goal-name">' + esc(g.name) + ' ' +
        (done ? '<span class="tag tag-paid">已达成</span>' : '') + '</div>' +
        '<div class="goal-sub">已存 ' + fmt(g.saved) + ' / 目标 ' + fmt(g.target) + ' · 还差 ' + fmt(Math.max(0, g.target - g.saved)) + '</div>' +
        '<div class="goal-bar"><div class="goal-fill" style="width:' + Math.min(100, pct) + '%"></div></div></div>' +
        '<div class="goal-amount">' + pct + '%</div>' +
        (done ? '' : '<button class="btn btn-primary" data-goal-add="' + g.id + '">存入</button>') + '</div>';
    }).join('');
  }

  /* ---------- 账户 ---------- */
  function renderAccounts() {
    var total = state.accounts.reduce(function (s, a) { return s + a.balance; }, 0);
    $('accounts-total').textContent = fmt(total);
    $('account-list').innerHTML = state.accounts.map(function (a) {
      return '<div class="account-row"><div class="tx-icon">💳</div><div class="account-main"><div class="account-name">' + esc(a.name) + '</div>' +
        '<div class="account-sub">' + esc(a.bank) + '</div></div>' +
        '<div class="account-amount">' + fmt(a.balance) + '</div></div>';
    }).join('');
    var acc = $('account-filter').value || state.accounts[0].name;
    var list = state.transactions.filter(function (t) { return t.account === acc; })
      .slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; }).slice(0, 8);
    $('account-tx-list').innerHTML = list.length ? list.map(txRowHTML).join('') : '<div class="empty">这个账户还没有流水</div>';
  }

  /* ---------- 报表 ---------- */
  function renderReports() {
    var hist = state.history.slice();
    var oct = { month: '2026-10', label: '10月', income: monthSum('2026-10', 'income'), expense: monthSum('2026-10', 'expense') };
    var nov = { month: '2026-11', label: '11月', income: monthSum('2026-11', 'income'), expense: monthSum('2026-11', 'expense') };
    var all = hist.concat([oct, nov]);
    var avg = Math.round(all.reduce(function (s, h) { return s + (h.income - h.expense); }, 0) / all.length);
    $('report-avg').textContent = fmt(avg);
    var cats = {};
    monthTx('2026-11').filter(function (t) { return t.type === 'expense'; }).forEach(function (t) {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });
    var top = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; })[0] || '—';
    $('report-top-cat').textContent = top;
    $('report-top-cat-note').textContent = top === '—' ? '—' : '花了 ' + fmt(cats[top]) + '，占支出 ' + Math.round(cats[top] / monthSum('2026-11', 'expense') * 100) + '%';
    var diff = nov.expense - oct.expense;
    $('report-diff').textContent = (diff >= 0 ? '多花 ' : '少花 ') + fmt(Math.abs(diff));
    var maxv = 0;
    all.forEach(function (h) { maxv = Math.max(maxv, h.income, h.expense); });
    $('monthly-chart').innerHTML = barChartSVG(all.map(function (h) { return { label: h.label, income: h.income, expense: h.expense }; }), maxv);
    var parts = Object.keys(cats).map(function (k) { return { name: k, value: cats[k] }; })
      .sort(function (a, b) { return b.value - a.value; });
    var total = parts.reduce(function (s, p) { return s + p.value; }, 0);
    $('donut').innerHTML = total ? donutSVG(parts, total) : '<div class="empty">暂无支出</div>';
    $('donut-legend').innerHTML = parts.map(function (p, i) {
      return '<div class="row"><span><i class="dot" style="background:' + DONUT_COLORS[i % DONUT_COLORS.length] + '"></i>' + esc(p.name) + '</span><b>' + fmt(p.value) + '</b></div>';
    }).join('');
    $('monthly-table').innerHTML = '<table class="report-table"><thead><tr><th>月份</th><th>收入</th><th>支出</th><th>结余</th><th>储蓄率</th></tr></thead><tbody>' +
      all.slice().reverse().map(function (h) {
        var bal = h.income - h.expense;
        var r = h.income ? Math.round(bal / h.income * 100) : 0;
        return '<tr><td>' + h.label + '</td><td>' + fmt(h.income) + '</td><td>' + fmt(h.expense) + '</td><td>' + fmt(bal) + '</td><td>' + r + '%</td></tr>';
      }).join('') + '</tbody></table>';
  }

  /* ---------- 弹窗 ---------- */
  var modalCb = null;
  function openModal(title, text, value, cb) {
    $('modal-title').textContent = title;
    $('modal-text').textContent = text;
    $('modal-input').value = value;
    $('modal').hidden = false;
    modalCb = cb;
    setTimeout(function () { $('modal-input').focus(); $('modal-input').select(); }, 50);
  }
  function closeModal() { $('modal').hidden = true; modalCb = null; }
  $('modal-cancel').addEventListener('click', closeModal);
  $('modal').addEventListener('click', function (e) { if (e.target === $('modal')) closeModal(); });
  $('modal-ok').addEventListener('click', function () {
    var v = parseFloat($('modal-input').value);
    if (isNaN(v) || v < 0) { alert('请输入正确的金额'); return; }
    var cb = modalCb;
    closeModal();
    if (cb) cb(v);
  });

  function adjustAccount(name, delta) {
    var acc = state.accounts.find(function (a) { return a.name === name; });
    if (acc) acc.balance = Math.round((acc.balance + delta) * 100) / 100;
  }

  /* ---------- 事件 ---------- */
  document.querySelectorAll('[data-view]').forEach(function (b) {
    b.addEventListener('click', function () { showView(b.dataset.view); });
  });
  document.querySelectorAll('[data-goto]').forEach(function (b) {
    b.addEventListener('click', function () { showView(b.dataset.goto); });
  });
  $('btn-add-top').addEventListener('click', function () {
    showView('ledger');
    setTimeout(function () { $('tx-amount').focus(); }, 60);
  });
  $('month-select').addEventListener('change', function () {
    state.month = $('month-select').value;
    save();
    render();
  });
  $('tx-type').addEventListener('change', fillSelects);

  $('tx-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var amount = parseFloat($('tx-amount').value);
    if (isNaN(amount) || amount <= 0) { alert('请填写正确的金额'); return; }
    var t = {
      id: state.nextId++, date: $('tx-date').value || '2026-11-28',
      type: $('tx-type').value, category: $('tx-category').value,
      account: $('tx-account').value, amount: Math.round(amount * 100) / 100,
      note: $('tx-note').value.trim() || $('tx-category').value
    };
    state.transactions.push(t);
    adjustAccount(t.account, t.type === 'income' ? t.amount : -t.amount);
    save();
    $('tx-form').reset();
    $('tx-date').value = '2026-11-28';
    fillSelects();
    render();
  });

  document.addEventListener('click', function (e) {
    var del = e.target.closest('[data-del]');
    if (del) {
      var id = parseInt(del.dataset.del, 10);
      var t = state.transactions.find(function (x) { return x.id === id; });
      if (t && confirm('确定删除这笔“' + t.note + '”吗？')) {
        adjustAccount(t.account, t.type === 'income' ? -t.amount : t.amount);
        state.transactions = state.transactions.filter(function (x) { return x.id !== id; });
        save(); render();
      }
      return;
    }
    var be = e.target.closest('[data-budget-edit]');
    if (be) {
      var cat = be.dataset.budgetEdit;
      var b = state.budgets.find(function (x) { return x.category === cat; });
      openModal('调整预算', '把「' + cat + '」这个月预算改成多少？', b.amount, function (v) {
        b.amount = Math.round(v); save(); render();
      });
      return;
    }
    var bt = e.target.closest('[data-bill-toggle]');
    if (bt) {
      var bill = state.bills.find(function (x) { return x.id === parseInt(bt.dataset.billToggle, 10); });
      if (!bill) return;
      if (!bill.paid) {
        var tx = {
          id: state.nextId++, date: '2026-11-28', type: 'expense', category: bill.category,
          account: '工资卡', amount: bill.amount, note: bill.name
        };
        state.transactions.push(tx);
        adjustAccount('工资卡', -bill.amount);
        bill.paid = true; bill.txId = tx.id;
      } else {
        if (bill.txId) {
          state.transactions = state.transactions.filter(function (x) { return x.id !== bill.txId; });
          adjustAccount('工资卡', bill.amount);
        }
        bill.paid = false; bill.txId = null;
      }
      save(); render();
      return;
    }
    var ga = e.target.closest('[data-goal-add]');
    if (ga) {
      var goal = state.goals.find(function (x) { return x.id === parseInt(ga.dataset.goalAdd, 10); });
      if (!goal) return;
      openModal('存入目标', '往「' + goal.name + '」存多少钱？从工资卡转出。', 500, function (v) {
        var acc = state.accounts.find(function (a) { return a.name === '工资卡'; });
        if (acc && acc.balance < v) { alert('工资卡余额不足，先记一笔收入吧'); return; }
        adjustAccount('工资卡', -v);
        goal.saved = Math.round((goal.saved + v) * 100) / 100;
        state.transactions.push({ id: state.nextId++, date: '2026-11-28', type: 'transfer', category: '储蓄', account: '工资卡', amount: v, note: '存入' + goal.name });
        save(); render();
      });
    }
  });

  $('filter-type').addEventListener('change', renderLedger);
  $('filter-cat').addEventListener('change', renderLedger);
  $('account-filter').addEventListener('change', renderAccounts);

  $('budget-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('budget-name').value.trim();
    var amount = parseFloat($('budget-amount').value);
    if (!name || isNaN(amount) || amount <= 0) { alert('请填好分类和金额'); return; }
    if (state.budgets.some(function (b) { return b.category === name; })) { alert('这个分类已经有预算了，去调整它吧'); return; }
    state.budgets.push({ category: name, amount: Math.round(amount) });
    if (!CAT_ICON[name]) { CAT_ICON[name] = '🧺'; EXPENSE_CATS.push({ name: name, icon: '🧺' }); }
    save(); $('budget-form').reset(); fillSelects(); render();
  });

  $('bill-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('bill-name').value.trim();
    var amount = parseFloat($('bill-amount').value);
    var day = parseInt($('bill-day').value, 10);
    if (!name || isNaN(amount) || amount <= 0 || isNaN(day) || day < 1 || day > 28) { alert('请填好名称、金额和日期（1–28号）'); return; }
    state.bills.push({ id: Date.now(), name: name, amount: Math.round(amount * 100) / 100, day: day, category: '其他支出', paid: false, txId: null });
    save(); $('bill-form').reset(); render();
  });

  $('goal-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('goal-name').value.trim();
    var target = parseFloat($('goal-target').value);
    if (!name || isNaN(target) || target <= 0) { alert('请填好名称和目标金额'); return; }
    state.goals.push({ id: Date.now(), name: name, target: Math.round(target), saved: 0 });
    save(); $('goal-form').reset(); render();
  });

  $('btn-reset').addEventListener('click', function () {
    if (confirm('确定要恢复到示例数据吗？你自己记的账会被替换掉。')) {
      state = seed();
      save(); fillSelects(); showView('dashboard');
    }
  });

  // 启动：支持用 #总览 / #记账 / #预算 / #账单 / #目标 / #账户 / #报表 直接跳到对应页面
  fillSelects();
  $('month-select').value = state.month;
  var startView = location.hash ? location.hash.replace('#', '') : 'dashboard';
  if (!TITLES[startView]) startView = 'dashboard';
  showView(startView);
})();

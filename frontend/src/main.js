/**
 * 高考倒计时 — 核心逻辑
 * 包含 31 个省份的高考日期数据、倒计时计算和 UI 交互
 */

// ============================================================
// 一、31 个省份的高考数据
// ============================================================

const PROVINCES = [
  // ========== 新高考 3+3 模式（6月7日-10日，共4天）==========
  {
    name: '北京',
    mode: '3+3',
    startDate: { month: 6, day: 7 },
    endDate: { month: 6, day: 10 },
    days: 4,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['外语（含听力）'] },
      { date: '6月9日', subjects: ['物理', '思想政治', '化学'] },
      { date: '6月10日', subjects: ['历史', '生物', '地理'] }
    ]
  },
  {
    name: '天津',
    mode: '3+3',
    startDate: { month: 6, day: 7 },
    endDate: { month: 6, day: 10 },
    days: 4,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['外语（含听力）'] },
      { date: '6月9日', subjects: ['物理', '思想政治', '化学'] },
      { date: '6月10日', subjects: ['历史', '生物', '地理'] }
    ]
  },
  {
    name: '上海',
    mode: '3+3',
    startDate: { month: 6, day: 7 },
    endDate: { month: 6, day: 9 },
    days: 3,
    note: '统考 6月7日-9日，外语听说测试在 6月9日',
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['外语（笔试）'] },
      { date: '6月9日', subjects: ['外语听说测试'] }
    ]
  },
  {
    name: '浙江',
    mode: '3+3',
    startDate: { month: 6, day: 7 },
    endDate: { month: 6, day: 10 },
    days: 4,
    note: '含选考科目"技术"',
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['技术', '外语（含听力）'] },
      { date: '6月9日', subjects: ['物理', '思想政治', '化学'] },
      { date: '6月10日', subjects: ['历史', '生物', '地理'] }
    ]
  },
  {
    name: '山东',
    mode: '3+3',
    startDate: { month: 6, day: 7 },
    endDate: { month: 6, day: 10 },
    days: 4,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['外语（含听力）'] },
      { date: '6月9日', subjects: ['物理', '思想政治', '化学'] },
      { date: '6月10日', subjects: ['历史', '生物', '地理'] }
    ]
  },
  {
    name: '海南',
    mode: '3+3',
    startDate: { month: 6, day: 7 },
    endDate: { month: 6, day: 10 },
    days: 4,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['外语（含听力）'] },
      { date: '6月9日', subjects: ['物理', '思想政治', '化学'] },
      { date: '6月10日', subjects: ['历史', '生物', '地理'] }
    ]
  },

  // ========== 新高考 3+1+2 模式（6月7日-9日，共3天）==========
  {
    name: '河北', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文（9:00-11:30）', '数学（15:00-17:00）'] },
      { date: '6月8日', subjects: ['物理/历史（9:00-10:15）', '外语（15:00-17:00）'] },
      { date: '6月9日', subjects: ['化学（8:30-9:45）', '地理（11:00-12:15）', '思想政治（14:30-15:45）', '生物（17:00-18:15）'] }
    ]
  },
  {
    name: '山西', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '内蒙古', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 10 }, days: 4,
    note: '蒙古语文加试在 6月10日',
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] },
      { date: '6月10日', subjects: ['蒙古语文（9:00-11:00）'] }
    ]
  },
  {
    name: '辽宁', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 10 }, days: 4,
    note: '民族语文加试在 6月10日',
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] },
      { date: '6月10日', subjects: ['民族语文'] }
    ]
  },
  {
    name: '吉林', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '黑龙江', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '江苏', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '安徽', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '福建', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '江西', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '河南', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '湖北', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '湖南', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '广东', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '广西', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '重庆', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '四川', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 10 }, days: 4,
    note: '藏语文/彝语文加试在 6月10日',
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] },
      { date: '6月10日', subjects: ['藏语文/彝语文（9:00-11:00）'] }
    ]
  },
  {
    name: '贵州', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '云南', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '陕西', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '甘肃', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },
  {
    name: '青海', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 10 }, days: 4,
    note: '藏语文/蒙古语文加试在 6月10日',
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] },
      { date: '6月10日', subjects: ['藏语文/蒙古语文（9:00-11:00）'] }
    ]
  },
  {
    name: '宁夏', mode: '3+1+2', startDate: { month: 6, day: 7 }, endDate: { month: 6, day: 9 }, days: 3,
    schedule: [
      { date: '6月7日', subjects: ['语文', '数学'] },
      { date: '6月8日', subjects: ['物理/历史', '外语'] },
      { date: '6月9日', subjects: ['化学', '地理', '思想政治', '生物'] }
    ]
  },

  // ========== 传统文理分科模式（6月7日-8日，共2天）==========
  {
    name: '西藏',
    mode: 'traditional',
    startDate: { month: 6, day: 7 },
    endDate: { month: 6, day: 9 },
    days: 3,
    note: '少数民族考生 6月9日加试藏语文',
    schedule: [
      { date: '6月7日', subjects: ['语文（9:00-11:30）', '数学（15:00-17:00）'] },
      { date: '6月8日', subjects: ['文综/理综（9:00-11:30）', '外语（15:00-17:00）'] },
      { date: '6月9日', subjects: ['藏语文（少数民族考生）'] }
    ]
  },
  {
    name: '新疆',
    mode: 'traditional',
    startDate: { month: 6, day: 7 },
    endDate: { month: 6, day: 8 },
    days: 2,
    schedule: [
      { date: '6月7日', subjects: ['语文（9:00-11:30）', '数学（15:00-17:00）'] },
      { date: '6月8日', subjects: ['文综/理综（9:00-11:30）', '外语（15:00-17:00）'] }
    ]
  }
];

// ============================================================
// 二、模式名称映射
// ============================================================

const MODE_NAMES = {
  '3+3': '新高考「3+3」模式',
  '3+1+2': '新高考「3+1+2」模式',
  'traditional': '传统文理分科模式'
};

// ============================================================
// 三、初始化 UI
// ============================================================

function initProvinceSelector() {
  const select = document.getElementById('province');

  PROVINCES.forEach((province, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = province.name;
    select.appendChild(option);
  });
}

function initYearSelector() {
  const select = document.getElementById('year');
  const currentYear = new Date().getFullYear();

  // 提供过去 2 年到未来 5 年的选择
  for (let y = currentYear - 2; y <= currentYear + 5; y++) {
    const option = document.createElement('option');
    option.value = y;
    option.textContent = y + ' 年';
    if (y === currentYear) {
      option.selected = true;
    }
    select.appendChild(option);
  }

  // 默认选中当前年份
  select.value = currentYear;
}

// ============================================================
// 四、倒计时计算
// ============================================================

function getGaokaoDate(year, startDate) {
  return new Date(year, startDate.month - 1, startDate.day);
}

function getToday() {
  const now = new Date();
  // 重置为当天 00:00:00 以便精确比较天数
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/**
 * 计算两个日期之间相差的天数
 */
function daysBetween(date1, date2) {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((date2.getTime() - date1.getTime()) / msPerDay);
}

function calculateCountdown(province, year) {
  const gaokaoDate = getGaokaoDate(year, province.startDate);
  const today = getToday();

  const diffDays = daysBetween(today, gaokaoDate);

  return {
    days: diffDays,
    gaokaoDate: gaokaoDate,
    isToday: diffDays === 0,
    isPast: diffDays < 0,
    isSoon: diffDays > 0 && diffDays <= 30
  };
}

// ============================================================
// 五、UI 更新
// ============================================================

function updateUI(province, countdown) {
  const placeholder = document.getElementById('placeholder');
  const result = document.getElementById('result');
  const daysNumber = document.getElementById('daysNumber');
  const daysLabel = document.getElementById('daysLabel');
  const examInfo = document.getElementById('examInfo');
  const detailArea = document.getElementById('detailArea');
  const detailCard = document.getElementById('detailCard');

  // 显示结果，隐藏占位符
  placeholder.classList.add('hidden');
  result.classList.remove('hidden');
  detailArea.classList.remove('hidden');

  // 更新倒计时数字
  daysNumber.className = 'days-number';
  daysLabel.textContent = '天';

  if (countdown.isPast) {
    // 高考已过
    const pastDays = Math.abs(countdown.days);
    daysNumber.textContent = pastDays;
    daysNumber.classList.add('passed');
    daysLabel.textContent = '天前';
    examInfo.textContent = province.name + ' ' +
      countdown.gaokaoDate.getFullYear() + ' 年高考已结束';
  } else if (countdown.isToday) {
    // 就是今天
    daysNumber.textContent = '今天';
    daysNumber.style.fontSize = '48px';
    daysLabel.textContent = '高考进行中，加油！💪';
    examInfo.textContent = province.name + ' 高考今日开考';
  } else {
    // 倒计时
    daysNumber.textContent = countdown.days;
    if (countdown.isSoon) {
      daysNumber.classList.add('soon');
    }
    examInfo.textContent = province.name + ' ' +
      countdown.gaokaoDate.getFullYear() + ' 年高考';
  }

  // 更新详细信息
  updateDetailCard(province, countdown);
}

function updateDetailCard(province, countdown) {
  const detailCard = document.getElementById('detailCard');

  const modeName = MODE_NAMES[province.mode] || province.mode;

  const startStr = countdown.gaokaoDate.getFullYear() + '年' +
    province.startDate.month + '月' + province.startDate.day + '日';
  const endStr = countdown.gaokaoDate.getFullYear() + '年' +
    province.endDate.month + '月' + province.endDate.day + '日';

  let html = '';

  // 基本信息
  html += '<div class="detail-row"><span class="label">高考模式</span><span class="value">' + modeName + '</span></div>';
  html += '<div class="detail-row"><span class="label">考试时间</span><span class="value highlight">' + startStr + ' — ' + endStr + '</span></div>';
  html += '<div class="detail-row"><span class="label">考试天数</span><span class="value">' + province.days + ' 天</span></div>';

  if (province.note) {
    html += '<div class="detail-row"><span class="label">备注</span><span class="value">' + province.note + '</span></div>';
  }

  // 科目安排表
  html += '<div class="exam-schedule"><h3>📝 科目安排</h3>';
  html += '<table class="schedule-table"><thead><tr><th class="date-col">日期</th><th>考试科目</th></tr></thead><tbody>';

  province.schedule.forEach(function(day) {
    html += '<tr>';
    html += '<td class="date-col">' + day.date + '</td>';
    html += '<td>' + day.subjects.join('、') + '</td>';
    html += '</tr>';
  });

  html += '</tbody></table></div>';

  detailCard.innerHTML = html;
}

// ============================================================
// 六、事件处理
// ============================================================

function onSelectionChange() {
  const provinceIndex = document.getElementById('province').value;
  const yearValue = document.getElementById('year').value;

  if (provinceIndex === '' || yearValue === '') {
    // 未完整选择，保持占位状态
    return;
  }

  const province = PROVINCES[parseInt(provinceIndex)];
  const year = parseInt(yearValue);
  const countdown = calculateCountdown(province, year);

  updateUI(province, countdown);
}

// ============================================================
// 七、启动
// ============================================================

function init() {
  initProvinceSelector();
  initYearSelector();

  // 绑定选择器事件
  document.getElementById('province').addEventListener('change', onSelectionChange);
  document.getElementById('year').addEventListener('change', onSelectionChange);

  // 默认选中湖南和2027年
  document.getElementById('province').value = '18';
  document.getElementById('year').value = '2027';
  onSelectionChange();
}

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

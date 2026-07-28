/**
 * 高考倒计时 V3.0 — 深色沉浸式
 * 天/时/分/秒 + 备考进度条 + 主题切换 + 励志句子
 */

// ============================================================
// 一、31 省份高考数据（不变）
// ============================================================

var PROVINCES = [
  { name:'北京',mode:'3+3',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['外语（含听力）']},{date:'6月9日',subjects:['物理','思想政治','化学']},{date:'6月10日',subjects:['历史','生物','地理']}]},
  { name:'天津',mode:'3+3',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['外语（含听力）']},{date:'6月9日',subjects:['物理','思想政治','化学']},{date:'6月10日',subjects:['历史','生物','地理']}]},
  { name:'上海',mode:'3+3',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,note:'统考 6月7日-9日，外语听说测试在 6月9日',schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['外语（笔试）']},{date:'6月9日',subjects:['外语听说测试']}]},
  { name:'浙江',mode:'3+3',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,note:'含选考科目"技术"',schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['技术','外语（含听力）']},{date:'6月9日',subjects:['物理','思想政治','化学']},{date:'6月10日',subjects:['历史','生物','地理']}]},
  { name:'山东',mode:'3+3',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['外语（含听力）']},{date:'6月9日',subjects:['物理','思想政治','化学']},{date:'6月10日',subjects:['历史','生物','地理']}]},
  { name:'海南',mode:'3+3',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['外语（含听力）']},{date:'6月9日',subjects:['物理','思想政治','化学']},{date:'6月10日',subjects:['历史','生物','地理']}]},
  { name:'河北',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文（9:00-11:30）','数学（15:00-17:00）']},{date:'6月8日',subjects:['物理/历史（9:00-10:15）','外语（15:00-17:00）']},{date:'6月9日',subjects:['化学（8:30-9:45）','地理（11:00-12:15）','思想政治（14:30-15:45）','生物（17:00-18:15）']}]},
  { name:'山西',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'内蒙古',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,note:'蒙古语文加试在 6月10日',schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']},{date:'6月10日',subjects:['蒙古语文（9:00-11:00）']}]},
  { name:'辽宁',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,note:'民族语文加试在 6月10日',schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']},{date:'6月10日',subjects:['民族语文']}]},
  { name:'吉林',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'黑龙江',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'江苏',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'安徽',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'福建',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'江西',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'河南',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'湖北',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'湖南',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'广东',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'广西',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'重庆',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'四川',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,note:'藏语文/彝语文加试在 6月10日',schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']},{date:'6月10日',subjects:['藏语文/彝语文（9:00-11:00）']}]},
  { name:'贵州',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'云南',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'陕西',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'甘肃',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'青海',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:10},days:4,note:'藏语文/蒙古语文加试在 6月10日',schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']},{date:'6月10日',subjects:['藏语文/蒙古语文（9:00-11:00）']}]},
  { name:'宁夏',mode:'3+1+2',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,schedule:[{date:'6月7日',subjects:['语文','数学']},{date:'6月8日',subjects:['物理/历史','外语']},{date:'6月9日',subjects:['化学','地理','思想政治','生物']}]},
  { name:'西藏',mode:'traditional',startDate:{month:6,day:7},endDate:{month:6,day:9},days:3,note:'少数民族考生 6月9日加试藏语文',schedule:[{date:'6月7日',subjects:['语文（9:00-11:30）','数学（15:00-17:00）']},{date:'6月8日',subjects:['文综/理综（9:00-11:30）','外语（15:00-17:00）']},{date:'6月9日',subjects:['藏语文（少数民族考生）']}]},
  { name:'新疆',mode:'traditional',startDate:{month:6,day:7},endDate:{month:6,day:8},days:2,schedule:[{date:'6月7日',subjects:['语文（9:00-11:30）','数学（15:00-17:00）']},{date:'6月8日',subjects:['文综/理综（9:00-11:30）','外语（15:00-17:00）']}]}
];

var MODE_NAMES = { '3+3':'新高考「3+3」模式', '3+1+2':'新高考「3+1+2」模式', 'traditional':'传统文理分科模式' };

// ============================================================
// 二、励志句子库
// ============================================================

var QUOTES = [
  '每一个不曾起舞的日子，都是对生命的辜负。 — 尼采',
  '宝剑锋从磨砺出，梅花香自苦寒来。',
  '长风破浪会有时，直挂云帆济沧海。 — 李白',
  '千里之行，始于足下。 — 老子',
  '天行健，君子以自强不息。 — 《周易》',
  '世上无难事，只要肯登攀。 — 毛泽东',
  '不积跬步，无以至千里；不积小流，无以成江海。 — 荀子',
  '星光不问赶路人，时光不负有心人。',
  '乾坤未定，你我皆是黑马。',
  '来得及，考得上，你可以。',
  '你的努力，终将照亮前行的路。',
  '所有的逆袭，都是有备而来。',
  '那些看似不起波澜的日复一日，会在某天让你看到坚持的意义。',
  '少年不负凌云志，曾许人间第一流。',
  '既然选择了远方，便只顾风雨兼程。 — 汪国真',
  '莫愁前路无知己，天下谁人不识君。 — 高适',
  '路漫漫其修远兮，吾将上下而求索。 — 屈原',
  '志之所趋，无远弗届，穷山距海，不能限也。 — 《格言联璧》',
  '不经一番寒彻骨，怎得梅花扑鼻香。 — 黄檗禅师',
  '大鹏一日同风起，扶摇直上九万里。 — 李白',
  '青春须早为，岂能长少年。 — 孟郊',
  '业精于勤，荒于嬉；行成于思，毁于随。 — 韩愈',
  '三更灯火五更鸡，正是男儿读书时。 — 颜真卿',
  '古之立大事者，不惟有超世之才，亦必有坚忍不拔之志。 — 苏轼',
  '此刻打盹，你将做梦；此刻学习，你将圆梦。',
  '今天你熬的夜，明天都会变成光。',
  '请再悄悄加点油，无论如何都想听你说：我终于成为不负众望的人了。',
  '你在三四月做的事，七八月自有答案。',
  '不要假装努力，结果不会陪你演戏。',
  '哪有什么天赋异禀，不过是百炼成钢。'
];

function randomQuote() { return QUOTES[Math.floor(Math.random() * QUOTES.length)]; }

// ============================================================
// 三、主题切换
// ============================================================

function loadTheme() {
  var saved = localStorage.getItem('gaokao-theme');
  if (saved === 'light') {
    document.documentElement.classList.add('light');
    document.getElementById('themeToggle').textContent = '☀️';
  } else {
    document.documentElement.classList.remove('light');
    document.getElementById('themeToggle').textContent = '🌙';
  }
}

function toggleTheme() {
  var html = document.documentElement;
  var btn = document.getElementById('themeToggle');
  if (html.classList.contains('light')) {
    html.classList.remove('light');
    btn.textContent = '🌙';
    localStorage.setItem('gaokao-theme', 'dark');
  } else {
    html.classList.add('light');
    btn.textContent = '☀️';
    localStorage.setItem('gaokao-theme', 'light');
  }
}

// ============================================================
// 四、自定义下拉选择器
// ============================================================

var currentProvinceIndex = 18; // 湖南
var currentYear = 2027;
var pickerOpen = null;
var countdownTimer = null;

function buildPicker(type) {
  var pickerId = type === 'province' ? 'picker-province' : 'picker-year';
  var dropdownId = type === 'province' ? 'dropdown-province' : 'dropdown-year';
  var nativeId = type === 'province' ? 'province' : 'year';
  var textId = type === 'province' ? 'picker-province-text' : 'picker-year-text';

  var picker = document.getElementById(pickerId);
  var dropdown = document.getElementById(dropdownId);
  var native = document.getElementById(nativeId);
  var textEl = document.getElementById(textId);

  if (type === 'province') {
    PROVINCES.forEach(function(p, i) {
      var opt = document.createElement('option');
      opt.value = i; opt.textContent = p.name;
      native.appendChild(opt);
    });
    native.value = currentProvinceIndex;
  } else {
    var ny = new Date().getFullYear();
    for (var y = ny - 2; y <= ny + 5; y++) {
      var opt = document.createElement('option');
      opt.value = y; opt.textContent = y + ' 年';
      native.appendChild(opt);
    }
    native.value = currentYear;
  }

  var items = type === 'province'
    ? PROVINCES.map(function(p, i) { return { value: i, text: p.name }; })
    : (function() {
        var ny = new Date().getFullYear(), arr = [];
        for (var y = ny - 2; y <= ny + 5; y++) arr.push({ value: y, text: y + ' 年' });
        return arr;
      })();

  items.forEach(function(item) {
    var div = document.createElement('div');
    div.className = 'dropdown-item';
    div.textContent = item.text;
    div.dataset.value = item.value;
    div.addEventListener('click', function(e) {
      e.stopPropagation();
      var val = type === 'province' ? parseInt(this.dataset.value) : parseInt(this.dataset.value);
      if (type === 'province') {
        currentProvinceIndex = val;
        native.value = val;
        textEl.textContent = PROVINCES[val].name;
      } else {
        currentYear = val;
        native.value = val;
        textEl.textContent = val + '年';
      }
      closeAllPickers();
      updateActiveItem(dropdown, val);
      onSelectionChange();
    });
    dropdown.appendChild(div);
  });

  updateActiveItem(dropdown, type === 'province' ? currentProvinceIndex : currentYear);
  if (type === 'province') textEl.textContent = PROVINCES[currentProvinceIndex].name;
  else textEl.textContent = currentYear + '年';

  picker.addEventListener('click', function(e) {
    e.stopPropagation();
    if (picker.classList.contains('open')) { closeAllPickers(); }
    else { closeAllPickers(); picker.classList.add('open'); pickerOpen = picker; }
  });
}

function updateActiveItem(dropdown, value) {
  dropdown.querySelectorAll('.dropdown-item').forEach(function(item) {
    item.classList.toggle('active', parseInt(item.dataset.value) === value);
  });
}

function closeAllPickers() {
  document.querySelectorAll('.picker.open').forEach(function(p) { p.classList.remove('open'); });
  pickerOpen = null;
}

document.addEventListener('click', function() { closeAllPickers(); });

// ============================================================
// 五、秒级倒计时
// ============================================================

function getGaokaoDate(year, startDate) {
  return new Date(year, startDate.month - 1, startDate.day);
}

function calcTimeRemaining(province, year) {
  var gk = getGaokaoDate(year, province.startDate);
  var now = new Date();
  var totalSeconds = Math.floor((gk.getTime() - now.getTime()) / 1000);

  if (totalSeconds < 0) {
    return { days: Math.floor(Math.abs(totalSeconds) / 86400), hours: 0, mins: 0, secs: 0, isPast: true, isToday: false, totalSeconds: totalSeconds };
  }
  if (totalSeconds === 0) {
    return { days: 0, hours: 0, mins: 0, secs: 0, isPast: false, isToday: true, totalSeconds: 0 };
  }

  var days = Math.floor(totalSeconds / 86400);
  var hours = Math.floor((totalSeconds % 86400) / 3600);
  var mins = Math.floor((totalSeconds % 3600) / 60);
  var secs = totalSeconds % 60;

  return { days: days, hours: hours, mins: mins, secs: secs, isPast: false, isToday: false, totalSeconds: totalSeconds };
}

function pad(n) { return n < 10 ? '0' + n : n; }

function updateCountdownDisplay() {
  if (currentProvinceIndex === null) return;

  var province = PROVINCES[currentProvinceIndex];
  var t = calcTimeRemaining(province, currentYear);

  var elDays = document.getElementById('cd-days');
  var elHours = document.getElementById('cd-hours');
  var elMins = document.getElementById('cd-mins');
  var elSecs = document.getElementById('cd-secs');
  var examInfo = document.getElementById('examInfo');

  if (t.isPast) {
    elDays.textContent = t.days;
    elDays.classList.add('passed');
    elHours.textContent = '--';
    elMins.textContent = '--';
    elSecs.textContent = '--';
    examInfo.textContent = province.name + ' ' + currentYear + ' 年高考已结束';
  } else if (t.isToday) {
    elDays.textContent = '今天';
    elDays.classList.remove('passed');
    elHours.textContent = '高';
    elMins.textContent = '考';
    elSecs.textContent = '!';
    examInfo.textContent = province.name + ' 高考今日开考';
  } else {
    elDays.textContent = t.days;
    elDays.classList.remove('passed');
    elHours.textContent = pad(t.hours);
    elMins.textContent = pad(t.mins);
    elSecs.textContent = pad(t.secs);
    examInfo.textContent = province.name + ' ' + currentYear + ' 年高考';
  }

  updateProgressBar(province);
}

// ============================================================
// 六、备考进度条
// ============================================================

function updateProgressBar(province) {
  var section = document.getElementById('progressSection');
  var fill = document.getElementById('progressFill');
  var pct = document.getElementById('progressPct');
  section.classList.remove('hidden');

  var gkDate = getGaokaoDate(currentYear, province.startDate);
  // 起点：高考前 365 天
  var startDate = new Date(gkDate.getTime() - 365 * 86400000);
  var now = new Date();

  var total = gkDate.getTime() - startDate.getTime();
  var elapsed = now.getTime() - startDate.getTime();

  var percent = Math.round((elapsed / total) * 100);
  if (percent < 0) percent = 0;
  if (percent > 100) percent = 100;

  fill.style.width = percent + '%';
  pct.textContent = percent + '%';
}

// ============================================================
// 七、UI 更新
// ============================================================

function onSelectionChange() {
  var province = PROVINCES[currentProvinceIndex];

  document.getElementById('countdownEmpty').classList.add('hidden');
  document.getElementById('countdownMain').classList.remove('hidden');
  document.getElementById('quoteText').textContent = randomQuote();
  updateDetailCard(province);

  if (countdownTimer) clearInterval(countdownTimer);
  updateCountdownDisplay();
  countdownTimer = setInterval(updateCountdownDisplay, 1000);
}

function updateDetailCard(province) {
  var card = document.getElementById('detailCard');
  var body = document.getElementById('detailBody');
  card.classList.remove('hidden');

  var modeName = MODE_NAMES[province.mode] || province.mode;
  var startStr = province.startDate.month + '月' + province.startDate.day + '日';
  var endStr = province.endDate.month + '月' + province.endDate.day + '日';

  var html = '';
  html += '<p class="detail-summary">' + startStr + ' — ' + endStr + ' · 共 ' + province.days + ' 天</p>';
  html += '<p class="detail-sub">' + currentYear + '年 · ' + modeName + '</p>';
  html += '<div class="detail-rows">';
  html += '<div class="detail-row"><span class="label">考试时间</span><span class="value">' + currentYear + '年' + startStr + ' — ' + endStr + '</span></div>';
  html += '<div class="detail-row"><span class="label">高考模式</span><span class="value">' + modeName + '</span></div>';
  html += '<div class="detail-row"><span class="label">考试天数</span><span class="value">' + province.days + ' 天</span></div>';
  if (province.note) {
    html += '<div class="detail-row"><span class="label">备注</span><span class="value">' + province.note + '</span></div>';
  }
  html += '</div>';
  html += '<div class="exam-schedule"><h3>📝 科目安排</h3>';
  html += '<table class="schedule-table"><thead><tr><th class="date-col">日期</th><th>考试科目</th></tr></thead><tbody>';
  province.schedule.forEach(function(day) {
    html += '<tr><td class="date-col">' + day.date + '</td><td>' + day.subjects.join('、') + '</td></tr>';
  });
  html += '</tbody></table></div>';
  body.innerHTML = html;
}

// ============================================================
// 八、启动
// ============================================================

function init() {
  loadTheme();
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  document.getElementById('quoteText').textContent = randomQuote();
  buildPicker('province');
  buildPicker('year');
  onSelectionChange();
}

document.addEventListener('DOMContentLoaded', init);

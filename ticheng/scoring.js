/* 男生（初一 / 初二 / 初三） · 国家学生体质健康标准（2014年修订）评分核心
 * 表格取自《国家学生体质健康标准（2014年修订）》表1-1、1-3、1-5、1-7、1-11、1-13、1-15 及表2-3、2-5
 * 单项分按查表法（阶梯），不做插值：达到某档即可得分。
 * 另含石家庄体育中考 · 现场测试（必考 / 抽考 / 选考）评分（河北省 2024 年修订标准）。
 * 中考分数单独计算，不进入国标体测总分。
 */
(function (root) {
  'use strict';

  // ===================== 国家学生体质健康标准（男生 初一/初二/初三） =====================
  // [阈值, 单项得分]，按得分从高到低
  var STD_GRADES = {
    // ---------- 初一 ----------
    1: {
      bmi: { normal: [15.5, 22.1], lowWeight: 15.4, overweight: 24.9 },
      vital: [[3640, 100], [3520, 95], [3400, 90], [3150, 85], [2900, 80], [2780, 78],
              [2660, 76], [2540, 74], [2420, 72], [2300, 70], [2180, 68], [2060, 66],
              [1940, 64], [1820, 62], [1700, 60], [1600, 50], [1500, 40], [1400, 30],
              [1300, 20], [1200, 10]],
      run50: [[7.8, 100], [7.9, 95], [8.0, 90], [8.1, 85], [8.2, 80], [8.4, 78],
              [8.6, 76], [8.8, 74], [9.0, 72], [9.2, 70], [9.4, 68], [9.6, 66],
              [9.8, 64], [10.0, 62], [10.2, 60], [10.4, 50], [10.6, 40], [10.8, 30],
              [11.0, 20], [11.2, 10]],
      sitreach: [[17.6, 100], [15.9, 95], [14.2, 90], [12.3, 85], [10.4, 80], [9.1, 78],
                 [7.8, 76], [6.5, 74], [5.2, 72], [3.9, 70], [2.6, 68], [1.3, 66],
                 [0.0, 64], [-1.3, 62], [-2.6, 60], [-3.8, 50], [-5.0, 40], [-6.2, 30],
                 [-7.4, 20], [-8.6, 10]],
      longjump: [[225, 100], [218, 95], [211, 90], [203, 85], [195, 80], [191, 78],
                 [187, 76], [183, 74], [179, 72], [175, 70], [171, 68], [167, 66],
                 [163, 64], [159, 62], [155, 60], [150, 50], [145, 40], [140, 30],
                 [135, 20], [130, 10]],
      pullup: [[13, 100], [12, 95], [11, 90], [10, 85], [9, 80], [8, 76], [7, 72],
               [6, 68], [5, 64], [4, 60], [3, 50], [2, 40], [1, 30]],
      run1000: [[235, 100], [245, 95], [255, 90], [262, 85], [270, 80], [275, 78],
                [280, 76], [285, 74], [290, 72], [295, 70], [300, 68], [305, 66],
                [310, 64], [315, 62], [320, 60], [340, 50], [360, 40], [380, 30],
                [400, 20], [420, 10]]
    },
    // ---------- 初二 ----------
    2: {
      bmi: { normal: [15.7, 22.5], lowWeight: 15.6, overweight: 25.2 },
      vital: [[3940, 100], [3820, 95], [3700, 90], [3450, 85], [3200, 80], [3080, 78],
              [2960, 76], [2840, 74], [2720, 72], [2600, 70], [2480, 68], [2360, 66],
              [2240, 64], [2120, 62], [2000, 60], [1890, 50], [1780, 40], [1670, 30],
              [1560, 20], [1450, 10]],
      run50: [[7.5, 100], [7.6, 95], [7.7, 90], [7.8, 85], [7.9, 80], [8.1, 78],
              [8.3, 76], [8.5, 74], [8.7, 72], [8.9, 70], [9.1, 68], [9.3, 66],
              [9.5, 64], [9.7, 62], [9.9, 60], [10.1, 50], [10.3, 40], [10.5, 30],
              [10.7, 20], [10.9, 10]],
      sitreach: [[19.6, 100], [17.7, 95], [15.8, 90], [13.7, 85], [11.6, 80], [10.3, 78],
                 [9.0, 76], [7.7, 74], [6.4, 72], [5.1, 70], [3.8, 68], [2.5, 66],
                 [1.2, 64], [-0.1, 62], [-1.4, 60], [-2.6, 50], [-3.8, 40], [-5.0, 30],
                 [-6.2, 20], [-7.4, 10]],
      longjump: [[240, 100], [233, 95], [226, 90], [218, 85], [210, 80], [206, 78],
                 [202, 76], [198, 74], [194, 72], [190, 70], [186, 68], [182, 66],
                 [178, 64], [174, 62], [170, 60], [165, 50], [160, 40], [155, 30],
                 [150, 20], [145, 10]],
      pullup: [[14, 100], [13, 95], [12, 90], [11, 85], [10, 80], [9, 76], [8, 72],
               [7, 68], [6, 64], [5, 60], [4, 50], [3, 40], [2, 30], [1, 20]],
      run1000: [[230, 100], [235, 95], [240, 90], [247, 85], [255, 80], [260, 78],
                [265, 76], [270, 74], [275, 72], [280, 70], [285, 68], [290, 66],
                [295, 64], [300, 62], [305, 60], [325, 50], [345, 40], [365, 30],
                [385, 20], [405, 10]]
    },
    // ---------- 初三 ----------
    3: {
      bmi: { normal: [15.8, 22.8], lowWeight: 15.7, overweight: 26.0 },
      vital: [[4240, 100], [4120, 95], [4000, 90], [3750, 85], [3500, 80], [3380, 78],
              [3260, 76], [3140, 74], [3020, 72], [2900, 70], [2780, 68], [2660, 66],
              [2540, 64], [2420, 62], [2300, 60], [2180, 50], [2060, 40], [1940, 30],
              [1820, 20], [1700, 10]],
      run50: [[7.3, 100], [7.4, 95], [7.5, 90], [7.6, 85], [7.7, 80], [7.9, 78],
              [8.1, 76], [8.3, 74], [8.5, 72], [8.7, 70], [8.9, 68], [9.1, 66],
              [9.3, 64], [9.5, 62], [9.7, 60], [9.9, 50], [10.1, 40], [10.3, 30],
              [10.5, 20], [10.7, 10]],
      sitreach: [[21.6, 100], [19.7, 95], [17.8, 90], [15.8, 85], [13.8, 80], [12.4, 78],
                 [11.0, 76], [9.6, 74], [8.2, 72], [6.8, 70], [5.4, 68], [4.0, 66],
                 [2.6, 64], [1.2, 62], [-0.2, 60], [-1.4, 50], [-2.6, 40], [-3.8, 30],
                 [-5.0, 20], [-6.2, 10]],
      longjump: [[250, 100], [245, 95], [240, 90], [233, 85], [225, 80], [221, 78],
                 [217, 76], [213, 74], [209, 72], [205, 70], [201, 68], [197, 66],
                 [193, 64], [189, 62], [185, 60], [180, 50], [175, 40], [170, 30],
                 [165, 20], [160, 10]],
      pullup: [[15, 100], [14, 95], [13, 90], [12, 85], [11, 80], [10, 76], [9, 72],
               [8, 68], [7, 64], [6, 60], [5, 50], [4, 40], [3, 30], [2, 20], [1, 10]],
      run1000: [[220, 100], [225, 95], [230, 90], [237, 85], [245, 80], [250, 78],
                [255, 76], [260, 74], [265, 72], [270, 70], [275, 68], [280, 66],
                [285, 64], [290, 62], [295, 60], [315, 50], [335, 40], [355, 30],
                [375, 20], [395, 10]]
    }
  };

  // 加分：引体向上超过 100 分标准每 1 次加 1 分，最多 10 分；1000 米按缩短秒数加分
  var BONUS_PULLUP_100 = { 1: 13, 2: 14, 3: 15 };
  var BONUS_RUN1000_100 = { 1: 235, 2: 230, 3: 220 };
  var BONUS_1000 = [[35, 10], [32, 9], [29, 8], [26, 7], [23, 6],
                    [20, 5], [16, 4], [12, 3], [8, 2], [4, 1]];

  // 权重（%）
  var WEIGHT = { bmi: 15, vital: 15, run50: 20, sitreach: 10, longjump: 10, pullup: 10, run1000: 20 };

  var ITEMS = [
    { key: 'bmi', name: '体重指数', unit: '', kind: 'bmi', w: 15 },
    { key: 'vital', name: '肺活量', unit: 'ml', kind: 'high', w: 15 },
    { key: 'run50', name: '50米跑', unit: '秒', kind: 'low', w: 20 },
    { key: 'sitreach', name: '坐位体前屈', unit: 'cm', kind: 'high', w: 10 },
    { key: 'longjump', name: '立定跳远', unit: 'cm', kind: 'high', w: 10 },
    { key: 'pullup', name: '引体向上', unit: '次', kind: 'high', w: 10 },
    { key: 'run1000', name: '1000米跑', unit: '秒', kind: 'low', w: 20 }
  ];

  function normGrade(g) {
    var n = parseInt(g, 10);
    return STD_GRADES[n] ? n : 1;
  }
  function stdOf(grade) { return STD_GRADES[normGrade(grade)]; }

  function tableScore(table, value, kind) {
    if (value === null || value === undefined || value === '' || isNaN(value)) return null;
    var v = Number(value);
    for (var i = 0; i < table.length; i++) {
      var th = table[i][0], sc = table[i][1];
      if (kind === 'high' ? v >= th : v <= th) return sc;
    }
    return 0;
  }

  function bmiScore(bmi, grade) {
    if (bmi === null || bmi === undefined || isNaN(bmi)) return null;
    var b = stdOf(grade).bmi;
    if (bmi >= b.normal[0] && bmi <= b.normal[1]) return 100;
    if (bmi > b.overweight) return 60;
    return 80; // 低体重或超重
  }

  function bmiLevel(bmi, grade) {
    if (bmi === null || isNaN(bmi)) return '';
    var b = stdOf(grade).bmi;
    if (bmi < b.normal[0]) return '低体重';
    if (bmi <= b.normal[1]) return '正常';
    if (bmi <= b.overweight) return '超重';
    return '肥胖';
  }

  function bonusPullup(reps, grade) {
    if (reps === null || reps === undefined || isNaN(reps)) return 0;
    var base = BONUS_PULLUP_100[normGrade(grade)];
    return Math.min(10, Math.max(0, Math.floor(reps) - base));
  }

  function bonusRun1000(sec, grade) {
    if (sec === null || sec === undefined || isNaN(sec)) return 0;
    var cut = BONUS_RUN1000_100[normGrade(grade)] - sec;
    if (cut <= 0) return 0;
    for (var i = 0; i < BONUS_1000.length; i++) {
      if (cut >= BONUS_1000[i][0]) return BONUS_1000[i][1];
    }
    return 0;
  }

  // 把 4.56 这类「分.秒」录入值转总秒数；也接受 3'55" 或纯秒
  function parseRun1000(raw) {
    if (raw === null || raw === undefined || raw === '') return null;
    var t = String(raw).trim().replace(/[′'’]/g, "'").replace(/[″”]/g, '"');
    var quoted = t.match(/^(\d+)\s*'\s*(\d{1,2})/);
    if (quoted) return Number(quoted[1]) * 60 + Number(quoted[2]);
    t = t.replace(/[^\d.:]/g, '').replace(':', '.');
    var dec = t.match(/^(\d+)\.(\d{1,2})$/);
    if (dec) {
      var mm = Number(dec[1]);
      var ss = Number(dec[2].padEnd(2, '0'));    // 5.8 → 5'80" → 进位 6'20"
      while (ss >= 60) { mm += 1; ss -= 60; }
      if (mm >= 2 && mm <= 20) return mm * 60 + ss;
    }
    if (/^\d+$/.test(t)) {
      var n = Number(t);
      if (n > 100) return n;                     // 已是秒
      if (n >= 2 && n <= 20) return n * 60;      // 当作分钟
      return n;
    }
    var m3 = t.match(/(\d+)/);
    return m3 ? Number(m3[1]) : null;
  }

  function fmtRun1000(sec) {
    if (sec === null || isNaN(sec)) return '';
    var m = Math.floor(sec / 60), s = Math.round(sec % 60);
    return m + "'" + (s < 10 ? '0' : '') + s + '"';
  }

  // 一名学生某个学期的国标评分（opt.grade: 1/2/3）
  function scoreStudent(rec, opt) {
    opt = opt || {};
    rec = rec || {};
    var mode = opt.mode || 'strict'; // strict=缺测按0分；scaled=按已录项折算
    var grade = normGrade(opt.grade);
    var STD = STD_GRADES[grade];
    var h = num(rec.height), w = num(rec.weight);
    var bmi = (h && w && h > 0) ? +(w / Math.pow(h / 100, 2)).toFixed(1) : null;
    var raw = {
      bmi: bmi,
      vital: num(rec.vital),
      run50: num(rec.run50),
      sitreach: num(rec.sitreach),
      longjump: num(rec.longjump),
      pullup: num(rec.pullup),
      run1000: parseRun1000(rec.run1000)
    };
    // 立定跳远按「米」录入，换算成厘米计分
    var forScore = {
      bmi: bmi,
      vital: raw.vital,
      run50: raw.run50,
      sitreach: raw.sitreach,
      longjump: raw.longjump === null ? null : raw.longjump * 100,
      pullup: raw.pullup,
      run1000: raw.run1000
    };
    var parts = {}, sum = 0, wsum = 0, done = 0;
    ITEMS.forEach(function (it) {
      var sc;
      if (it.key === 'bmi') sc = bmiScore(forScore.bmi, grade);
      else sc = tableScore(STD[it.key], forScore[it.key], it.kind);
      var missing = (sc === null);
      if (missing) sc = 0; else { done++; wsum += it.w; sum += sc * it.w; }
      parts[it.key] = { score: sc, missing: missing, raw: raw[it.key], weight: it.w };
    });
    var bonus = bonusPullup(raw.pullup, grade) + bonusRun1000(raw.run1000, grade);
    var total;
    if (mode === 'scaled' && wsum > 0) total = sum / wsum;      // 已录项折算成百分制
    else total = sum / 100;                                      // 严格：未录按 0 分
    total = Math.round((total + bonus) * 10) / 10;
    return {
      bmi: bmi, bmiLevel: bmiLevel(bmi, grade), parts: parts, bonus: bonus,
      total: total, level: levelOf(total), missingCount: ITEMS.length - done,
      grade: grade, mode: mode
    };
  }

  function num(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = Number(v);
    return isNaN(n) ? null : n;
  }

  function levelOf(total) {
    if (total >= 90) return '优秀';
    if (total >= 80) return '良好';
    if (total >= 60) return '及格';
    return '不及格';
  }

  // ===================== 石家庄体育中考 · 现场测试（必考 / 抽考 / 选考） =====================
  // 标准来源：《河北省初中学业水平体育与健康科目考试现场测试项目成绩评定标准（2024年修订）》
  // 石家庄市中考体育现场测试满分 30 分：第一类必考 12 分、第二类抽考 10 分、第三类选考（七选一）8 分。
  // 完成测试但低于最低标准：按该项目满分的 80% 计（12→9.6，10→8，8→6.4）；未完成计 0 分。
  var ZK_EVENTS = {
    run1000: { key: 'run1000', field: 'zkRun1000', name: '1000米跑', short: '1000米', group: 'must', max: 12, kind: 'low',
               unit: '分.秒', ph: "4.05 或 4'05\"", round: 'run', honor: 217,
               rows: [[245, 12], [250, 11.5], [254, 11], [258, 10.5], [264, 10], [269, 9.6]] },
    run50: { key: 'run50', field: 'zkRun50', name: '50米跑', short: '50米', group: 'draw', max: 10, kind: 'low',
             unit: '秒', ph: '如 7.9', round: 'ceil1', honor: 7.3,
             rows: [[7.7, 10], [7.9, 9.5], [8.1, 9], [8.3, 8.5], [8.5, 8]] },
    longjump: { key: 'longjump', field: 'zkLongjump', name: '立定跳远', short: '立定跳远', group: 'draw', max: 10, kind: 'high',
                unit: '米', ph: '如 2.18', round: 'floor2', honor: 2.50,
                rows: [[2.25, 10], [2.21, 9.5], [2.17, 9], [2.13, 8.5], [2.08, 8]] },
    rope: { key: 'rope', field: 'zkRope', name: '1分钟跳绳', short: '跳绳', group: 'draw', max: 10, kind: 'high',
            unit: '次', ph: '如 155', round: 'int', honor: 175,
            rows: [[165, 10], [160, 9.5], [155, 9], [150, 8.5], [145, 8]] },
    pullup: { key: 'pullup', field: 'zkPullup', name: '引体向上', short: '引体向上', group: 'draw', max: 10, kind: 'high',
              unit: '次', ph: '如 8', round: 'int', honor: 15,
              rows: [[11, 10], [10, 9.5], [9, 9], [8, 8.5], [7, 8]] },
    medball: { key: 'medball', field: 'zkMedball', name: '掷实心球', short: '实心球', group: 'draw', max: 10, kind: 'high',
               unit: '米', ph: '如 8.1', round: 'floor1', honor: 8.5,
               rows: [[8.5, 10], [8.2, 9.5], [8.0, 9], [7.7, 8.5], [7.5, 8]] },
    football: { key: 'football', field: 'zkFootball', name: '足球运球绕杆', short: '足球', group: 'choice', max: 8, kind: 'low',
                unit: '秒', ph: '如 13.2', round: 'ceil1', honor: 12.1,
                rows: [[12.1, 8], [12.9, 7.5], [13.7, 7], [14.5, 6.4]] },
    basketball: { key: 'basketball', field: 'zkBasketball', name: '篮球运球绕杆', short: '篮球', group: 'choice', max: 8, kind: 'low',
                  unit: '秒', ph: '如 15.3', round: 'ceil1', honor: 13.1,
                  rows: [[14.1, 8], [14.9, 7.5], [15.7, 7], [16.5, 6.4]] },
    volleyball: { key: 'volleyball', field: 'zkVolleyball', name: '排球正面双手垫球', short: '排球', group: 'choice', max: 8, kind: 'high',
                  unit: '次', ph: '如 16', round: 'int', honor: 35,
                  rows: [[15, 8], [14, 7.5], [13, 7], [12, 6.4]] }
  };
  var ZK_KEYS = ['run1000', 'run50', 'longjump', 'rope', 'pullup', 'medball', 'football', 'basketball', 'volleyball'];
  var ZK_MUST_KEYS = ['run1000'];
  var ZK_DRAW_KEYS = ['run50', 'longjump', 'rope', 'pullup', 'medball'];
  var ZK_CHOICE_KEYS = ['football', 'basketball', 'volleyball'];
  var ZK_MAX = 30;

  // 成绩取整规则
  function zkRoundValue(v, round) {
    switch (round) {
      case 'ceil1': return Math.ceil(v * 10 - 1e-9) / 10;   // 向上取整 0.1 秒
      case 'floor1': return Math.floor(v * 10 + 1e-9) / 10; // 向下取整 0.1 米（实心球）
      case 'floor2': return Math.floor(v * 100 + 1e-9) / 100; // 精确到 0.01 米（立定跳远）
      default: return Math.floor(v + 1e-9);                  // 次数取整
    }
  }

  // 单项中考评分：返回 { score, missing, honor, value }（value 为取整后的成绩）
  function zkEventScore(rec, key) {
    var ev = ZK_EVENTS[key];
    var miss = { score: null, missing: true, honor: false, value: null };
    if (!ev || !rec) return miss;
    var raw = rec[ev.field];
    if (raw === null || raw === undefined || raw === '') return miss;
    var v;
    if (ev.round === 'run') {
      v = parseRun1000(raw);            // 秒
      if (v === null || isNaN(v)) return miss;
    } else {
      var n = Number(raw);
      if (isNaN(n)) return miss;
      v = zkRoundValue(n, ev.round);
    }
    if (v <= 0) return { score: 0, missing: false, honor: false, value: v };
    for (var i = 0; i < ev.rows.length; i++) {
      var th = ev.rows[i][0], sc = ev.rows[i][1];
      if (ev.kind === 'high' ? v >= th : v <= th) {
        var honor = (ev.kind === 'high' ? v >= ev.honor : v <= ev.honor);
        return { score: sc, missing: false, honor: honor, value: v };
      }
    }
    return { score: Math.round(ev.max * 0.8 * 10) / 10, missing: false, honor: false, value: v };
  }

  // 决定选考计分项目：优先本人指定的 zkPick；未指定时取已录三项中得分最高的一项
  function zkChoiceKey(rec, pick) {
    if (pick && ZK_EVENTS[pick] && ZK_EVENTS[pick].group === 'choice') return pick;
    var best = null, bestSc = -1;
    ZK_CHOICE_KEYS.forEach(function (k) {
      var r = zkEventScore(rec, k);
      if (!r.missing && r.score > bestSc) { bestSc = r.score; best = k; }
    });
    return best;
  }

  // 现场测试合计（满分 30）：opt = { draw: 抽考项 key, pick: 选考项 key }
  function zkTotal(rec, opt) {
    opt = opt || {};
    var drawKey = opt.draw;
    if (ZK_DRAW_KEYS.indexOf(drawKey) < 0) drawKey = 'rope';
    var must = zkEventScore(rec, 'run1000');
    var draw = zkEventScore(rec, drawKey);
    var pickKey = zkChoiceKey(rec, opt.pick);
    var choice = pickKey ? zkEventScore(rec, pickKey) : { score: null, missing: true, honor: false, value: null };
    var total = 0, missingCount = 0, honorCount = 0;
    [must, draw, choice].forEach(function (r) {
      if (r.missing) missingCount++;
      else { total += r.score; if (r.honor) honorCount++; }
    });
    total = Math.round(total * 10) / 10;
    return {
      must: must, draw: draw, choice: choice, drawKey: drawKey, pick: pickKey,
      pickFallback: (!opt.pick && !!pickKey), total: total, max: ZK_MAX,
      missingCount: missingCount, honorAll: (missingCount === 0 && honorCount === 3),
      honorCount: honorCount
    };
  }

  var api = {
    STD: STD_GRADES[1], STD_GRADES: STD_GRADES, stdOf: stdOf, normGrade: normGrade,
    ITEMS: ITEMS, WEIGHT: WEIGHT, BONUS_1000: BONUS_1000,
    tableScore: tableScore, bmiScore: bmiScore, bmiLevel: bmiLevel,
    bonusPullup: bonusPullup, bonusRun1000: bonusRun1000,
    parseRun1000: parseRun1000, fmtRun1000: fmtRun1000,
    scoreStudent: scoreStudent, levelOf: levelOf, num: num,
    ZK_EVENTS: ZK_EVENTS, ZK_KEYS: ZK_KEYS, ZK_MUST_KEYS: ZK_MUST_KEYS,
    ZK_DRAW_KEYS: ZK_DRAW_KEYS, ZK_CHOICE_KEYS: ZK_CHOICE_KEYS, ZK_MAX: ZK_MAX,
    zkEventScore: zkEventScore, zkChoiceKey: zkChoiceKey, zkTotal: zkTotal,
    zkRoundValue: zkRoundValue
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SCORE = api;
})(typeof window !== 'undefined' ? window : this);
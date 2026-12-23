/* 初一男生 · 国家学生体质健康标准（2014年修订）评分核心
 * 表格取自《国家学生体质健康标准（2014年修订）》表1-1、1-3、1-5、1-7、1-9、1-11、1-13 及表2-3
 * 单项分按查表法（阶梯），不做插值：达到某档即可得分。
 */
(function (root) {
  'use strict';

  // [阈值, 单项得分]，按得分从高到低
  var STD = {
    // 体重指数 BMI：正常 100 分，低体重/超重 80 分，肥胖 60 分
    bmi: { normal: [15.5, 22.1], lowWeight: 15.4, overweight: 24.9 },
    // 肺活量 ml（高优）
    vital: [[3640, 100], [3520, 95], [3400, 90], [3150, 85], [2900, 80], [2780, 78],
            [2660, 76], [2540, 74], [2420, 72], [2300, 70], [2180, 68], [2060, 66],
            [1940, 64], [1820, 62], [1700, 60], [1600, 50], [1500, 40], [1400, 30],
            [1300, 20], [1200, 10]],
    // 50 米 秒（低优）
    run50: [[7.8, 100], [7.9, 95], [8.0, 90], [8.1, 85], [8.2, 80], [8.4, 78],
            [8.6, 76], [8.8, 74], [9.0, 72], [9.2, 70], [9.4, 68], [9.6, 66],
            [9.8, 64], [10.0, 62], [10.2, 60], [10.4, 50], [10.6, 40], [10.8, 30],
            [11.0, 20], [11.2, 10]],
    // 坐位体前屈 cm（高优）
    sitreach: [[17.6, 100], [15.9, 95], [14.2, 90], [12.3, 85], [10.4, 80], [9.1, 78],
               [7.8, 76], [6.5, 74], [5.2, 72], [3.9, 70], [2.6, 68], [1.3, 66],
               [0.0, 64], [-1.3, 62], [-2.6, 60], [-3.8, 50], [-5.0, 40], [-6.2, 30],
               [-7.4, 20], [-8.6, 10]],
    // 立定跳远 cm（高优）
    longjump: [[225, 100], [218, 95], [211, 90], [203, 85], [195, 80], [191, 78],
               [187, 76], [183, 74], [179, 72], [175, 70], [171, 68], [167, 66],
               [163, 64], [159, 62], [155, 60], [150, 50], [145, 40], [140, 30],
               [135, 20], [130, 10]],
    // 引体向上 次（高优）
    pullup: [[13, 100], [12, 95], [11, 90], [10, 85], [9, 80], [8, 76], [7, 72],
             [6, 68], [5, 64], [4, 60], [3, 50], [2, 40], [1, 30]],
    // 1000 米 秒（低优）
    run1000: [[235, 100], [245, 95], [255, 90], [262, 85], [270, 80], [275, 78],
              [280, 76], [285, 74], [290, 72], [295, 70], [300, 68], [305, 66],
              [310, 64], [315, 62], [320, 60], [340, 50], [360, 40], [380, 30],
              [400, 20], [420, 10]]
  };

  // 加分：引体向上每超 100 分标准（13 次）1 次加 1 分，最多 10 分
  // 1000 米按缩短秒数加分（表2-3）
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

  function tableScore(table, value, kind) {
    if (value === null || value === undefined || value === '' || isNaN(value)) return null;
    var v = Number(value);
    for (var i = 0; i < table.length; i++) {
      var th = table[i][0], sc = table[i][1];
      if (kind === 'high' ? v >= th : v <= th) return sc;
    }
    return 0;
  }

  function bmiScore(bmi) {
    if (bmi === null || bmi === undefined || isNaN(bmi)) return null;
    if (bmi >= STD.bmi.normal[0] && bmi <= STD.bmi.normal[1]) return 100;
    if (bmi >= 25.0) return 60;
    return 80; // 低体重或超重
  }

  function bmiLevel(bmi) {
    if (bmi === null || isNaN(bmi)) return '';
    if (bmi < STD.bmi.normal[0]) return '低体重';
    if (bmi <= STD.bmi.normal[1]) return '正常';
    if (bmi <= STD.bmi.overweight) return '超重';
    return '肥胖';
  }

  function bonusPullup(reps) {
    if (reps === null || reps === undefined || isNaN(reps)) return 0;
    return Math.min(10, Math.max(0, Math.floor(reps) - 13));
  }

  function bonusRun1000(sec) {
    if (sec === null || sec === undefined || isNaN(sec)) return 0;
    var cut = 235 - sec;
    if (cut <= 0) return 0;
    for (var i = 0; i < BONUS_1000.length; i++) {
      if (cut >= BONUS_1000[i][0]) return BONUS_1000[i][1];
    }
    return 0;
  }

  // 把 4.56 这类「分.秒」录入值转总秒数；也接受 3'55" 或纯秒
  function parseRun1000(raw) {
    // 支持：4.56（分.秒）、4'56"、4:56、纯秒（>100）、以及 5.8 / 5.10？ 这类不完整写法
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

  // 一名学生的全部评分
  function scoreStudent(stu, opt) {
    opt = opt || {};
    var mode = opt.mode || 'strict'; // strict=缺测按0分；scaled=按已录项折算
    var h = num(stu.height), w = num(stu.weight);
    var bmi = (h && w && h > 0) ? +(w / Math.pow(h / 100, 2)).toFixed(1) : null;
    var raw = {
      bmi: bmi,
      vital: num(stu.vital),
      run50: num(stu.run50),
      sitreach: num(stu.sitreach),
      longjump: num(stu.longjump) === null ? null : num(stu.longjump),
      pullup: num(stu.pullup),
      run1000: parseRun1000(stu.run1000)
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
      if (it.key === 'bmi') sc = bmiScore(forScore.bmi);
      else sc = tableScore(STD[it.key], forScore[it.key], it.kind);
      var missing = (sc === null);
      if (missing) sc = 0; else { done++; wsum += it.w; sum += sc * it.w; }
      parts[it.key] = { score: sc, missing: missing, raw: raw[it.key], weight: it.w };
    });
    var bonus = bonusPullup(raw.pullup) + bonusRun1000(raw.run1000);
    var total;
    if (mode === 'scaled' && wsum > 0) total = sum / wsum;      // 已录项折算成百分制
    else total = (sum + 0) / 100;                                // 严格：未录按 0 分
    total = Math.round((total + bonus) * 10) / 10;
    var maxTotal = mode === 'scaled' ? 100 + bonus : 100;
    return {
      bmi: bmi, bmiLevel: bmiLevel(bmi), parts: parts, bonus: bonus,
      total: total, level: levelOf(total), missingCount: ITEMS.length - done,
      maxScore: mode === 'scaled' && wsum > 0 ? 100 : 100, mode: mode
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

  /* ---------- 石家庄体育中考 · 现场测试选考项目（足球 / 篮球 / 排球） ----------
   * 标准来源：《河北省初中学业水平体育与健康科目考试现场测试项目成绩评定标准（2024年修订）》
   * 石家庄市中考体育现场测试第三类选考项目（七选一，满分 8 分）。
   * 注意：此项成绩单独计算，不计入国家学生体质健康测试总分。
   */
  var ZK_ITEMS = [
    { key: 'zkFootball',   name: '足球运球绕杆',     short: '足球', kind: 'low' },
    { key: 'zkBasketball', name: '篮球运球绕杆',     short: '篮球', kind: 'low' },
    { key: 'zkVolleyball', name: '排球正面双手垫球', short: '排球', kind: 'high' }
  ];
  var ZK_MAX = 8;          // 选考项目满分 8 分
  var ZK_BASE = 6.4;       // 完成测试但未达最低标准：按满分的 80% 计
  var ZK_STD = {
    m: {  // 男生
      zkFootball:   { honor: 12.1, rows: [[12.1, 8], [12.9, 7.5], [13.7, 7], [14.5, 6.4]] },
      zkBasketball: { honor: 13.1, rows: [[14.1, 8], [14.9, 7.5], [15.7, 7], [16.5, 6.4]] },
      zkVolleyball: { honor: 35,   rows: [[15, 8], [14, 7.5], [13, 7], [12, 6.4]] }
    },
    f: {  // 女生
      zkFootball:   { honor: 13.7, rows: [[13.7, 8], [14.5, 7.5], [15.3, 7], [16.1, 6.4]] },
      zkBasketball: { honor: 14.3, rows: [[15.8, 8], [16.6, 7.5], [17.4, 7], [18.4, 6.4]] },
      zkVolleyball: { honor: 35,   rows: [[15, 8], [14, 7.5], [13, 7], [12, 6.4]] }
    }
  };

  // 计时成绩向上取整到 0.1 秒（如 14.21 秒 → 14.3 秒）
  function zkCeil1(v) { return Math.ceil(v * 10 - 1e-9) / 10; }

  // 单项选考评分：返回 { score, missing, honor, value }
  //   missing=true 表示未录入；value 为按规则取整后的成绩（秒 / 次）
  function zkScore(stu, key, gender) {
    var raw = num(stu ? stu[key] : null);
    if (raw === null) return { score: null, missing: true, honor: false, value: null };
    var g = (gender === 'f' ? ZK_STD.f : ZK_STD.m)[key];
    if (!g) return { score: null, missing: true, honor: false, value: null };
    var kind = (key === 'zkVolleyball') ? 'high' : 'low';
    var v = kind === 'low' ? zkCeil1(raw) : Math.floor(raw);
    if (v <= 0) return { score: 0, missing: false, honor: false, value: v };
    for (var i = 0; i < g.rows.length; i++) {
      var th = g.rows[i][0], sc = g.rows[i][1];
      if (kind === 'high' ? v >= th : v <= th) {
        var honor = (kind === 'high' ? v >= g.honor : v <= g.honor);
        return { score: sc, missing: false, honor: honor, value: v };
      }
    }
    return { score: ZK_BASE, missing: false, honor: false, value: v };
  }

  // 三项中已录成绩的最高分（仅作参考，实际考试七选一）
  function zkBest(stu, gender) {
    var best = null;
    ZK_ITEMS.forEach(function (it) {
      var r = zkScore(stu, it.key, gender);
      if (!r.missing && (best === null || r.score > best.score)) {
        best = { key: it.key, name: it.short, score: r.score, honor: r.honor };
      }
    });
    return best;
  }

  var api = {
    STD: STD, ITEMS: ITEMS, WEIGHT: WEIGHT, BONUS_1000: BONUS_1000,
    ZK_ITEMS: ZK_ITEMS, ZK_STD: ZK_STD, ZK_MAX: ZK_MAX, ZK_BASE: ZK_BASE,
    tableScore: tableScore, bmiScore: bmiScore, bmiLevel: bmiLevel,
    bonusPullup: bonusPullup, bonusRun1000: bonusRun1000,
    parseRun1000: parseRun1000, fmtRun1000: fmtRun1000,
    scoreStudent: scoreStudent, levelOf: levelOf, num: num,
    zkScore: zkScore, zkBest: zkBest, zkCeil1: zkCeil1
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SCORE = api;
})(typeof window !== 'undefined' ? window : this);

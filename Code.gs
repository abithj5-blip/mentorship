const SS_ID = '1-DOu6rwJs5j0ptfE-N7w48gUazOymsyxBcjwXs_sG4Q';
const TZ = 'Asia/Kolkata';
function book() { return SpreadsheetApp.openById(SS_ID); }
function clean(v, max) { v = String(v == null ? '' : v).slice(0, max || 500); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function frac(v, max) { v = clean(v, max); return /^\d+\s*[\/\-.]\s*\d+$/.test(v) ? "'" + v : v; }
function fracRead(v) { return v instanceof Date ? Utilities.formatDate(v, TZ, 'd/M') : txt(v); }
function split(v) { return String(v || '').split('|').map(function (s) { return s.trim(); }).filter(String); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function body(sh) { const v = sh.getDataRange().getValues(); v.shift(); return v; }
/* A request that only reads (a student's page, the mentor desk) reads each tab once: MEMO holds the rows for that one request. Writes never use it. */
let MEMO = null;
function tab(ss, name) {
  if (MEMO && MEMO[name]) return MEMO[name].slice();
  const sh = ss.getSheetByName(name), v = sh ? body(sh) : [];
  if (MEMO) MEMO[name] = v;
  return v.slice();
}
function txt(v) { return v instanceof Date ? Utilities.formatDate(v, TZ, 'dd-MM-yyyy') : String(v == null ? '' : v).trim(); }
function when(v) { return v instanceof Date ? Utilities.formatDate(v, TZ, 'dd-MM-yyyy hh:mm a') : String(v || ''); }
function day(v) {
  if (v instanceof Date) { const k = Utilities.formatDate(v, TZ, 'yyyy-MM-dd').split('-'); return Date.UTC(+k[0], +k[1] - 1, +k[2]); }
  const t = String(v || ''), m = t.match(/(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/), iso = m ? null : t.match(/(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/);
  if (iso) return (+iso[2] >= 1 && +iso[2] <= 12 && +iso[3] >= 1 && +iso[3] <= 31) ? Date.UTC(+iso[1], +iso[2] - 1, +iso[3]) : null;
  return (m && +m[2] >= 1 && +m[2] <= 12 && +m[1] >= 1 && +m[1] <= 31) ? Date.UTC(+m[3], +m[2] - 1, +m[1]) : null;
}
/* a section or attendance percentage typed in the sheet: anything above 100 is a typing slip and is left out */
function pct100(v) { const n = num(v); return n == null || n > 100 ? null : n; }
function num(v) { const n = parseFloat(String(v).replace(/[^0-9.\-]/g, '')); return isNaN(n) ? null : n; }
function refc(v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20); }
function roll(v) { return String(v || '').trim().toUpperCase(); }
function alertEmail(ss, subject, lines) {
  try {
    const to = String(settings(ss)['Alert email'] || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) return;
    const c = CacheService.getScriptCache(), k = 'mail_' + Utilities.formatDate(new Date(), TZ, 'yyyyMMdd'), n = Number(c.get(k) || 0);
    if (n >= 60) return;
    c.put(k, String(n + 1), 21600);
    MailApp.sendEmail(to, 'Mentorship site: ' + subject, lines.filter(String).join('\n') + '\n\nOpen the mentor desk: https://mentorship.abithsirenglish.com/mentor.html');
  } catch (x) {}
}
function authoriseEmail() {
  const to = String(settings(book())['Alert email'] || '').trim();
  MailApp.sendEmail(to, 'Mentorship site: email alerts are on', 'This is a test. From now on you get an email here for every new enquiry, waitlist sign-up, free test and payment confirmation.\n\nTo stop the emails, clear the "Alert email" value in the Settings tab of the sheet.');
}
function settings(ss) {
  const m = {};
  tab(ss, 'Settings').forEach(function (r) { m[String(r[0]).trim()] = String(r[1]).trim(); });
  return m;
}
function tries(key) { return Number(CacheService.getScriptCache().get('f_' + key) || 0); }
function failed(key) { const c = CacheService.getScriptCache(); c.put('f_' + key, String(tries(key) + 1), 900); }
function mentorOk(ss, pin) {
  if (tries('mentor') >= 10) return 'locked';
  if (String(pin || '').trim() && String(pin).trim() === settings(ss)['Mentor PIN']) return 'ok';
  failed('mentor'); return 'bad';
}

/* ---------- read ---------- */
function monthSpan(v) {
  const M = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const m = String(v || '').trim().match(/^([A-Za-z]{3,9})(?:\s*\/\s*([A-Za-z]{3,9}))?\s+(\d{4})$/);
  if (!m) return null;
  const a = M.indexOf(m[1].slice(0, 3).toLowerCase()), b = m[2] ? M.indexOf(m[2].slice(0, 3).toLowerCase()) : a;
  if (a < 0 || b < 0 || b < a) return null;
  return { start: Date.UTC(+m[3], a, 1), end: Date.UTC(+m[3], b + 1, 0) };
}
function exams(ss) {
  const t = today();
  return tab(ss, 'Exams').filter(function (r) { return r[0] && String(r[3]).toLowerCase() !== 'no'; }).map(function (r) {
    const d = day(r[1]), ms = d ? null : monthSpan(r[1]);
    if (d && d >= t) return { name: txt(r[0]), date: txt(r[1]), days: Math.round((d - t) / 86400000), note: txt(r[2]), k: d };
    if (ms && ms.end >= t) return { name: txt(r[0]), date: txt(r[1]), days: null, month: true, note: txt(r[2]), k: ms.start + 1 };
    return null;
  }).filter(Boolean).sort(function (a, b) { return a.k - b.k; }).slice(0, 24).map(function (e) { delete e.k; return e; });
}
function doGet(e) {
  if (e && e.parameter && e.parameter.what === 'exams') return out(exams(book()));
  if (e && e.parameter && e.parameter.what === 'predict') return ContentService.createTextOutput(predLive(book(), false)).setMimeType(ContentService.MimeType.JSON);
  const ss = book(), rows = ss.getSheetByName('Programmes').getDataRange().getDisplayValues();
  rows.shift();
  const enrolled = {};
  tab(ss, 'Students').forEach(function (s) { if (s[0] && String(s[8]).toLowerCase() !== 'no') { const k = txt(s[3]); enrolled[k] = (enrolled[k] || 0) + 1; } });
  return out(rows.filter(function (r) { return r[0] && String(r[11]).toLowerCase() !== 'no'; }).map(function (r) {
    const total = num(r[14]), manual = String(r[13] || '').trim() === '' ? null : num(r[13]);
    const left = manual != null ? Math.max(0, manual) : (total ? Math.max(0, total - (enrolled[r[0]] || 0)) : '');
    return { name: r[0], short: r[1], status: r[2], fee: r[3], dur: r[4], who: r[5], forW: r[6], tags: split(r[7]), pts: split(r[8]), plan: r[9], course: r[10],
      starts: String(r[12] || '').trim(), left: left, total: total || '' };
  }));
}

function progressRows(ss) {
  const rows = tab(ss, 'Progress').filter(function (r) { return r[0]; }).map(function (r) {
    const s = num(r[3]), mx = num(r[4]);
    return { roll: roll(r[0]), d: day(r[1]), date: txt(r[1]), test: txt(r[2]).replace(/\s+/g, ' '), tk: txt(r[2]).replace(/\s+/g, ' ').toLowerCase(), score: s, max: mx,
      pct: (s != null && mx > 0 && s <= mx) ? Math.round(s / mx * 1000) / 10 : null, rank: txt(r[5]), size: txt(r[6]),
      att: pct100(r[7]), quiz: fracRead(r[8]), track: txt(r[9]), next: txt(r[10]), revise: txt(r[11]), note: txt(r[12]),
      e: pct100(r[13]), q: pct100(r[14]), rs: pct100(r[15]), ga: pct100(r[16]), comp: pct100(r[17]) };
  });
  const seen = {};
  rows.forEach(function (p) { p.rawd = p.d; if (p.d) seen[p.roll] = p.d; else p.d = seen[p.roll] || 0; });
  return rows.map(function (p, i) { p.i = i; return p; }).sort(function (a, b) { return (a.d - b.d) || (a.i - b.i); });
}
function checkinDays(ss) {
  const byRoll = {}, byName = {};
  tab(ss, 'Checkins').forEach(function (r) {
    const d = day(r[0]); if (!d) return;
    const k = roll(r[8]), n = String(r[1] || '').trim().toLowerCase();
    if (k) (byRoll[k] = byRoll[k] || {})[d] = 1;
    else if (n) (byName[n] = byName[n] || {})[d] = 1;
  });
  const cnt = {};
  tab(ss, 'Students').forEach(function (s) { if (s[0] && String(s[8]).toLowerCase() !== 'no') { const n = String(s[2] || '').trim().toLowerCase(); cnt[n] = (cnt[n] || 0) + 1; } });
  return { byRoll: byRoll, byName: byName, cnt: cnt };
}
/* A student's check-in days: those sent with the roll number, plus roll-less ones under the name when no other active student has that name. */
function ckFor(ck, name, r) {
  const n = String(name || '').trim().toLowerCase();
  return Object.assign({}, ck.cnt[n] === 1 ? (ck.byName[n] || {}) : {}, ck.byRoll[r] || {});
}
function today() { return day(new Date()); }
function dayStats(set) {
  set = set || {};
  const t = today(), D = 86400000, last14 = [];
  for (let i = 13; i >= 0; i--) last14.push(!!set[t - i * D]);
  let streak = 0, start = set[t] ? t : t - D;
  while (set[start - streak * D]) streak++;
  const keys = Object.keys(set).map(Number).sort(function (a, b) { return b - a; });
  let lastRun = 0; while (keys.length && set[keys[0] - lastRun * D]) lastRun++;
  let best = 0, run = 0, prev = null;
  keys.slice().reverse().forEach(function (k) { run = (prev != null && k - prev === D) ? run + 1 : 1; if (run > best) best = run; prev = k; });
  return { last14: last14, streak: streak, lastDays: keys.length ? Math.round((t - keys[0]) / D) : null, lastRun: lastRun, best: best, total: keys.length };
}
function studentByLogin(ss, r, pin) {
  return tab(ss, 'Students').filter(function (s) {
    return roll(s[0]) === r && String(s[8]).toLowerCase() !== 'no';
  })[0];
}
function studentAuth(ss, d) {
  const r = roll(d.roll), key = 'p_' + r;
  if (!r) return { err: 'missing' };
  if (tries(key) >= 5 || tries('p_all') >= 40) return { err: 'locked' };
  const s = studentByLogin(ss, r, d.pin);
  if (!s) { failed(key); failed('p_all'); return { err: 'bad' }; }
  return { s: s, r: r };
}
function fbRows(ss) {
  return tab(ss, 'Feedback').filter(function (x) { return x[1]; }).map(function (x) {
    return { when: when(x[0]), roll: roll(x[1]), prog: txt(x[3]), rating: num(x[4]), doubts: /^y/i.test(x[5]), hw: /^y/i.test(x[6]), comment: txt(x[7]), month: x[0] instanceof Date ? Utilities.formatDate(x[0], TZ, 'yyyy-MM') : txt(x[8]) };
  });
}
function mockDay(v, ts) {
  const d = day(v); if (d) return d;
  const m = String(v || '').match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : day(ts);
}
function mockAll(ss) {
  return tab(ss, 'Mocks').map(function (x, i) { x.__row = i + 2; return x; }).filter(function (x) { return x[1]; }).map(function (x) {
    const sc = num(x[5]), mx = num(x[6]), d = mockDay(x[7], x[0]);
    return { row: x.__row, roll: roll(x[1]), d: d, date: d ? Utilities.formatDate(new Date(d), 'UTC', 'dd-MM-yyyy') : '', source: txt(x[3]), name: txt(x[4]), score: sc, max: mx,
      pct: (sc != null && mx) ? Math.round(sc / mx * 1000) / 10 : null, e: num(x[8]), q: num(x[9]), rs: num(x[10]), ga: num(x[11]) };
  });
}
function mockRows(ss, r) { return mockAll(ss).filter(function (x) { return x.roll === r; }); }
function withMocks(rows, mocks) {
  return rows.concat(mocks.filter(function (m) { return m.d && m.pct != null; }).map(function (m) {
    return { roll: m.roll, d: m.d, rawd: m.d, date: m.date, test: m.name, tk: 'mock ' + String(m.name).toLowerCase(), score: m.score, max: m.max, pct: m.pct, rank: '', size: '', att: null, quiz: '', track: '', next: '', revise: '', note: '',
      e: m.e, q: m.q, rs: m.rs, ga: m.ga, comp: null, own: true, src: m.source };
  })).sort(function (a, b) { return (a.d - b.d) || ((a.own ? 1 : 0) - (b.own ? 1 : 0)) || ((a.i || 0) - (b.i || 0)); });
}
function payRows(ss) {
  return tab(ss, 'Payments').map(function (p, i) {
    return { row: i + 2, when: when(p[0]), name: txt(p[1]), phone: txt(p[2]), prog: txt(p[3]), amount: txt(p[4]), ref: txt(p[5]), paid: txt(p[6]),
      by: refc(p[7]), status: txt(p[8]) || 'New', checker: txt(p[9]), notes: txt(p[11]) };
  }).filter(function (p) { return p.ref; });
}
/* A student's own referral count changes rarely and takes four tabs to work out, so it is kept for 10 minutes. */
function myRefs(ss, r) {
  const c = CacheService.getScriptCache(), k = 'ref_' + refc(r);
  try { const hit = c.get(k); if (hit) return JSON.parse(hit).v; } catch (e) {}
  const v = refStats(ss).filter(function (x) { return x.code === refc(r); })[0] || null;
  try { c.put(k, JSON.stringify({ v: v }), 600); } catch (e) {}
  return v;
}
function refStats(ss) {
  const m = {}, names = {};
  tab(ss, 'Students').forEach(function (s) { if (s[0]) names[roll(s[0])] = txt(s[2]); });
  const add = function (code, k, who) { code = refc(code); if (!code) return; const o = m[code] = m[code] || { code: code, name: names[code] || '', enq: 0, wait: 0, test: 0, paid: 0, joined: 0, people: [] }; o[k]++; if (who && o.people.length < 12 && o.people.indexOf(who) < 0) o.people.push(who); };
  tab(ss, 'Enquiries').forEach(function (r) { if (r[1] || r[2]) add(r[10], 'enq', txt(r[1])); });
  tab(ss, 'Waitlist').forEach(function (r) { if (r[2]) add(r[6], 'wait', txt(r[1])); });
  tab(ss, 'Diagnostic').forEach(function (r) { if (r[2]) add(r[12], 'test', txt(r[1])); });
  tab(ss, 'Payments').forEach(function (r) { if (r[5]) { add(r[7], 'paid', txt(r[1])); if (txt(r[8]) === 'Verified') add(r[7], 'joined', ''); } });
  return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return (b.joined - a.joined) || ((b.enq + b.wait + b.test + b.paid) - (a.enq + a.wait + a.test + a.paid)); });
}
function doubtRows(ss) {
  return tab(ss, 'Doubts').map(function (d, i) {
    return { row: i + 2, when: when(d[0]), roll: roll(d[1]), name: txt(d[2]), subject: txt(d[3]), text: txt(d[4]), photo: /^y/i.test(d[5]),
      status: txt(d[6]) || 'Open', answer: txt(d[7]), by: txt(d[8]), at: when(d[9]), id: txt(d[10]) };
  }).filter(function (d) { return d.id; });
}
function board(ss, all, s, r, mine) {
  const last = mine.filter(function (p) { return p.pct != null; }).pop();
  if (!last) return null;
  const peers = {};
  tab(ss, 'Students').forEach(function (x) {
    if (x[0] && String(x[8]).toLowerCase() !== 'no' && txt(x[3]) === txt(s[3]) && txt(x[5]) === txt(s[5])) peers[roll(x[0])] = 1;
  });
  const best = {};
  all.forEach(function (p) { if (peers[p.roll] && p.tk === last.tk && p.pct != null) best[p.roll] = p.pct; });
  const list = Object.keys(best).map(function (k) { return { roll: k, pct: best[k], me: k === r }; }).sort(function (a, b) { return b.pct - a.pct; });
  if (list.length < 3) return null;
  list.forEach(function (x, i) { x.pos = (i && list[i - 1].pct === x.pct) ? list[i - 1].pos : i + 1; });
  const top = list.slice(0, 10), me = list.filter(function (x) { return x.me; })[0];
  if (me && top.indexOf(me) < 0) top.push(me);
  return { test: last.test, size: list.length, list: top };
}
function resRows(ss) {
  return tab(ss, 'Resources').map(function (r, i) {
    return { row: i + 2, when: when(r[0]), id: txt(r[1]), title: txt(r[2]), type: txt(r[3]) || 'Link', url: txt(r[4]), note: txt(r[5]), kind: txt(r[6]) || 'All', val: txt(r[7]),
      due: txt(r[8]), dueD: day(r[8]), by: txt(r[9]), on: txt(r[10]) !== 'Removed' };
  }).filter(function (x) { return x.id && x.on && /^https?:\/\//i.test(x.url); });
}
function resDone(ss) {
  const m = {};
  tab(ss, 'ResourceDone').forEach(function (r) { const id = txt(r[1]), k = roll(r[2]); if (id && k) (m[id] = m[id] || {})[k] = when(r[0]); });
  return m;
}
function resFor(x, prog, batch, r) {
  if (x.kind === 'Programme') return x.val === prog;
  if (x.kind === 'Batch') return x.val === prog + ' | ' + batch;
  if (x.kind === 'Students') return x.val.split(',').map(function (k) { return roll(k); }).indexOf(r) >= 0;
  return true;
}
function myResources(ss, s, r) {
  const done = resDone(ss), t = today(), en = day(s[12]);
  return resRows(ss).filter(function (x) { return resFor(x, txt(s[3]), txt(s[5]), r); }).reverse().map(function (x) {
    const d = (done[x.id] || {})[r];
    return { id: x.id, title: x.title, type: x.type, url: x.url, note: x.note, due: x.due, late: !d && !!x.dueD && x.dueD < t && !(en && x.dueD < en), done: !!d, doneAt: d || '' };
  });
}
function standing(rows, cut, margin) {
  const v = rows.filter(function (p) { return p.pct != null; }).slice(-3).map(function (p) { return p.pct; });
  const fr = rows.filter(function (p) { return !p.own && /^(under|on ?track|over)/i.test(p.track || ''); }).pop();
  const forced = fr ? (/^under/i.test(fr.track) ? 'Underperforming' : /^over/i.test(fr.track) ? 'Overperforming' : 'On track') : '';
  const last = rows.filter(function (p) { return !p.own; }).pop(), useForced = forced && last === fr;
  const avg = v.length ? Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length * 10) / 10 : null;
  const auto = avg == null ? 'On track' : avg < cut ? 'Underperforming' : avg >= cut + margin ? 'Overperforming' : 'On track';
  return { cat: useForced ? forced : auto, byMentor: !!useForced, n: v.length, avg: avg, cut: cut, over: cut + margin };
}
function rk(list, val, r) {
  const l = list.map(function (x) { return { roll: x.roll, v: val(x) }; }).filter(function (x) { return x.v != null; }).sort(function (a, b) { return b.v - a.v; });
  l.forEach(function (x, i) { x.pos = (i && l[i - 1].v === x.v) ? l[i - 1].pos : i + 1; });
  const me = l.filter(function (x) { return x.roll === r; })[0];
  return me ? { pos: me.pos, n: l.length, below: l.filter(function (x) { return x.v < me.v; }).length } : null;
}
function cohort(ss, allX, ck) {
  const by = {}, t = today(), D = 86400000;
  allX.forEach(function (p) { (by[p.roll] = by[p.roll] || []).push(p); });
  const mean = function (v) { return v.length ? Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length * 10) / 10 : null; };
  return tab(ss, 'Students').filter(function (x) { return x[0] && String(x[8]).toLowerCase() !== 'no'; }).map(function (x) {
    const k = roll(x[0]), rows = by[k] || [], sec = {};
    ['e', 'q', 'rs', 'ga'].forEach(function (c) { sec[c] = mean(rows.map(function (p) { return p[c]; }).filter(function (v) { return v != null; }).slice(-3)); });
    const set = ckFor(ck, x[2], k);
    let d14 = 0; for (let i = 0; i < 14; i++) if (set[t - i * D]) d14++;
    return { roll: k, name: txt(x[2]), prog: txt(x[3]), batch: txt(x[5]), sec: sec, d14: d14, streak: dayStats(set).streak,
      avg: mean(rows.filter(function (p) { return p.pct != null; }).slice(-3).map(function (p) { return p.pct; })) };
  });
}
function ranksFor(C, s, r) {
  const same = C.filter(function (x) { return x.prog === txt(s[3]); }), bat = same.filter(function (x) { return x.batch === txt(s[5]); });
  const me = same.filter(function (x) { return x.roll === r; })[0]; if (!me) return null;
  const av = function (x) { return x.avg; }, cons = function (x) { return x.d14 * 100 + Math.min(x.streak, 99); }, bs = {};
  same.forEach(function (x) { if (x.avg != null) bs[x.batch] = 1; });
  return { overall: rk(same, av, r), batch: rk(bat, av, r), batches: Object.keys(bs).length,
    sections: [['English', 'e'], ['Quants', 'q'], ['Reasoning', 'rs'], ['General Awareness', 'ga']].map(function (k) {
      const f = function (x) { return x.sec[k[1]]; };
      return me.sec[k[1]] == null ? null : { name: k[0], avg: me.sec[k[1]], batch: rk(bat, f, r), overall: rk(same, f, r) };
    }).filter(Boolean),
    consistency: { days14: me.d14, batch: rk(bat, cons, r), overall: rk(same, cons, r) } };
}
function testHistory(all, C, s, r, mineM) {
  const same = {}, bat = {};
  C.forEach(function (x) { if (x.prog === txt(s[3])) { same[x.roll] = 1; if (x.batch === txt(s[5])) bat[x.roll] = 1; } });
  return mineM.filter(function (p) { return p.pct != null && p.test; }).slice(-8).map(function (m) {
    const rows = all.filter(function (p) { return p.tk === m.tk && p.pct != null && same[p.roll]; }), best = {}, row = {};
    rows.forEach(function (p) { best[p.roll] = p.pct; row[p.roll] = p; });
    const list = Object.keys(best).map(function (k) { return { roll: k, v: best[k] }; }), bl = list.filter(function (x) { return bat[x.roll]; }), f = function (x) { return x.v; };
    const bv = bl.map(f), r1 = function (v) { return Math.round(v * 10) / 10; }, mean = function (v) { return v.length ? r1(v.reduce(function (a, b) { return a + b; }, 0) / v.length) : null; };
    const sorted = bv.slice().sort(function (a, b) { return a - b; }), h = sorted.length >> 1, spread = [0, 0, 0, 0, 0], bk = function (v) { return Math.max(0, Math.min(4, Math.floor(v / 20))); }, sec = {};
    bv.forEach(function (v) { spread[bk(v)]++; });
    ['e', 'q', 'rs', 'ga'].forEach(function (c) { const v = bl.map(function (x) { return row[x.roll][c]; }).filter(function (x) { return x != null; }); if (v.length > 1) sec[c] = { avg: mean(v), top: Math.max.apply(null, v) }; });
    return { test: m.test, date: m.date, me: m.pct, n: bl.length, avg: mean(bv), top: bv.length ? Math.max.apply(null, bv) : null,
      low: bv.length ? sorted[0] : null, med: bv.length ? r1(sorted.length % 2 ? sorted[h] : (sorted[h - 1] + sorted[h]) / 2) : null, spread: spread, bucket: bk(m.pct), sec: sec, all: mean(list.map(f)), allN: list.length,
      batch: rk(bl, f, r), overall: rk(list, f, r) };
  });
}
function myProgress(ss, d) {
  const a = studentAuth(ss, d);
  if (a.err) return { ok: false, err: a.err };
  const s = a.s, r = a.r;
  const all = progressRows(ss);
  const mineM = all.filter(function (p) { return p.roll === r; });
  const mAll = mockAll(ss), own = mAll.filter(function (x) { return x.roll === r; });
  const mine = withMocks(mineM, own);
  const ck = checkinDays(ss), C = cohort(ss, all, ck);
  const rks = ranksFor(C, s, r), hist = testHistory(all, C, s, r, mineM);
  const lb = board(ss, all, s, r, mineM);
  const cut = num(s[9]) || num(settings(ss)['Default cut-off %']) || 40;
  const weeks8 = weekStats(ss, r, s[2], mine, 8), week = weeks8.slice(0, 2);
  const st = standing(mineM, cut, num(settings(ss)['Overperforming margin (points)']) || 15);
  const sections = [['English', 'e'], ['Quants', 'q'], ['Reasoning', 'rs'], ['General Awareness', 'ga']].map(function (k) {
    const v = mine.map(function (p) { return p[k[1]]; }).filter(function (x) { return x != null; });
    const mean = function (x) { return Math.round(x.reduce(function (a, b) { return a + b; }, 0) / x.length * 10) / 10; };
    return v.length ? { name: k[0], avg: mean(v), n: v.length, last: v[v.length - 1], recent: mean(v.slice(-3)), rn: Math.min(3, v.length) } : null;
  }).filter(Boolean);
  const comps = mine.map(function (p) { return p.comp; }).filter(function (x) { return x != null; });
  const clear = mine.filter(function (p) { return p.pct != null; }).slice(-10).map(function (p) { return p.pct >= cut; });
  const ex = day(s[10]);
  const weeks = mine.map(function (p) { ['d', 'i', 'roll', 'rawd', 'comp', 'tk'].forEach(function (k) { delete p[k]; }); return p; });
  const set = ckFor(ck, s[2], r);
  const ym = Utilities.formatDate(new Date(), TZ, 'yyyy-MM');
  const monthCk = {}; Object.keys(set).forEach(function (k) { const m = Utilities.formatDate(new Date(Number(k)), 'UTC', 'yyyy-MM'); monthCk[m] = (monthCk[m] || 0) + 1; });
  const monthDays = monthCk[ym] || 0, t0 = today(), cal = [];
  for (let i = 34; i >= 0; i--) cal.push(set[t0 - i * 86400000] ? 1 : 0);
  const bat = C.filter(function (x) { return x.prog === txt(s[3]) && x.batch === txt(s[5]); }), meC = bat.filter(function (x) { return x.roll === r; })[0];
  const mean1 = function (v) { return v.length ? Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length * 10) / 10 : null; };
  const secBatch = [['English', 'e'], ['Quants', 'q'], ['Reasoning', 'rs'], ['General Awareness', 'ga']].map(function (k) {
    const v = bat.map(function (x) { return x.sec[k[1]]; }).filter(function (x) { return x != null; });
    return (meC && meC.sec[k[1]] != null && v.length > 1) ? { name: k[0], key: k[1], me: meC.sec[k[1]], avg: mean1(v), top: Math.max.apply(null, v), n: v.length } : null;
  }).filter(Boolean);
  const more = { weeks8: weeks8, cal: cal, calEnd: Utilities.formatDate(new Date(t0), 'UTC', 'dd-MM-yyyy'), monthCk: monthCk, secBatch: secBatch, batchSize: bat.length,
    batchD14: mean1(bat.map(function (x) { return x.d14; })), batchAvg: mean1(bat.map(function (x) { return x.avg; }).filter(function (x) { return x != null; })) };
  return { ok: true, name: txt(s[2]), prog: txt(s[3]), mentor: txt(s[4]), batch: txt(s[5]), exam: txt(s[6]),
    cutoff: cut, standing: st, ranks: rks, tests: hist, more: more, monthDays: monthDays, resources: myResources(ss, s, r), weeks: weeks, days: dayStats(set), week: week, sections: sections,
    completion: comps.length ? comps[comps.length - 1] : null, clear: clear,
    examDays: ex && ex >= today() ? Math.round((ex - today()) / 86400000) : null, mains: txt(s[11]), board: lb,
    mocks: own.slice(-30).map(function (m) { return { row: m.row, date: m.date, source: m.source, name: m.name, score: m.score, max: m.max, pct: m.pct }; }),
    fbDone: fbRows(ss).some(function (x) { return x.roll === r && x.month === Utilities.formatDate(new Date(), TZ, 'yyyy-MM'); }),
    refs: myRefs(ss, r),
    doubts: doubtRows(ss).filter(function (x) { return x.roll === r; }).reverse().slice(0, 20).map(function (x) { return { when: x.when, subject: x.subject, text: x.text, photo: x.photo, status: x.status, answer: x.answer, by: x.by }; }) };
}
function weekStats(ss, r, name, mine, nW) {
  nW = nW || 2;
  const t = today(), D = 86400000, n = String(name).trim().toLowerCase();
  const mk = function () { return { days: {}, classes: 0, quizzes: 0, hours: 0, tests: 0, sum: 0 }; };
  const w = []; for (let i = 0; i < nW; i++) w.push(mk());
  const uniq = tab(ss, 'Students').filter(function (s) { return s[0] && String(s[8]).toLowerCase() !== 'no' && String(s[2] || '').trim().toLowerCase() === n; }).length === 1;
  const slot = function (d) { const k = Math.floor((t - d) / (7 * D)); return (d <= t && k >= 0 && k < nW) ? w[k] : null; };
  tab(ss, 'Checkins').forEach(function (c) {
    const d = day(c[0]); if (!d) return;
    if (!(roll(c[8]) === r || (!roll(c[8]) && uniq && String(c[1] || '').trim().toLowerCase() === n))) return;
    const x = slot(d); if (!x) return;
    x.days[d] = { cls: /^y/i.test(c[3]) || !!(x.days[d] && x.days[d].cls), quiz: /^y/i.test(c[4]) || !!(x.days[d] && x.days[d].quiz), hours: Math.max(num(c[6]) || 0, (x.days[d] && x.days[d].hours) || 0) };
  });
  w.forEach(function (x) { Object.keys(x.days).forEach(function (k) { const o = x.days[k]; if (o.cls) x.classes++; if (o.quiz) x.quizzes++; x.hours += o.hours; }); });
  mine.forEach(function (p) { if (!p.rawd || p.pct == null) return; const x = slot(p.rawd); if (x) { x.tests++; x.sum += p.pct; } });
  return w.map(function (x, i) {
    return { from: Utilities.formatDate(new Date(t - (i * 7 + 6) * D), 'UTC', 'dd-MM'), to: Utilities.formatDate(new Date(t - i * 7 * D), 'UTC', 'dd-MM'), days: Object.keys(x.days).length, classes: x.classes, quizzes: x.quizzes, hours: Math.round(x.hours * 10) / 10,
      tests: x.tests, acc: x.tests ? Math.round(x.sum / x.tests * 10) / 10 : null };
  });
}

function summary(ss, call) {
  const now = new Date().getTime(), D7 = 7 * 86400000;
  const ms = function (v) { return v instanceof Date ? v.getTime() : 0; };
  const win = function (t) { return t > now - D7 ? 0 : (t > now - 2 * D7 ? 1 : -1); };
  const blank = function () { return { enq: 0, wait: 0, test: 0, paySent: 0, payOk: 0, enrol: 0, checkins: 0, doubts: 0, answered: 0, calls: 0, fbN: 0, fbSum: 0 }; };
  const w = [blank(), blank()], byMentor = {};
  const add = function (name, col, key, ok) { tab(ss, name).forEach(function (r) { const i = win(ms(r[col])); if (i >= 0 && (!ok || ok(r))) w[i][key]++; }); };
  add('Enquiries', 0, 'enq', function (r) { return r[1] || r[2]; });
  add('Waitlist', 0, 'wait', function (r) { return r[2]; });
  add('Diagnostic', 0, 'test', function (r) { return r[2]; });
  add('Payments', 0, 'paySent', function (r) { return r[5]; });
  add('Payments', 0, 'payOk', function (r) { return r[5] && txt(r[8]) === 'Verified'; });
  add('Students', 12, 'enrol', function (r) { return r[0]; });
  add('Checkins', 0, 'checkins', function (r) { return r[1]; });
  add('Doubts', 0, 'doubts', function (r) { return r[1]; });
  tab(ss, 'Doubts').forEach(function (r) { if (txt(r[6]) === 'Answered') { const i = win(ms(r[9])); if (i >= 0) w[i].answered++; } });
  tab(ss, 'CallLog').forEach(function (r) { const i = win(ms(r[0])); if (i >= 0) { w[i].calls++; if (i === 0) { const k = txt(r[1]) || 'Unknown'; byMentor[k] = (byMentor[k] || 0) + 1; } } });
  tab(ss, 'Feedback').forEach(function (r) { const i = win(ms(r[0])), n = num(r[4]); if (i >= 0 && n) { w[i].fbN++; w[i].fbSum += n; } });
  w.forEach(function (x) { x.rating = x.fbN ? Math.round(x.fbSum / x.fbN * 10) / 10 : null; delete x.fbSum; });
  const silent = call.filter(function (s) { return s.lastDays == null || s.lastDays >= 7; });
  return { now: w[0], prev: w[1], students: call.length,
    calls: Object.keys(byMentor).map(function (k) { return { mentor: k, n: byMentor[k] }; }).sort(function (a, b) { return b.n - a.n; }),
    silent: { n: silent.length, list: silent.slice(0, 15).map(function (s) { return { roll: s.roll, name: s.name, days: s.lastDays }; }) },
    newLeads: { enq: tab(ss, 'Enquiries').filter(function (r) { return (r[1] || r[2]) && (txt(r[7]) || 'New') === 'New'; }).length,
      pay: payRows(ss).filter(function (x) { return x.status === 'New'; }).length } };
}
/* Batch scorecard figures for the mentor desk: one entry per programme and batch, and one per programme with batch '*'. */
function batchCards(rows, C, cut) {
  const r1 = function (v) { return Math.round(v * 10) / 10; }, mean = function (v) { return v.length ? r1(v.reduce(function (a, b) { return a + b; }, 0) / v.length) : null; };
  const med = function (v) { if (!v.length) return null; const s = v.slice().sort(function (a, b) { return a - b; }), h = s.length >> 1; return r1(s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2); };
  const groups = {};
  C.forEach(function (x) { [x.batch, '*'].forEach(function (b) { const k = x.prog + '\u0001' + b; (groups[k] = groups[k] || { prog: x.prog, batch: b, m: [] }).m.push(x); }); });
  return Object.keys(groups).map(function (k) {
    const g = groups[k], inG = {}, tests = {}, order = [];
    g.m.forEach(function (x) { inG[x.roll] = 1; });
    rows.forEach(function (p) { if (!inG[p.roll] || p.pct == null || !p.test) return; if (!tests[p.tk]) { tests[p.tk] = { test: p.test, date: p.date, d: p.d, by: {} }; order.push(p.tk); } const t = tests[p.tk]; t.by[p.roll] = p.pct; if (p.d >= t.d) { t.d = p.d; t.date = p.date; } });
    const TT = order.map(function (n) { return tests[n]; }).sort(function (a, b) { return a.d - b.d; }).slice(-8), grid = {};
    g.m.forEach(function (x) { grid[x.roll] = TT.map(function (t) { return t.by[x.roll] == null ? null : t.by[x.roll]; }); });
    const T = TT.map(function (t) {
      const v = Object.keys(t.by).map(function (q) { return t.by[q]; }), sp = [0, 0, 0, 0, 0];
      v.forEach(function (x) { sp[Math.max(0, Math.min(4, Math.floor(x / 20)))]++; });
      return { test: t.test, date: t.date, n: v.length, avg: mean(v), med: med(v), top: Math.max.apply(null, v), low: Math.min.apply(null, v), clr: v.filter(function (x) { return x >= cut; }).length, spread: sp };
    });
    const sec = [['English', 'e'], ['Quants', 'q'], ['Reasoning', 'rs'], ['General Awareness', 'ga']].map(function (s) {
      const v = g.m.map(function (x) { return x.sec[s[1]]; }).filter(function (x) { return x != null; });
      return v.length ? { name: s[0], key: s[1], n: v.length, avg: mean(v), top: Math.max.apply(null, v), low: Math.min.apply(null, v), below: v.filter(function (x) { return x < cut; }).length } : null;
    }).filter(Boolean);
    return { prog: g.prog, batch: g.batch, tests: T, sec: sec, grid: grid };
  });
}
function mentorView(ss) {
  const st = settings(ss);
  const cutDef = num(st['Default cut-off %']) || 40, silent = num(st['Silent after (days)']) || 2,
    drop = num(st['Score drop flag (points)']) || 10, lowAtt = num(st['Low attendance %']) || 70, margin = num(st['Overperforming margin (points)']) || 15;
  const baseRows = progressRows(ss), prog = withMocks(baseRows, mockAll(ss)), ck = checkinDays(ss);
  const students = tab(ss, 'Students').filter(function (s) { return s[0] && String(s[8]).toLowerCase() !== 'no'; });
  const RES = resRows(ss), RDONE = resDone(ss), tdy = today(), COH = cohort(ss, baseRows, ck);
  const call = students.map(function (s) {
    const r = roll(s[0]);
    const mine = prog.filter(function (p) { return p.roll === r && p.pct != null; });
    const last = mine[mine.length - 1], prev = mine[mine.length - 2];
    const set = ckFor(ck, s[2], r);
    const ds = dayStats(set), cut = num(s[9]) || cutDef, why = [];
    let u = 0;
    if (ds.lastDays == null) { why.push('Never checked in'); u += 5; }
    else if (ds.lastDays >= silent) { why.push('Silent for ' + ds.lastDays + ' days'); u += Math.min(ds.lastDays, 10) * 2; }
    if (ds.streak === 0 && ds.lastRun >= 3 && ds.lastDays != null && ds.lastDays >= 2) { why.unshift('Broke a ' + ds.lastRun + '-day streak'); u += 6 + Math.min(ds.lastRun, 10); }
    if (last && last.pct < cut) { why.push('Below cut-off: ' + last.pct + '% (cut-off ' + cut + '%)'); u += 4; }
    if (last && prev && prev.pct - last.pct >= drop) { why.push('Score fell ' + Math.round((prev.pct - last.pct) * 10) / 10 + ' points'); u += 3; }
    const myRes = RES.filter(function (x) { return resFor(x, txt(s[3]), txt(s[5]), r) && !(RDONE[x.id] || {})[r]; }), lateRes = myRes.filter(function (x) { const en = day(s[12]); return x.dueD && x.dueD < tdy && !(en && x.dueD < en); }).length;
    if (lateRes) { why.push('Overdue resources: ' + lateRes); u += 3; }
    if (myRes.length - lateRes) { why.push('Resources pending: ' + (myRes.length - lateRes)); u += 1; }
    const attRow = mine.filter(function (p) { return p.att != null; }).pop(), att = attRow ? attRow.att : null;
    if (att != null && att < lowAtt) { why.push('Attendance ' + att + '%'); u += 2; }
    return { roll: r, name: txt(s[2]), prog: txt(s[3]), mentor: txt(s[4]), batch: txt(s[5]), phone: txt(s[7]),
      pct: last ? last.pct : null, test: last ? last.test : '', cat: standing(mine.filter(function (p) { return !p.own; }), cut, margin).cat, avg: (function () { const c = COH.filter(function (x) { return x.roll === r; })[0]; return c ? c.avg : null; })(),
      rb: rk(COH.filter(function (x) { return x.prog === txt(s[3]) && x.batch === txt(s[5]); }), function (x) { return x.avg; }, r), ro: rk(COH.filter(function (x) { return x.prog === txt(s[3]); }), function (x) { return x.avg; }, r),
      d14: (function () { const c = COH.filter(function (x) { return x.roll === r; })[0]; return c ? c.d14 : 0; })(), resPending: myRes.length,
      sec: (function () { const c = COH.filter(function (x) { return x.roll === r; })[0]; return c ? c.sec : {}; })(), t5: baseRows.filter(function (p) { return p.roll === r && p.pct != null; }).slice(-5).map(function (p) { return p.pct; }), cut: cut, streak: ds.streak, lastDays: ds.lastDays, why: why, u: u };
  }).sort(function (a, b) { return b.u - a.u; });
  const enq = tab(ss, 'Enquiries').map(function (r, i) {
    return { row: i + 2, when: when(r[0]), name: txt(r[1]), phone: txt(r[2]), prog: txt(r[3]), kind: txt(r[4]), exam: txt(r[5]), msg: txt(r[6]), status: txt(r[7]) || 'New', notes: txt(r[9]), by: refc(r[10]) };
  }).filter(function (e) { return e.name || e.phone; }).reverse().slice(0, 300);
  const wait = tab(ss, 'Waitlist').map(function (r, i) {
    return { row: i + 2, when: when(r[0]), name: txt(r[1]), phone: txt(r[2]), prog: txt(r[3]), exam: txt(r[4]), status: txt(r[5]) || 'Waiting', by: refc(r[6]) };
  }).filter(function (e) { return e.phone; }).reverse();
  const diag = tab(ss, 'Diagnostic').map(function (r, i) {
    return { row: i + 2, when: when(r[0]), name: txt(r[1]), phone: txt(r[2]), exam: txt(r[3]), stage: txt(r[4]), e: txt(r[5]), q: txt(r[6]), rs: txt(r[7]), total: txt(r[8]), weak: txt(r[9]), rec: txt(r[10]), status: txt(r[11]) || 'New', max: Number(r[13]) || 15 };
  }).filter(function (e) { return e.phone; }).reverse().slice(0, 300);
  const calls = tab(ss, 'CallLog').map(function (r) {
    return { when: when(r[0]), mentor: txt(r[1]), who: txt(r[2]), name: txt(r[3]), outcome: txt(r[4]), note: txt(r[5]) };
  }).reverse().slice(0, 60);
  const dbt = doubtRows(ss).reverse();
  const doubts = dbt.filter(function (x) { return x.status !== 'Answered'; }).concat(dbt.filter(function (x) { return x.status === 'Answered'; }).slice(0, 40));
  const fb = fbRows(ss), byP = {};
  fb.forEach(function (x) { const k = x.prog || 'Other', o = byP[k] = byP[k] || { prog: k, n: 0, sum: 0, doubts: 0, hw: 0 }; o.n++; o.sum += x.rating || 0; if (x.doubts) o.doubts++; if (x.hw) o.hw++; });
  const feedback = { groups: Object.keys(byP).map(function (k) { const o = byP[k]; return { prog: o.prog, n: o.n, avg: Math.round(o.sum / o.n * 10) / 10, doubts: Math.round(o.doubts / o.n * 100), hw: Math.round(o.hw / o.n * 100) }; }),
    comments: fb.filter(function (x) { return x.comment; }).reverse().slice(0, 30).map(function (x) { return { when: x.when, roll: x.roll, prog: x.prog, rating: x.rating, comment: x.comment }; }) };
  const pr = payRows(ss).reverse();
  const pay = pr.filter(function (x) { return x.status === 'New'; }).concat(pr.filter(function (x) { return x.status !== 'New'; }).slice(0, 200));
  const inactive = tab(ss, 'Students').filter(function (s) { return s[0] && String(s[8]).toLowerCase() === 'no'; }).map(function (s) { return { roll: roll(s[0]), name: txt(s[2]), prog: txt(s[3]) }; });
  const resources = RES.slice().reverse().slice(0, 100).map(function (x) {
    const who = students.filter(function (s) { return resFor(x, txt(s[3]), txt(s[5]), roll(s[0])); }), dn = RDONE[x.id] || {};
    const pending = who.filter(function (s) { return !dn[roll(s[0])]; });
    return { id: x.id, when: x.when, title: x.title, type: x.type, url: x.url, note: x.note, due: x.due, by: x.by,
      who: x.kind === 'All' ? 'Everyone' : x.kind === 'Students' ? 'Selected students' : x.val, total: who.length, done: who.length - pending.length,
      pending: pending.slice(0, 120).map(function (s) { return { roll: roll(s[0]), name: txt(s[2]) }; }) };
  });
  return { ok: true, cutDef: cutDef, bsc: batchCards(baseRows, COH, cutDef), resources: resources, call: call, enq: enq, wait: wait, diag: diag, calls: calls, doubts: doubts, feedback: feedback, pay: pay, refs: refStats(ss), inactive: inactive, week: summary(ss, call), counts: { students: students.length } };
}

/* ---------- scorecard analysis: level and rank ---------- */
const SCORE_HEAD = ['Time', 'Name', 'Phone', 'Exam', 'Year', 'State', 'Category', 'Result', 'Mains before 2026', 'Level', 'Total', 'Max', 'Percent', 'Cut-off', 'Gap', 'Attempts', 'Accuracy %', 'Marks lost', 'Weak area', 'Suggested', 'Section detail', 'Status', 'Ref', 'Entry'];
/* Levels by Mains written before 2026: 0 to 2, 3 to 7, above 7. */
function scoreLevel(n) { return n <= 2 ? 'Fresher' : (n <= 7 ? 'Experienced' : 'Senior'); }
function scoreSheet(ss) {
  let sh = ss.getSheetByName('Scorecards');
  if (!sh) { sh = ss.insertSheet('Scorecards'); sh.appendRow(SCORE_HEAD); sh.setFrozenRows(1); }
  return sh;
}
function scoreSecSheet(ss) {
  let sh = ss.getSheetByName('Scorecard marks');
  if (!sh) { sh = ss.insertSheet('Scorecard marks'); sh.appendRow(['Time', 'Name', 'Phone', 'Exam', 'Stage', 'Result', 'Section', 'Marks', 'Out of', 'Attempts', 'Questions', 'Section cut-off', 'Overall cut-off']); sh.setFrozenRows(1); }
  return sh;
}
const SCORE_STATUS = ['Cleared', 'Did not clear', 'Marks not released', 'Yet to write'];
/* Where one student stands in one exam, among everyone who entered that exam and year. One entry a phone number: the latest row counts.
   marks: rank by percentage, only when marks are in. att: standing by total attempts, for students whose marks are awaited. */
function scoreRank(all, exam, year, phone, mains) {
  const me = String(phone).replace(/\D/g, '').slice(-10), last = {}, key = function (v) { return txt(v).toLowerCase().replace(/\s+/g, ' '); }, want = key(exam);
  all.forEach(function (r) {
    if (key(r[3]) !== want || txt(r[4]) !== String(year)) return;
    const k = String(r[2]).replace(/\D/g, '').slice(-10);
    if (k.length === 10) last[k] = { pct: r[12] === '' ? null : Number(r[12]), att: r[15] === '' ? null : Number(r[15]), lvl: txt(r[9]) };
  });
  const mine = last[me], res = { exam: exam, level: scoreLevel(mains), marks: null, att: null };
  if (!mine) return res;
  const rows = Object.keys(last).map(function (k) { return last[k]; });
  const pack = function (key, sameLevel) {
    const list = rows.filter(function (x) { return x[key] != null && !isNaN(x[key]) && (!sameLevel || x.lvl === mine.lvl); }).map(function (x) { return x[key]; });
    const sum = list.reduce(function (a, b) { return a + b; }, 0);
    return { pos: 1 + list.filter(function (p) { return p > mine[key]; }).length, n: list.length, top: Math.max.apply(null, list), avg: Math.round(sum / list.length * 100) / 100 };
  };
  if (mine.pct != null) res.marks = { lvl: pack('pct', true), all: pack('pct', false) };
  else if (mine.att != null) res.att = { lvl: pack('att', true), all: pack('att', false) };
  return res;
}

/* Results are published for everyone together. Until the Settings row "Scorecard results" says Open, entries are only saved. */
function scoreOpen(ss) { return /^open$/i.test(settings(ss)['Scorecard results'] || ''); }
/* On results day a student opens the result with the phone number used to enter. Returns that student's latest entry for each exam, with ranks. */
function scoreResult(ss, d) {
  const me = String(d.phone || '').replace(/\D/g, '').slice(-10), year = clean(d.year, 6);
  if (me.length !== 10) return { ok: false, err: 'missing' };
  if (!scoreOpen(ss)) return { ok: true, open: false };
  const all = body(scoreSheet(ss)), last = {};
  let who = null;
  all.forEach(function (r) {
    if (txt(r[4]) !== String(year) || String(r[2]).replace(/\D/g, '').slice(-10) !== me) return;
    last[txt(r[3]).toLowerCase().replace(/\s+/g, ' ')] = r; who = r;
  });
  if (!who) return { ok: true, open: true, found: false };
  const entries = [], ranks = [];
  Object.keys(last).forEach(function (k) {
    const r = last[k];
    let e = null;
    try { e = JSON.parse(String(r[23] || '')); } catch (x) {}
    if (!e || typeof e !== 'object') return;
    e.exam = txt(r[3]); e.status = txt(r[7]);
    entries.push(e); ranks.push(scoreRank(all, txt(r[3]), year, me, Number(who[8])));
  });
  return { ok: true, open: true, found: true, name: txt(who[1]), state: txt(who[5]), cat: txt(who[6]), mains: Number(who[8]), entries: entries, ranks: ranks };
}

/* ---------- rank predictor (rank.html) ----------
   Each entry is one row in the Predictor tab. The page gets only numbers: no name and no phone number ever leaves the sheet through predLive. */
const PRED = {
  ibpsckm: ["IBPS Clerk Mains", [[40, 50], [40, 40], [40, 60], [40, 50]], 0, 0.25, 1, 2026],
  rrbpom: ["IBPS RRB PO Mains", [[40, 50], [40, 20], [40, 40], [40, 40], [40, 50]], 0, 0.25, 1, 2026],
  sbickm: ["SBI Clerk Mains", [[50, 50], [40, 40], [50, 50], [50, 60]], 0, 0.25, 1, 2026],
  rrbckm: ["IBPS RRB Clerk Mains", [[40, 50], [40, 20], [40, 40], [40, 40], [40, 50]], 0, 0.25, 1, 2026],
  sbipom: ["SBI PO Mains", [[40, 60], [60, 60], [40, 20], [30, 60]], 30, 0.25, 0, 2026],
  ibpspom: ["IBPS PO Mains", [[40, 60], [50, 60], [40, 20], [40, 60]], 25, 0.25, 0, 2026],
  ibpsckp: ["IBPS Clerk Prelims", [[30, 30], [35, 35], [35, 35]], 0, 0.25, 1, 2026],
  rrbpop: ["IBPS RRB PO Prelims", [[40, 40], [40, 40]], 0, 0.25, 1, 2026],
  rrbckp: ["IBPS RRB Clerk Prelims", [[40, 40], [40, 40]], 0, 0.25, 1, 2026],
  sbickp: ["SBI Clerk Prelims", [[30, 30], [35, 35], [35, 35]], 0, 0.25, 1, 2026],
  ibpspop: ["IBPS PO Prelims", [[30, 30], [35, 30], [35, 40]], 0, 0.25, 0, 2026],
  sbipop: ["SBI PO Prelims", [[40, 40], [30, 30], [30, 30]], 0, 0.25, 0, 2026],
  ioblbo: ["IOB LBO", [[40, 40], [30, 60], [40, 40], [30, 60]], 0, 0.25, 1, 2026],
  niclam: ["NICL Assistant Mains", [[40, 40], [40, 40], [40, 40], [40, 40], [40, 40]], 0, 0.25, 1, 2026],
  niclap: ["NICL Assistant Prelims", [[30, 30], [35, 35], [35, 35]], 0, 0.25, 1, 2026],
  niclaop: ["NICL AO Prelims", [[30, 30], [35, 35], [35, 35]], 0, 0.25, 0, 2026],
  sscchsl: ["SSC CHSL Tier 1", [[25, 50], [25, 50], [25, 50], [25, 50]], 0, 0.25, 0, 2026],
  ssccgl: ["SSC CGL Tier 1", [[25, 50], [25, 50], [25, 50], [25, 50]], 0, 0.25, 0, 2026],
  tnpscg4: ["TNPSC Group 4", [[100, 150], [75, 112.5], [25, 37.5]], 0, 0, 0, 2027]
};
const PRED_CATS = ['General', 'OBC', 'EWS', 'SC', 'ST', 'BC', 'BC Muslim', 'MBC', 'SC Arunthathiyar'];
function predSheet(ss) {
  let sh = ss.getSheetByName('Predictor');
  if (!sh) { sh = ss.insertSheet('Predictor'); sh.appendRow(['Time', 'Name', 'Phone', 'Exam', 'State', 'Category', 'Shift', 'Entered', 'Attempts', 'Wrong (guess)', 'Expected score', 'Actual marks', 'Out of', 'Sections', 'Exam id', 'Status', 'Ref']); sh.setFrozenRows(1); }
  return sh;
}
/* When a bank releases a cut-off, one row here updates the page. "We said" holds the range we had shown before the release. */
function predCutSheet(ss) {
  let sh = ss.getSheetByName('Predictor cut-offs');
  if (!sh) { sh = ss.insertSheet('Predictor cut-offs'); sh.appendRow(['Exam id', 'Exam', 'Year'].concat(PRED_CATS).concat(['We said, OBC low', 'We said, OBC high'])); sh.setFrozenRows(1); }
  return sh;
}
function predKind(n) {
  n = String(n).toLowerCase();
  if (/computer/.test(n) && !/reason/.test(n)) return 'c';
  if (/reason/.test(n)) return 'r';
  if (/quan|numer|data|math|aptitude/.test(n)) return 'q';
  if (/english|hindi|language|tamil/.test(n)) return 'e';
  if (/aware|knowledge|affairs|studies|^g\.?[ak]\.?$|^ca$/.test(n)) return 'g';
  return '';
}
const PRED_ORDER = {"ibpsckm": "gerq", "rrbpom": "rcgeq", "sbickm": "geqr", "rrbckm": "rcgeq", "sbipom": "rgeq", "ibpspom": "rgeq", "ibpsckp": "eqr", "rrbpop": "rq", "rrbckp": "rq", "sbickp": "eqr", "ibpspop": "eqr", "sbipop": "eqr", "ioblbo": "ergq", "niclam": "reqgc", "niclap": "erq", "niclaop": "erq", "sscchsl": "rgqe", "ssccgl": "rgqe", "tnpscg4": "egq"};
function predBuild(ss) {
  const p10 = function (v) { return String(v).replace(/\D/g, '').slice(-10); }, byName = {}, P = {}, key = function (v) { return txt(v).toLowerCase().replace(/\s+/g, ' '); };
  Object.keys(PRED).forEach(function (id) { byName[key(PRED[id][0])] = id; P[id] = {}; });
  const nn = function (v) { if (v === '' || v == null) return null; const x = Number(v); return isNaN(x) ? null : x; };
  const cols = function (name, n) { const sh = ss.getSheetByName(name); return sh && sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, n).getValues() : []; };
  const sizes = function (id) { const s = PRED[id][1]; return { q: s.reduce(function (a, x) { return a + x[0]; }, 0), m: s.reduce(function (a, x) { return a + x[1]; }, 0) + PRED[id][2] }; };
  const local = function (id, st) { return !PRED[id][4] || !st || st === 'Tamil Nadu' || st === 'Puducherry'; };
  cols('Scorecards', 16).forEach(function (r) {
    const id = byName[key(r[3])], k = p10(r[2]), st = txt(r[7]);
    if (!id || k.length !== 10 || txt(r[4]) !== '2026') return;
    if (st === 'Yet to write' || !local(id, txt(r[5]))) { delete P[id][k]; return; }
    const z = sizes(id), o = { c: PRED_CATS.indexOf(txt(r[6])), sh: '', sm: [], sa: [] }, a = nn(r[15]), t = nn(r[10]);
    if (a != null && a >= 0.25 * z.q && a <= z.q) o.att = Math.round(a);
    if (t != null && t > 0 && t <= z.m && nn(r[11]) === z.m && (st === 'Cleared' || st === 'Did not clear')) { o.m = t; o.cl = st === 'Cleared' ? 1 : 0; }
    P[id][k] = o;
  });
  cols('Scorecard marks', 11).forEach(function (r) {
    const id = byName[key(r[3])], o = id && P[id][p10(r[2])], i = id ? PRED_ORDER[id].indexOf(predKind(r[6])) : -1;
    if (!o || i < 0) return;
    const s = PRED[id][1][i], m = nn(r[7]), a = nn(r[9]);
    o.sm[i] = m != null && nn(r[8]) === s[1] && m > -s[1] && m <= s[1] ? m : undefined;
    o.sa[i] = a != null && a >= 0 && a <= s[0] ? Math.round(a) : undefined;
  });
  cols('Predictor', 16).forEach(function (r) {
    const id = txt(r[14]), k = p10(r[2]);
    if (!PRED[id] || k.length !== 10 || /^(remove|test)/i.test(txt(r[15])) || !local(id, txt(r[4]))) return;
    const o = P[id][k] = P[id][k] || { sm: [], sa: [] };
    let s = []; try { s = JSON.parse(String(r[13]) || '[]'); } catch (x) {}
    o.c = PRED_CATS.indexOf(txt(r[5])); if (txt(r[6])) o.sh = txt(r[6]);
    if (txt(r[7]) === 'Marks') { o.m = nn(r[11]); o.cl = o.cl || 0; o.sm = s.map(function (x) { return x == null ? undefined : x; }); }
    else { o.att = nn(r[8]); o.est = nn(r[10]); o.sa = s.map(function (x) { return x[0]; }); }
  });
  const res = { t: Date.now(), cats: PRED_CATS, e: {}, cut: [] }, up = function (a, b) { return a - b; };
  Object.keys(P).forEach(function (id) {
    const shl = [], e = { m: [], a: [], sm: [], sa: [], shl: shl }, si = function (v) { if (!v) return -1; let i = shl.indexOf(v); if (i < 0) { shl.push(v); i = shl.length - 1; } return i; };
    PRED[id][1].forEach(function () { e.sm.push([]); e.sa.push([]); });
    Object.keys(P[id]).forEach(function (k) {
      const o = P[id][k], s = si(o.sh);
      if (o.m != null) e.m.push([o.m, o.c, o.cl, s]);
      if (o.att != null) e.a.push([o.att, o.c, s, o.est == null ? null : o.est]);
      PRED[id][1].forEach(function (x, i) { if (o.sm[i] != null) e.sm[i].push(o.sm[i]); if (o.sa[i] != null) e.sa[i].push(o.sa[i]); });
    });
    e.m.sort(function (a, b) { return a[0] - b[0]; }); e.a.sort(function (a, b) { return a[0] - b[0]; });
    e.sm.forEach(function (x) { x.sort(up); }); e.sa.forEach(function (x) { x.sort(up); });
    if (e.m.length || e.a.length) res.e[id] = e;
  });
  cols('Predictor cut-offs', 5 + PRED_CATS.length).forEach(function (r) {
    if (!PRED[txt(r[0])] || !nn(r[2])) return;
    const c = {}; PRED_CATS.forEach(function (n, i) { const v = nn(r[3 + i]); if (v != null) c[n] = v; });
    const lo = nn(r[3 + PRED_CATS.length]), hi = nn(r[4 + PRED_CATS.length]);
    res.cut.push({ id: txt(r[0]), y: nn(r[2]), c: c, said: lo != null && hi != null ? [lo, hi] : null });
  });
  return JSON.stringify(res);
}
/* The anonymous numbers are worked out at most once in ten minutes and kept in the cache in pieces. */
function predLive(ss, fresh) {
  const c = CacheService.getScriptCache(), n = fresh ? null : c.get('pred_n');
  if (n) { const ks = []; for (let i = 0; i < Number(n); i++) ks.push('pred_' + i); const g = c.getAll(ks), parts = ks.map(function (k) { return g[k]; }); if (parts.every(Boolean)) return parts.join(''); }
  const s = predBuild(ss), put = {}; let k = 0;
  for (let i = 0; i < s.length; i += 90000) put['pred_' + (k++)] = s.slice(i, i + 90000);
  try { c.putAll(put, 700); c.put('pred_n', String(k), 600); } catch (x) {}
  return s;
}
function predSave(ss, d, t) {
  const P = PRED[d.exam], name = String(d.name || '').trim(), phone = String(d.phone || '').replace(/\D/g, '').slice(-10), int = function (v) { return typeof v === 'number' && v >= 0 && v === Math.floor(v); }, r2 = function (x) { return Math.round(x * 100) / 100; };
  if (!P || !name || !/^[6-9]\d{9}$/.test(phone) || /^(\d)\1{9}$/.test(phone) || PRED_CATS.indexOf(d.cat) < 0 || !Array.isArray(d.secs) || d.secs.length !== P[1].length) return { ok: false, err: 'missing' };
  const ex = typeof d.extra === 'number' && d.extra >= 0 && d.extra <= P[2] ? d.extra : 0, max = P[1].reduce(function (a, x) { return a + x[1]; }, 0) + P[2];
  let att = '', wr = '', est = '', mk = '';
  if (d.mode === 'm') {
    mk = d.total;
    if (typeof mk !== 'number' || !(mk >= -max / 4 && mk <= max)) return { ok: false, err: 'marks' };
    if (d.secs.some(function (x, i) { return x != null && (typeof x !== 'number' || x > P[1][i][1] || x < -P[1][i][1] / 4); })) return { ok: false, err: 'marks' };
    mk = r2(mk);
  } else {
    att = 0; wr = 0; est = ex;
    for (let i = 0; i < P[1].length; i++) {
      const x = d.secs[i], q = P[1][i][0], u = P[1][i][1] / q;
      if (!Array.isArray(x) || !int(x[0]) || !int(x[1]) || x[0] > q || x[1] > x[0]) return { ok: false, err: 'attempts' };
      att += x[0]; wr += x[1]; est += (x[0] - x[1]) * u - x[1] * u * P[3];
    }
    if (!att) return { ok: false, err: 'attempts' };
    est = r2(est);
  }
  const ck = 'predp_' + phone, c = CacheService.getScriptCache(), used = Number(c.get(ck) || 0);
  if (used >= 15) return { ok: false, err: 'limit' };
  c.put(ck, String(used + 1), 21600);
  const sh = predSheet(ss);
  let before = null;
  if (d.mode === 'm') body(sh).forEach(function (r) { if (txt(r[14]) === d.exam && String(r[2]).replace(/\D/g, '').slice(-10) === phone && r[10] !== '') before = Number(r[10]); });
  sh.appendRow([t, clean(name, 100), phone, P[0], d.state === 'Other state' ? 'Other state' : 'Tamil Nadu', d.cat, clean(d.shift, 30), d.mode === 'm' ? 'Marks' : 'Attempts', att, wr, est, mk, max, JSON.stringify(d.secs), d.exam, 'New', refc(d.ref)]);
  return { ok: true, before: before };
}

/* ---------- write ---------- */
const LEAD = { Enquiries: { status: 8, time: 9, notes: 10 }, Diagnostic: { status: 12 }, Waitlist: { status: 6 }, Payments: { status: 9, by: 10, time: 11, notes: 12 } };
const OK_STATUS = ['New', 'Called', 'Interested', 'Joined', 'Not interested', 'Waiting', 'Informed', 'Verified', 'Not found'];

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out({ ok: false, err: 'bad json' }); }
  const ss = book(), t = new Date();
  const lock = LockService.getScriptLock();
  MEMO = (d.type === 'progress' || d.type === 'scoreresult' || d.type === 'mentor') ? {} : null;
  try {
    if (d.type === 'progress') return out(myProgress(ss, d));
    if (d.type === 'scoreresult') return out(scoreResult(ss, d));
    if (d.type === 'predict') { lock.waitLock(20000); return out(predSave(ss, d, t)); }
    if (d.type === 'doubt') {
      const a = studentAuth(ss, d);
      if (a.err) return out({ ok: false, err: a.err });
      const text = String(d.text || '').trim(), photo = String(d.photo || '');
      if (!text && !photo) return out({ ok: false, err: 'empty' });
      if (photo && (photo.indexOf('data:image/jpeg;base64,') !== 0 || photo.length > 140000)) return out({ ok: false, err: 'photo' });
      lock.waitLock(10000);
      if (doubtRows(ss).filter(function (x) { return x.roll === a.r && x.status !== 'Answered'; }).length >= 5) return out({ ok: false, err: 'limit' });
      const id = Utilities.getUuid().slice(0, 8);
      ss.getSheetByName('Doubts').appendRow([t, a.r, clean(a.s[2], 100), clean(d.subject, 40), clean(text, 1500), photo ? 'Yes' : 'No', 'Open', '', '', '', id]);
      if (photo) {
        const b = photo.slice(23), parts = [id];
        for (let i = 0; i < b.length; i += 45000) parts.push('b:' + b.slice(i, i + 45000));
        ss.getSheetByName('DoubtPhotos').appendRow(parts);
      }
      return out({ ok: true });
    }
    if (d.type === 'resdone') {
      const a = studentAuth(ss, d);
      if (a.err) return out({ ok: false, err: a.err });
      const x = resRows(ss).filter(function (q) { return q.id === String(d.id) && resFor(q, txt(a.s[3]), txt(a.s[5]), a.r); })[0];
      if (!x) return out({ ok: false, err: 'none' });
      lock.waitLock(10000);
      if (!(resDone(ss)[x.id] || {})[a.r]) ss.getSheetByName('ResourceDone').appendRow([t, x.id, a.r, clean(a.s[2], 100), clean(x.title, 120)]);
      return out({ ok: true });
    }
    if (d.type === 'mockdel') {
      /* A student removes a mock they entered by mistake. The row must be theirs and must still hold the same mock. */
      const a0 = studentAuth(ss, d);
      if (a0.err) return out({ ok: false, err: a0.err });
      lock.waitLock(10000);
      const shM = ss.getSheetByName('Mocks'), rw = parseInt(d.row, 10);
      if (!(rw >= 2 && rw <= shM.getLastRow())) return out({ ok: false, err: 'gone' });
      const cur = shM.getRange(rw, 1, 1, 8).getValues()[0];
      if (roll(cur[1]) !== a0.r || txt(cur[4]) !== txt(d.name) || num(cur[5]) !== num(d.score)) return out({ ok: false, err: 'gone' });
      shM.deleteRow(rw);
      return out({ ok: true });
    }
    if (d.type === 'mock' || d.type === 'feedback') {
      const a = studentAuth(ss, d);
      if (a.err) return out({ ok: false, err: a.err });
      lock.waitLock(10000);
      if (d.type === 'mock') {
        const sc = num(d.score), mx = num(d.max);
        if (sc == null || !mx || mx <= 0 || sc > mx || sc < -mx || !String(d.name || '').trim()) return out({ ok: false, err: 'score' });
        const sec = d.sec || {}, sp = ['e', 'q', 'rs', 'ga'].map(function (k) {
          const v = Array.isArray(sec[k]) ? sec[k] : [], a1 = num(v[0]), b1 = num(v[1]);
          if (a1 == null && b1 == null) return '';
          if (a1 == null || !b1 || b1 <= 0 || a1 > b1 || a1 < -b1) return null;
          return Math.max(0, Math.round(a1 / b1 * 1000) / 10);
        });
        if (sp.indexOf(null) >= 0) return out({ ok: false, err: 'section' });
        if (mockRows(ss, a.r).length >= 400) return out({ ok: false, err: 'limit' });
        const dm = String(d.date || '').match(/^(\d{4})-(\d{2})-(\d{2})$/), td = Utilities.formatDate(t, TZ, 'dd-MM-yyyy');
        const dt = dm && Date.UTC(+dm[1], +dm[2] - 1, +dm[3]) <= today() ? dm[3] + '-' + dm[2] + '-' + dm[1] : td;
        if (mockRows(ss, a.r).some(function (m) { return m.name === clean(d.name, 80) && m.score === sc && m.max === mx && m.date === dt; })) return out({ ok: false, err: 'dup' });
        ss.getSheetByName('Mocks').appendRow([t, a.r, clean(a.s[2], 100), clean(d.source, 40), clean(d.name, 80), sc, mx, dt].concat(sp));
      } else {
        const r1 = parseInt(d.rating, 10), month = Utilities.formatDate(t, TZ, 'yyyy-MM');
        if (!(r1 >= 1 && r1 <= 5)) return out({ ok: false, err: 'rating' });
        if (fbRows(ss).some(function (x) { return x.roll === a.r && x.month === month; })) return out({ ok: false, err: 'done' });
        ss.getSheetByName('Feedback').appendRow([t, a.r, clean(a.s[2], 100), clean(a.s[3], 100), r1, /^y/i.test(d.doubts) ? 'Yes' : 'No', /^y/i.test(d.homework) ? 'Yes' : 'No', clean(d.comment, 1000), month]);
      }
      return out({ ok: true });
    }
    if (d.type === 'mentor' || d.type === 'lead' || d.type === 'call' || d.type === 'answer' || d.type === 'doubtPhoto' || d.type === 'enrol' || d.type === 'enrolMany' || d.type === 'score' || d.type === 'scores' || d.type === 'studentEdit' || d.type === 'resource' || d.type === 'resourceOff') {
      const m = mentorOk(ss, d.pin);
      if (m !== 'ok') return out({ ok: false, err: m });
      if (d.type === 'mentor') return out(mentorView(ss));
      if (d.type === 'doubtPhoto') {
        const p = tab(ss, 'DoubtPhotos').filter(function (x) { return txt(x[0]) === String(d.id); })[0];
        return out(p ? { ok: true, photo: 'data:image/jpeg;base64,' + p.slice(1).map(function (c) { return String(c).replace(/^b:/, ''); }).join('') } : { ok: false, err: 'none' });
      }
      lock.waitLock(10000);
      if (d.type === 'resource') {
        const title = String(d.title || '').trim(), url = String(d.url || '').trim(), kind = ['All', 'Programme', 'Batch', 'Students'].indexOf(d.kind) >= 0 ? d.kind : '';
        const type = ['Link', 'Video', 'PDF', 'Quiz'].indexOf(d.rtype) >= 0 ? d.rtype : 'Link';
        if (!title || !kind || !/^https?:\/\/[^\s"'<>]+$/i.test(url) || url.length > 600) return out({ ok: false, err: 'resource' });
        let val = '';
        if (kind === 'Students') {
          const known = {}; tab(ss, 'Students').forEach(function (x) { if (x[0]) known[roll(x[0])] = 1; });
          val = (Array.isArray(d.rolls) ? d.rolls : []).map(function (k) { return roll(k); }).filter(function (k, i, a2) { return known[k] && a2.indexOf(k) === i; }).slice(0, 400).join(', ');
        } else if (kind !== 'All') val = clean(String(d.val || '').trim(), 200);
        if (kind !== 'All' && !val) return out({ ok: false, err: 'who' });
        const dm = String(d.due || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
        ss.getSheetByName('Resources').appendRow([t, 'r' + Utilities.getUuid().slice(0, 7), clean(title, 120), type, url, clean(d.note, 300), kind, val, dm ? dm[3] + '-' + dm[2] + '-' + dm[1] : '', clean(d.mentor, 60), 'Active']);
        return out({ ok: true });
      }
      if (d.type === 'resourceOff') {
        const x = resRows(ss).filter(function (q) { return q.id === String(d.id); })[0];
        if (!x) return out({ ok: false, err: 'none' });
        ss.getSheetByName('Resources').getRange(x.row, 11).setValue('Removed');
        return out({ ok: true });
      }
      if (d.type === 'enrol') {
        const name = String(d.name || '').trim(), prog = String(d.prog || '').trim(), phone = String(d.phone || '').replace(/[^0-9+ ]/g, '').slice(0, 20);
        if (!name || !prog) return out({ ok: false, err: 'missing' });
        const sh = ss.getSheetByName('Students'), rows = body(sh).filter(function (x) { return x[0]; });
        const digits = phone.replace(/\D/g, '').slice(-10);
        const same = digits && rows.filter(function (x) { return String(x[7]).replace(/\D/g, '').slice(-10) === digits && txt(x[3]) === prog && String(x[8]).toLowerCase() !== 'no'; })[0];
        if (same) return out({ ok: false, err: 'exists', roll: roll(same[0]) });
        const pr = ss.getSheetByName('Programmes').getDataRange().getDisplayValues().filter(function (x) { return x[0] === prog; })[0];
        const pre = (pr && /^[A-Za-z]/.test(pr[1]) ? pr[1] : 'S').charAt(0).toUpperCase();
        const used = {}; rows.forEach(function (x) { used[roll(x[0])] = 1; });
        let id = ''; do { id = pre + String(Math.floor(10000 + Math.random() * 90000)); } while (used[id]);
        sh.appendRow([id, '', clean(name, 100), clean(prog, 100), clean(d.mentor, 60), clean(d.batch, 60), clean(d.exam, 100), clean(phone, 20), 'Yes', '', clean(d.examDate, 12), '', t]);
        const prow = parseInt(d.payRow, 10), ps = ss.getSheetByName('Payments');
        if (prow >= 2 && prow <= ps.getLastRow()) ps.getRange(prow, 12).setValue('Enrolled as ' + id);
        return out({ ok: true, roll: id });
      }
      if (d.type === 'enrolMany') {
        const prog = String(d.prog || '').trim(), list = (Array.isArray(d.rows) ? d.rows : []).slice(0, 200);
        const pr = ss.getSheetByName('Programmes').getDataRange().getDisplayValues().filter(function (x) { return x[0] === prog; })[0];
        if (!pr || !list.length) return out({ ok: false, err: 'missing' });
        const sh = ss.getSheetByName('Students'), rows = body(sh).filter(function (x) { return x[0]; });
        const pre = (/^[A-Za-z]/.test(pr[1]) ? pr[1] : 'S').charAt(0).toUpperCase(), used = {}, byPhone = {};
        rows.forEach(function (x) { used[roll(x[0])] = 1; const g = String(x[7]).replace(/\D/g, '').slice(-10); if (g && txt(x[3]) === prog && String(x[8]).toLowerCase() !== 'no') byPhone[g] = roll(x[0]); });
        const added = [], skipped = [], vals = [];
        list.forEach(function (x) {
          const name = clean(String((x && x.name) || '').trim(), 100), phone = String((x && x.phone) || '').replace(/[^0-9+ ]/g, '').slice(0, 20), g = phone.replace(/\D/g, '').slice(-10);
          if (!name) return;
          if (g && byPhone[g]) { skipped.push({ name: name, phone: phone, roll: byPhone[g] }); return; }
          let id = ''; do { id = pre + String(Math.floor(10000 + Math.random() * 90000)); } while (used[id]);
          used[id] = 1; if (g) byPhone[g] = id;
          vals.push([id, '', name, clean(prog, 100), clean(d.mentor, 60), clean((x && x.batch) || d.batch, 60), clean(d.exam, 100), phone, 'Yes', '', '', '', t]);
          added.push({ name: name, phone: phone, roll: id, batch: clean((x && x.batch) || d.batch, 60) });
        });
        if (vals.length) sh.getRange(sh.getLastRow() + 1, 1, vals.length, 13).setValues(vals);
        return out({ ok: true, added: added, skipped: skipped });
      }
      if (d.type === 'score') {
        const r = roll(d.roll), sc = num(d.score), mx = num(d.max), test = String(d.test || '').trim();
        if (!tab(ss, 'Students').some(function (x) { return roll(x[0]) === r; })) return out({ ok: false, err: 'no student' });
        if (!test || sc == null || !mx || mx <= 0 || sc > mx || sc < -mx) return out({ ok: false, err: 'score' });
        const pc = function (v) { const x = num(v); return (x == null || x < 0 || x > 100) ? '' : x; };
        const m = String(d.week || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
        const wk = m ? m[3] + '-' + m[2] + '-' + m[1] : Utilities.formatDate(t, TZ, 'dd-MM-yyyy');
        ss.getSheetByName('Progress').appendRow([r, wk, clean(test, 80), sc, mx, clean(d.rank, 6), clean(d.size, 6), pc(d.att), frac(d.quiz, 10), clean(d.track, 60), clean(d.next, 80), clean(d.revise, 120), clean(d.note, 500), pc(d.e), pc(d.q), pc(d.rs), pc(d.ga), pc(d.comp)]);
        return out({ ok: true });
      }
      if (d.type === 'studentEdit') {
        const sh = ss.getSheetByName('Students'), rows = body(sh), r = roll(d.roll);
        let at = -1; rows.forEach(function (x, i) { if (at < 0 && r && roll(x[0]) === r) at = i; });
        if (at < 0) return out({ ok: false, err: 'no student' });
        if (d.action === 'pin') {
          const pin = String(Math.floor(1000 + Math.random() * 9000));
          sh.getRange(at + 2, 2).setValue(pin); CacheService.getScriptCache().remove('f_p_' + r);
          return out({ ok: true, roll: r, pin: pin, name: txt(rows[at][2]), phone: txt(rows[at][7]) });
        }
        if (d.action === 'off' || d.action === 'on') { sh.getRange(at + 2, 9).setValue(d.action === 'on' ? 'Yes' : 'No'); return out({ ok: true }); }
        return out({ ok: false, err: 'bad action' });
      }
      if (d.type === 'scores') {
        const mx = num(d.max), test = String(d.test || '').trim(), known = {};
        tab(ss, 'Students').forEach(function (x) { if (x[0]) known[roll(x[0])] = 1; });
        const pc = function (v) { const x = num(v); return (x == null || x < 0 || x > 100) ? '' : x; };
        const list = (Array.isArray(d.rows) ? d.rows : []).slice(0, 300).map(function (x) { return { r: roll(x.roll), sc: num(x.score), att: pc(x.att) }; })
          .filter(function (x) { return known[x.r] && x.sc != null; });
        if (!test || !mx || mx <= 0 || !list.length || list.some(function (x) { return x.sc > mx || x.sc < -mx; })) return out({ ok: false, err: 'score' });
        const seen = {}; if (list.some(function (x) { const dup = seen[x.r]; seen[x.r] = 1; return dup; })) return out({ ok: false, err: 'score' });
        const m = String(d.week || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
        const wk = m ? m[3] + '-' + m[2] + '-' + m[1] : Utilities.formatDate(t, TZ, 'dd-MM-yyyy');
        const sorted = list.slice().sort(function (a, b) { return b.sc - a.sc; });
        sorted.forEach(function (x, i) { x.rank = (i && sorted[i - 1].sc === x.sc) ? sorted[i - 1].rank : i + 1; });
        const sh = ss.getSheetByName('Progress');
        const vals = list.map(function (x) { return [x.r, wk, clean(test, 80), x.sc, mx, x.rank, list.length, x.att, '', '', '', '', '', '', '', '', '', '']; });
        sh.getRange(sh.getLastRow() + 1, 1, vals.length, 18).setValues(vals);
        return out({ ok: true, saved: vals.length });
      }
      if (d.type === 'answer') {
        const dr = doubtRows(ss).filter(function (x) { return x.id === String(d.id); })[0], ans = String(d.answer || '').trim();
        if (!dr || !ans) return out({ ok: false, err: 'bad answer' });
        ss.getSheetByName('Doubts').getRange(dr.row, 7, 1, 4).setValues([['Answered', clean(ans, 2000), clean(d.mentor, 60), t]]);
        return out({ ok: true });
      }
      if (d.type === 'lead') {
        const cfg = LEAD[d.sheet], sh = cfg && ss.getSheetByName(d.sheet), row = parseInt(d.row, 10);
        if (!cfg || !(row >= 2 && row <= sh.getLastRow()) || OK_STATUS.indexOf(d.status) < 0) return out({ ok: false, err: 'bad lead' });
        sh.getRange(row, cfg.status).setValue(d.status);
        if (cfg.time) sh.getRange(row, cfg.time).setValue(t);
        if (cfg.by) sh.getRange(row, cfg.by).setValue(clean(d.mentor, 60));
        if (cfg.notes && d.note) {
          const c = sh.getRange(row, cfg.notes), old = String(c.getValue() || '');
          c.setValue(clean((old ? old + ' | ' : '') + Utilities.formatDate(t, TZ, 'dd-MM') + ': ' + d.note, 2000));
        }
        return out({ ok: true });
      }
      ss.getSheetByName('CallLog').appendRow([t, clean(d.mentor, 60), clean(d.who, 40), clean(d.name, 100), clean(d.outcome, 60), clean(d.note, 1000)]);
      return out({ ok: true });
    }
    lock.waitLock(10000);
    if (d.type === 'enquiry') {
      ss.getSheetByName('Enquiries').appendRow([t, clean(d.name, 100), clean(d.phone, 20), clean(d.prog, 100), clean(d.kind, 50), clean(d.exam, 100), clean(d.msg), 'New', '', '', refc(d.ref)]);
      alertEmail(ss, 'new enquiry from ' + clean(d.name, 60), ['Name: ' + clean(d.name, 100), 'Phone: ' + clean(d.phone, 20), 'Programme: ' + clean(d.prog, 100), d.exam ? 'Exam: ' + clean(d.exam, 100) : '', d.msg ? 'Message: ' + clean(d.msg) : '']);
    } else if (d.type === 'checkin') {
      ss.getSheetByName('Checkins').appendRow([t, clean(d.name, 100), clean(d.prog, 100), clean(d.cls, 10), clean(d.quiz, 10), frac(d.score, 20), clean(d.hours, 10), clean(d.doubt), clean(roll(d.roll), 20)]);
    } else if (d.type === 'waitlist') {
      const wsh = ss.getSheetByName('Waitlist'), wprog = clean(d.prog, 100), wph = String(d.phone || '').replace(/\D/g, '').slice(-10);
      const wr = body(wsh).filter(function (r) { return r[1] && txt(r[3]) === wprog && (txt(r[5]) || 'Waiting') === 'Waiting'; });
      let pos = 0;
      wr.forEach(function (r, i) { if (!pos && wph.length === 10 && String(r[2]).replace(/\D/g, '').slice(-10) === wph) pos = i + 1; });
      if (!pos) { wsh.appendRow([t, clean(d.name, 100), clean(d.phone, 20), wprog, clean(d.exam, 100), 'Waiting', refc(d.ref)]); pos = wr.length + 1;
        alertEmail(ss, 'waitlist sign-up from ' + clean(d.name, 60), ['Name: ' + clean(d.name, 100), 'Phone: ' + clean(d.phone, 20), 'Programme: ' + wprog, 'Place on the waitlist: ' + pos]); }
      return out({ ok: true, pos: pos });
    } else if (d.type === 'diagnostic') {
      const n = function (v) { const x = parseInt(v, 10); return x >= 0 && x <= 10 ? x : ''; };
      const e1 = n(d.e), q1 = n(d.q), r1 = n(d.r);
      ss.getSheetByName('Diagnostic').appendRow([t, clean(d.name, 100), clean(d.phone, 20), clean(d.exam, 100), clean(d.stage, 40), e1, q1, r1,
        (e1 === '' || q1 === '' || r1 === '') ? '' : e1 + q1 + r1, clean(d.weak, 60), clean(d.rec, 100), 'New', refc(d.ref), Number(d.max) === 30 ? 30 : 15]);
      alertEmail(ss, 'free test taken by ' + clean(d.name, 60), ['Name: ' + clean(d.name, 100), 'Phone: ' + clean(d.phone, 20), 'Score (each out of ' + (Number(d.max) === 30 ? 10 : 5) + '): English ' + e1 + ', Quants ' + q1 + ', Reasoning ' + r1, 'Weak area: ' + clean(d.weak, 60), 'Suggested: ' + clean(d.rec, 100)]);
    } else if (d.type === 'scorecard') {
      /* One student, every exam of the year in one request. Each exam is one row; a later entry for the same exam replaces the earlier one in the ranking. */
      const f = function (v, lo, hi) { const x = parseFloat(v); return (isNaN(x) || x < lo || x > hi) ? '' : Math.round(x * 100) / 100; };
      const phone = String(d.phone || '').replace(/[^0-9+ ]/g, '').slice(0, 20), name = String(d.name || '').trim(), mains = parseInt(d.mains, 10);
      const cards = Array.isArray(d.cards) ? d.cards.slice(0, 14) : [], year = clean(d.year, 6), rows = [];
      if (!name || phone.replace(/\D/g, '').length < 10 || !(mains >= 0 && mains <= 30) || !cards.length) return out({ ok: false, err: 'missing' });
      for (let i = 0; i < cards.length; i++) {
        const c = cards[i] || {}, exam = clean(c.exam, 60), st = SCORE_STATUS.indexOf(c.result) < 0 ? '' : c.result, marked = st === 'Cleared' || st === 'Did not clear';
        const total = marked ? f(c.total, -100, 400) : '', max = marked ? f(c.max, 1, 400) : '';
        if (!String(c.exam || '').trim() || !st || (marked && (total === '' || max === '' || total > max))) return out({ ok: false, err: 'missing' });
        rows.push([t, clean(name, 100), clean(phone, 20), exam, year, clean(d.state, 40), clean(d.cat, 20), st, mains, scoreLevel(mains),
          total, max, marked ? Math.round(total / max * 10000) / 100 : '', marked ? f(c.cut, 0, 400) : '', marked ? f(c.gap, -400, 400) : '', st === 'Yet to write' ? '' : f(c.att, 0, 400),
          marked ? f(c.acc, 0, 100) : '', marked ? f(c.lost, 0, 400) : '', clean(c.weak, 60), clean(d.rec, 100), clean(c.detail, 1500), 'New', refc(d.ref), (typeof c.entry === 'string' && c.entry.length <= 4000 && c.entry.charAt(0) === '{') ? c.entry : '']);
      }
      const sh = scoreSheet(ss);
      rows.forEach(function (r) { sh.appendRow(r); });
      /* Section-wise copy of the same entry, one row a section, for reading the marks in the sheet. Never blocks the save. */
      try {
        const secRows = [];
        cards.forEach(function (c, i) {
          const r = rows[i]; let e = null;
          try { e = r[23] ? JSON.parse(r[23]) : null; } catch (x) { e = null; }
          const secs = e && Array.isArray(e.secs) ? e.secs.slice(0, 8) : [], stage = e && e.stage === 'Mains' ? 'Mains' : 'Prelims', oc = e ? f(e.cut, 0, 400) : '';
          if (!secs.length) secRows.push([t, r[1], r[2], r[3], stage, r[7], '', '', '', '', '', '', oc]);
          secs.forEach(function (x) { x = x || {}; secRows.push([t, r[1], r[2], r[3], stage, r[7], clean(x.name, 60), f(x.marks, -100, 400), f(x.max, 0, 400), f(x.att, 0, 400), f(x.q, 0, 400), f(x.cut, 0, 400), oc]); });
        });
        if (secRows.length) { const s2 = scoreSecSheet(ss); s2.getRange(s2.getLastRow() + 1, 1, secRows.length, 13).setValues(secRows); }
      } catch (x) {}
      /* No alert email for scorecard entries: every entry is in the Scorecards and Scorecard marks tabs. */
      if (!scoreOpen(ss)) return out({ ok: true, open: false });
      const all = body(sh);
      return out({ ok: true, open: true, ranks: rows.map(function (r) { return scoreRank(all, r[3], year, phone, mains); }) });
    } else if (d.type === 'payment') {
      const pref = String(d.payref || '').toUpperCase().replace(/[^A-Z0-9_\-]/g, '').slice(0, 40), phone = String(d.phone || '').replace(/[^0-9+ ]/g, '').slice(0, 20);
      if (pref.length < 6 || !String(d.name || '').trim() || phone.replace(/\D/g, '').length < 10 || !String(d.prog || '').trim()) return out({ ok: false, err: 'missing' });
      const rows = payRows(ss);
      if (rows.some(function (x) { return x.ref.toUpperCase() === pref; })) return out({ ok: false, err: 'dup' });
      if (rows.filter(function (x) { return x.status === 'New'; }).length >= 500) return out({ ok: false, err: 'busy' });
      ss.getSheetByName('Payments').appendRow([t, clean(d.name, 100), clean(phone, 20), clean(d.prog, 100), clean(d.amount, 12), pref, clean(d.paid, 12), refc(d.ref), 'New']);
      alertEmail(ss, 'payment to verify from ' + clean(d.name, 60), ['Name: ' + clean(d.name, 100), 'Phone: ' + clean(phone, 20), 'Programme: ' + clean(d.prog, 100), 'Amount: ' + clean(d.amount, 12), 'Payment reference: ' + pref]);
    } else {
      return out({ ok: false, err: 'unknown type' });
    }
    return out({ ok: true });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

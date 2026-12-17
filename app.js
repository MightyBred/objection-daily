(function () {
  'use strict';

  var OBJ = window.OBJECTIONS;
  var CASES = window.CASES;
  var KEYS = Object.keys(OBJ);

  // Day 1 is the launch day. Change this if you fork the game.
  var EPOCH = Date.UTC(2026, 11, 14);
  var TIER = ['Easy', 'Medium', 'Hard'];
  var POINTS = { g: 3, y: 2, o: 1, r: 0 };
  var EMOJI = { g: '🟩', y: '🟨', o: '🟧', r: '🟥' };
  var STATE_KEY = 'objection.state.v1';
  var STATS_KEY = 'objection.stats.v1';
  var SEEN_KEY = 'objection.seen.v1';

  /* ---------- small helpers ---------- */

  function load(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }

  function h(tag, props, kids) {
    var e = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v == null) return;
        if (k === 'class') e.className = v;
        else if (k === 'text') e.textContent = v;
        else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v);
      });
    }
    (kids || []).forEach(function (c) {
      if (c == null) return;
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  /* ---------- daily puzzle selection ---------- */

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffledOrder(n, seed) {
    var rnd = mulberry32(seed), a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) {
      j = Math.floor(rnd() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function dayInfo() {
    // ?day=N lets you preview any puzzle without touching your streak.
    var q = new URLSearchParams(location.search).get('day');
    if (q && /^-?\d+$/.test(q)) return { n: parseInt(q, 10), practice: true };
    var d = new Date();
    var local = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return { n: Math.floor((local - EPOCH) / 864e5) + 1, practice: false };
  }

  // Days 1-4 ran on the first 25 cases of each tier. Those days stay as they
  // were, and from day 5 every case not yet seen comes before any repeat.
  var FIRST_SET = 25;
  var EXPANDED_DAY = 5;

  function mod(a, b) { return ((a % b) + b) % b; }

  function puzzleFor(n) {
    return [0, 1, 2].map(function (tier) {
      var pool = CASES.filter(function (c) { return c.diff === tier; });
      var seed = 7001 + tier * 101;
      var first = shuffledOrder(FIRST_SET, seed).map(function (i) { return pool[i]; });
      if (n < EXPANDED_DAY) return first[mod(n - 1, FIRST_SET)];
      var seen = first.slice(0, EXPANDED_DAY - 1);
      var unseen = pool.filter(function (c) { return seen.indexOf(c) === -1; });
      var order = shuffledOrder(unseen.length, seed + 1).map(function (i) { return unseen[i]; }).concat(seen);
      return order[mod(n - EXPANDED_DAY, order.length)];
    });
  }

  /* ---------- state ---------- */

  var DAY = dayInfo();
  var puzzle = puzzleFor(DAY.n);
  var saved = DAY.practice ? null : load(STATE_KEY, null);
  var state = (saved && saved.day === DAY.n) ? saved : {
    day: DAY.n,
    counted: false,
    rounds: [{ g: [], r: null }, { g: [], r: null }, { g: [], r: null }]
  };

  function persist() { if (!DAY.practice) save(STATE_KEY, state); }
  function allDone() { return state.rounds.every(function (r) { return r.r; }); }
  function total() {
    return state.rounds.reduce(function (s, r) { return s + (r.r ? POINTS[r.r] : 0); }, 0);
  }
  function firstOpen() {
    for (var i = 0; i < 3; i++) if (!state.rounds[i].r) return i;
    return -1;
  }
  function rankFor(score) {
    if (score >= 9) return 'Chief Justice';
    if (score >= 7) return 'Partner';
    if (score >= 5) return 'Associate';
    if (score >= 3) return 'Paralegal';
    return 'Mistrial';
  }

  var view = firstOpen() === -1 ? 3 : firstOpen();

  /* ---------- stats ---------- */

  function blankStats() {
    return { played: 0, streak: 0, best: 0, lastDay: null, points: 0, dist: [0,0,0,0,0,0,0,0,0,0] };
  }

  function recordDay() {
    if (DAY.practice || state.counted) return;
    var s = load(STATS_KEY, blankStats());
    var t = total();
    s.streak = (s.lastDay === DAY.n - 1) ? s.streak + 1 : 1;
    s.best = Math.max(s.best, s.streak);
    s.lastDay = DAY.n;
    s.played += 1;
    s.points += t;
    s.dist[t] += 1;
    save(STATS_KEY, s);
    state.counted = true;
    persist();
  }

  /* ---------- feedback text ---------- */

  function missText(c, key) {
    if (c.traps && c.traps[key]) return c.traps[key];
    if (key === 'none') {
      return 'You let it in, but something here is objectionable. Look closely at what the question or answer is actually doing.';
    }
    if (c.answer === 'none') {
      return 'Opposing counsel answers that this is proper, and the judge agrees. ' + OBJ[key].label +
        ' applies when ' + OBJ[key].when + ' Look for why this testimony is allowed.';
    }
    return OBJ[key].label + ' applies when ' + OBJ[key].when + ' That is not what is going wrong here.';
  }

  function answerLabel(c) {
    return c.answer === 'none' ? 'no objection at all' : OBJ[c.answer].label;
  }

  /* ---------- rendering ---------- */

  var main = document.getElementById('main');
  var pipsEl = document.getElementById('pips');

  function renderPips() {
    pipsEl.innerHTML = '';
    for (var i = 0; i < 3; i++) {
      (function (i) {
        var r = state.rounds[i];
        var pip = h('button', {
          class: 'pip' + (view === i ? ' active' : ''),
          'aria-current': view === i ? 'true' : null,
          'aria-label': 'Case ' + (i + 1) + ', ' + TIER[puzzle[i].diff],
          onclick: function () { view = i; render(); }
        }, [
          h('b', { text: TIER[puzzle[i].diff] }),
          h('span', { class: 'mark' + (r.r ? ' ' + r.r : ''), 'aria-hidden': 'true' })
        ]);
        pipsEl.appendChild(pip);
      })(i);
    }
    if (allDone()) {
      pipsEl.appendChild(h('button', {
        class: 'pip' + (view === 3 ? ' active' : ''),
        onclick: function () { view = 3; render(); }
      }, [h('b', { text: 'Results' }), h('span', { class: 'mark txt', text: total() + '/9' })]));
    }
  }

  function transcript(c) {
    var box = h('div', { class: 'transcript' });
    c.lines.forEach(function (ln) {
      var who = ln[0];
      var label = who === 'C' ? 'Counsel:' : who + '.';
      box.appendChild(h('p', {}, [
        h('span', { class: 'who' + (who === 'C' ? ' c' : ''), text: label }),
        document.createTextNode(ln[1])
      ]));
    });
    return box;
  }

  function feedbackBlocks(c, rd) {
    var out = [];
    rd.g.forEach(function (key, idx) {
      var isLast = idx === rd.g.length - 1;
      if (rd.r && isLast && (key === c.answer || key === c.alt)) return; // handled by result block
      var tries = 2 - rd.g.length;
      var said = key === 'none' ? 'You stayed seated. ' : 'You said ' + OBJ[key].label.toLowerCase() + '. ';
      var block = h('div', { class: 'fb bad' }, [
        h('h3', { text: 'Overruled.' }),
        h('p', { text: said + missText(c, key) })
      ]);
      if (!rd.r && isLast && tries > 0) {
        block.appendChild(h('p', { text: 'You have one more try.' }));
      }
      out.push(block);
    });

    if (rd.r) {
      var cls, head, lead;
      var best = c.answer === 'none'
        ? 'There was nothing to object to.'
        : 'The best ground was ' + OBJ[c.answer].label.toLowerCase() + '.';
      if (rd.r === 'g') {
        cls = 'good'; head = c.answer === 'none' ? 'Correct!' : 'Sustained!';
        lead = 'First try. ' + best;
      } else if (rd.r === 'y') {
        cls = 'good'; head = c.answer === 'none' ? 'Correct!' : 'Sustained!';
        lead = 'On your second try. ' + best;
      } else if (rd.r === 'o') {
        cls = 'part'; head = 'Sustained, but on a weaker ground.';
        lead = 'Partial credit. The strongest ground was ' + answerLabel(c) + '.';
      } else {
        cls = 'bad'; head = 'Out of tries.';
        lead = c.answer === 'none'
          ? 'The right call was to stay seated. There was no valid objection.'
          : 'The best objection was ' + OBJ[c.answer].label.toLowerCase() + '.';
      }
      out.push(h('div', { class: 'fb ' + cls }, [
        h('h3', { text: head }),
        h('p', { text: lead }),
        h('p', { text: c.why }),
        h('p', { class: 'cite', text: c.cite })
      ]));
    }
    return out;
  }

  function renderCase(i) {
    var c = puzzle[i], rd = state.rounds[i], done = !!rd.r;
    var left = 2 - rd.g.length;
    var card = h('section', { class: 'card' });

    card.appendChild(h('div', { class: 'meta', text:
      'Case ' + (i + 1) + ' · ' + TIER[c.diff] + (done ? '' : ' · ' + left + (left === 1 ? ' try left' : ' tries left')) }));
    card.appendChild(h('p', { class: 'setting', text: c.setting }));
    card.appendChild(transcript(c));
    card.appendChild(h('p', { class: 'prompt', text: done ? 'Ruling:' : 'What is your objection?' }));

    var grid = h('div', { class: 'options' });
    KEYS.forEach(function (key) {
      var cls = 'opt';
      var missed = rd.g.indexOf(key) > -1 && key !== c.answer && key !== c.alt;
      if (missed) cls += ' miss';
      if (done && key === c.answer) cls += ' right';
      if (rd.r === 'o' && key === c.alt && rd.g.indexOf(key) > -1) cls += ' okay';
      var btn = h('button', {
        class: cls,
        disabled: (done || rd.g.indexOf(key) > -1) ? 'disabled' : null,
        onclick: function () { makeGuess(i, key); }
      }, [
        h('span', { text: OBJ[key].label }),
        OBJ[key].cite ? h('small', { text: OBJ[key].cite }) : null
      ]);
      grid.appendChild(btn);
    });
    card.appendChild(grid);

    feedbackBlocks(c, rd).forEach(function (b) { card.appendChild(b); });

    if (done) {
      var next = firstOpen();
      if (next !== -1) {
        card.appendChild(h('button', {
          class: 'btn', text: 'Next case →',
          onclick: function () { view = next; render(); window.scrollTo(0, 0); }
        }));
      } else {
        card.appendChild(h('button', {
          class: 'btn', text: 'See results →',
          onclick: function () { view = 3; render(); window.scrollTo(0, 0); }
        }));
      }
    }
    main.appendChild(card);
  }

  function emojiRow() {
    return state.rounds.map(function (r) { return EMOJI[r.r || 'r']; }).join('');
  }

  function shareText() {
    var url = location.href.split(/[?#]/)[0];
    var s = load(STATS_KEY, blankStats());
    var streak = (s.lastDay != null && s.lastDay >= DAY.n - 1) ? s.streak : 0;
    return 'OBJECTION! Daily #' + DAY.n + '  ' + total() + '/9\n' +
      emojiRow() + '  (easy / medium / hard)\n' +
      (streak > 1 ? '🔥 ' + streak + '-day streak\n' : '') + url;
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { toast('Copied to clipboard'); },
        function () { fallbackCopy(text); }
      );
    } else {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text) {
    var ta = h('textarea', { 'aria-hidden': 'true' });
    ta.value = text;
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('Copied to clipboard'); }
    catch (e) { toast('Could not copy. Select and copy manually.'); }
    document.body.removeChild(ta);
  }

  function renderResults() {
    var t = total();
    var card = h('section', { class: 'card results' }, [
      h('div', { class: 'meta', text: 'Daily #' + DAY.n + ' complete' }),
      h('div', { class: 'score', text: t + ' / 9' }),
      h('div', { class: 'rank', text: rankFor(t) }),
      h('div', { class: 'grid', text: emojiRow() }),
      h('button', { class: 'btn', text: 'Share your result', onclick: function () { copy(shareText()); } }),
      h('p', { class: 'small', id: 'countdown' })
    ]);

    var review = h('div', { class: 'review' }, [h('h3', { text: "Today's rulings" })]);
    var ul = h('ul');
    puzzle.forEach(function (c, i) {
      ul.appendChild(h('li', {
        text: EMOJI[state.rounds[i].r || 'r'] + ' ' + TIER[c.diff] + ': ' + answerLabel(c) +
          (c.cite ? ' (' + c.cite + ')' : '')
      }));
    });
    review.appendChild(ul);
    card.appendChild(review);
    main.appendChild(card);
    tick();
  }

  function render() {
    renderPips();
    main.innerHTML = '';
    if (view === 3 && allDone()) renderResults();
    else renderCase(Math.min(view, 2));
  }

  function makeGuess(i, key) {
    var c = puzzle[i], rd = state.rounds[i];
    if (rd.r || rd.g.indexOf(key) > -1) return;
    rd.g.push(key);
    if (key === c.answer) rd.r = rd.g.length === 1 ? 'g' : 'y';
    else if (c.alt && key === c.alt) rd.r = 'o';
    else if (rd.g.length >= 2) rd.r = 'r';
    persist();
    if (allDone()) recordDay();
    render();
    var blocks = main.querySelectorAll('.fb');
    if (blocks.length && blocks[blocks.length - 1].scrollIntoView) {
      blocks[blocks.length - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  /* ---------- countdown ---------- */

  function tick() {
    var el = document.getElementById('countdown');
    if (!el) return;
    var now = new Date();
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    var s = Math.max(0, Math.floor((next - now) / 1000));
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    el.textContent = DAY.practice
      ? 'Preview mode: this round does not count toward your streak.'
      : 'Next rulings in ' + pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
  }
  setInterval(tick, 1000);

  // If the tab was left open past midnight, load the new day's puzzle.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && !DAY.practice && dayInfo().n !== DAY.n) {
      location.reload();
    }
  });

  /* ---------- dialogs ---------- */

  var dlg = document.getElementById('dlg');
  var dlgTitle = document.getElementById('dlg-title');
  var dlgBody = document.getElementById('dlg-body');

  function openDialog(title, nodes) {
    dlgTitle.textContent = title;
    dlgBody.innerHTML = '';
    nodes.forEach(function (n) { dlgBody.appendChild(n); });
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }
  document.getElementById('dlg-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  function showHelp() {
    openDialog('How to play', [
      h('p', { text: 'You are a trial lawyer. Each day you get three short courtroom exchanges: one easy, one medium, one hard.' }),
      h('ul', {}, [
        h('li', { text: 'Read the exchange and pick the best objection, or choose "No valid objection" if the testimony is proper.' }),
        h('li', { text: 'You get two tries per case. After a miss, the judge explains why that objection fails.' }),
        h('li', { text: '🟩 first try = 3 points. 🟨 second try = 2. 🟧 a weaker but valid objection = 1. 🟥 no luck = 0.' }),
        h('li', { text: 'A new set of rulings appears every day at midnight. Keep your streak alive!' }),
        h('li', { text: 'Stuck? The rulebook (📖) lists every objection with its rule.' })
      ])
    ]);
  }

  function showRules() {
    var nodes = [h('p', { text: 'The objections in this game, based on the U.S. Federal Rules of Evidence. Your mock trial league may use modified rules.' })];
    KEYS.forEach(function (k) {
      var o = OBJ[k];
      nodes.push(h('div', { class: 'rule' }, [
        h('b', { text: o.label }),
        o.cite ? h('small', { text: '  ' + o.cite }) : null,
        h('div', { text: 'Use it when ' + o.when })
      ]));
    });
    openDialog('Rulebook', nodes);
  }

  function showStats() {
    var s = load(STATS_KEY, blankStats());
    var streak = (s.lastDay != null && s.lastDay >= DAY.n - 1) ? s.streak : 0;
    var avg = s.played ? (s.points / s.played).toFixed(1) : '0.0';
    var maxCount = Math.max.apply(null, s.dist.concat([1]));
    var row = h('div', { class: 'stats-row' }, [
      h('div', {}, [h('b', { text: String(s.played) }), h('span', { text: 'Played' })]),
      h('div', {}, [h('b', { text: avg }), h('span', { text: 'Avg score' })]),
      h('div', {}, [h('b', { text: String(streak) }), h('span', { text: 'Streak' })]),
      h('div', {}, [h('b', { text: String(s.best) }), h('span', { text: 'Best streak' })])
    ]);
    var bars = h('div', { class: 'bars' });
    var todayScore = allDone() ? total() : -1;
    for (var sc = 9; sc >= 0; sc--) {
      var count = s.dist[sc];
      var bar = h('span', { text: String(count), class: sc === todayScore ? 'hl' : '' });
      bar.style.display = 'inline-block';
      bar.style.width = Math.max(8, Math.round((count / maxCount) * 100)) + '%';
      bars.appendChild(h('div', { class: 'bar' }, [h('i', { text: String(sc) }), bar]));
    }
    openDialog('Your stats', [row, h('p', { text: 'Score distribution (out of 9)' }), bars]);
  }

  document.getElementById('btn-help').addEventListener('click', showHelp);
  document.getElementById('btn-rules').addEventListener('click', showRules);
  document.getElementById('btn-stats').addEventListener('click', showStats);

  /* ---------- start ---------- */

  document.getElementById('daynum').textContent = DAY.n;
  render();
  if (allDone()) recordDay();
  if (!load(SEEN_KEY, false)) { save(SEEN_KEY, true); showHelp(); }
})();

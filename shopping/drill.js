/* 無料AIショッピングドリル（連載版, 2026-12-31）
   設定駆動: 各ページが drill.js の前に window.DRILL_CONFIG =
   { version, lsKey, memo:{q1..q5}, judgeOk, judgeRetry, countMode } を置く。
   設定が無い場合は第1回の従来設定（version "v1" / lsKey "mag-drill-v1" /
   従来の MEMO_LINES / 従来の第5問フィードバック文 / countMode "goal"）で動き、
   第1回（drill.html）の動作・localStorageキー・記録内容は従来と完全互換。
   進捗は端末内（localStorage）が仮の記録。
   参加コード＋同意がある場合だけ、完了を編集部の集計へ送る。
   コードなしの完走は端末ベースとして別に数え、300人には加算しない。 */
(function () {
  'use strict';
  var API = 'https://api.reiclam.com/mag';
  var CFG = window.DRILL_CONFIG || {};
  var VERSION = CFG.version || 'v1';
  var LS_KEY = CFG.lsKey || 'mag-drill-v1';
  var QUESTIONS = ['q1', 'q2', 'q3', 'q4', 'q5'];
  var MEMO_LINES = CFG.memo || {
    q1: '同じ店は足してから判定',
    q2: '注文前に送料込みで比べる',
    q3: '値引き後の支払額で決める',
    q4: '使う予定があるものを優先',
    q5: 'エントリー前の注文に特典は付かない'
  };
  var JUDGE_OK = CFG.judgeOk || 'そのとおりです。公式の文と食い違っていますね。';
  var JUDGE_RETRY = CFG.judgeRetry || 'もう一度、公式の文と見比べてみてください。「エントリー前のお買い物は対象になりません」と書かれています。';
  var COUNT_MODE = CFG.countMode || 'goal';
  var RESULT_LABELS = {
    matched: '合っていた',
    noticed: '違いに気づいた',
    reviewed: '分からず見直した',
    checked: '判定して解説を確認した'
  };

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (d && d.version === VERSION && d.answers) return d;
    } catch (e) {}
    return { version: VERSION, answers: {}, code: '', consented: false, deviceCounted: false, deviceId: '' };
  }
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
  }
  var state = load();
  if (!state.deviceId) {
    state.deviceId = 'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    save();
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }
  function fmtShort(ts) {
    var d = new Date(ts);
    return (d.getMonth() + 1) + '/' + d.getDate();
  }
  function isDone(q) { return !!(state.answers[q] && state.answers[q].result); }
  function doneCount() { return QUESTIONS.filter(isDone).length; }
  function isComplete() { return doneCount() === QUESTIONS.length; }

  /* ---- サーバ記録（参加コード＋同意がある場合だけ） ---- */
  function postRecord(q) {
    if (!state.code || !state.consented) return Promise.resolve(false);
    var a = state.answers[q];
    if (!a) return Promise.resolve(false);
    return fetch(API + '/drill/record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: state.code, version: VERSION, qid: q, result: a.result, test: false })
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  function syncAll() {
    QUESTIONS.forEach(function (q) { if (isDone(q)) postRecord(q); });
  }
  function postDeviceComplete() {
    if (state.deviceCounted) return;
    state.deviceCounted = true; save();
    fetch(API + '/drill/device-complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ device: state.deviceId, version: VERSION })
    }).catch(function () {});
  }

  /* ---- 表示の更新 ---- */
  function refresh() {
    QUESTIONS.forEach(function (q) {
      var stamp = document.querySelector('.stamp[data-q="' + q + '"]');
      var a = state.answers[q];
      if (stamp) {
        if (isDone(q)) {
          stamp.classList.add('done');
          stamp.querySelector('.sdate').textContent = fmtShort(a.at);
        } else {
          stamp.classList.remove('done');
          stamp.querySelector('.sdate').textContent = '';
        }
      }
      var st = document.getElementById(q + '-status');
      if (st && isDone(q)) {
        st.textContent = '記録しました（' + RESULT_LABELS[a.result] + '／' + fmtDate(a.at) + '）。答え直すと、記録も上書きされます。';
      }
      document.querySelectorAll('.resultbtns[data-q="' + q + '"] .rbtn').forEach(function (b) {
        b.classList.toggle('on', isDone(q) && b.getAttribute('data-result') === a.result);
      });
    });
    var resume = document.getElementById('btn-resume');
    if (resume) resume.style.display = doneCount() > 0 && !isComplete() ? '' : 'none';
    var memoBtn = document.getElementById('btn-memo');
    if (memoBtn) memoBtn.disabled = !isComplete();
    if (isComplete()) { renderMemo(); postDeviceComplete(); }
  }

  function renderMemo() {
    var sec = document.getElementById('memo');
    if (!sec) return;
    sec.hidden = false;
    var stamps = document.getElementById('memo-stamps');
    stamps.innerHTML = QUESTIONS.map(function (q, i) {
      return '<div class="stamp done"><span class="snum">' + (i + 1) + '</span><span class="smark">済</span><span class="sdate">' + fmtShort(state.answers[q].at) + '</span></div>';
    }).join('');
    var rows = QUESTIONS.map(function (q, i) {
      return '<tr><th>第' + (i + 1) + '問</th><td>' + MEMO_LINES[q] + '</td><td>' + fmtDate(state.answers[q].at) + '</td></tr>';
    }).join('');
    var first = Math.min.apply(null, QUESTIONS.map(function (q) { return state.answers[q].at; }));
    var last = Math.max.apply(null, QUESTIONS.map(function (q) { return state.answers[q].at; }));
    rows += '<tr><th>完走日</th><td colspan="2">' + fmtDate(last) + '（開始：' + fmtDate(first) + '）</td></tr>';
    document.getElementById('memo-table').innerHTML = rows;
  }

  function completeQuestion(q, result) {
    state.answers[q] = { result: result, at: Date.now() };
    save();
    postRecord(q);
    refresh();
    var next = QUESTIONS[QUESTIONS.indexOf(q) + 1];
    if (isComplete()) {
      document.getElementById('memo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (next) {
      document.getElementById(next).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* コピーボタン（既存ページと同じ流儀） */
    document.querySelectorAll('.cpbtn').forEach(function (b) {
      b.addEventListener('click', function () {
        var el = document.getElementById(b.getAttribute('data-cp'));
        if (!el) return;
        var text = el.textContent;
        function done() { b.textContent = 'コピーしました'; b.classList.add('done'); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallback(); });
        } else { fallback(); }
        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
    });

    /* 開始・続きから */
    function goFirstUnfinished() {
      var target = QUESTIONS.filter(function (q) { return !isDone(q); })[0] || 'memo';
      document.getElementById(target).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    document.getElementById('btn-start').addEventListener('click', goFirstUnfinished);
    document.getElementById('btn-resume').addEventListener('click', goFirstUnfinished);
    document.getElementById('btn-memo').addEventListener('click', function () {
      if (isComplete()) document.getElementById('memo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    /* 答え合わせを開く（開くだけではスタンプは付かない） */
    document.querySelectorAll('.qopen').forEach(function (b) {
      b.addEventListener('click', function () {
        var box = document.getElementById(b.getAttribute('data-q') + '-answer');
        if (box) { box.hidden = false; b.style.display = 'none'; }
      });
    });

    /* 実践4問の結果報告 */
    document.querySelectorAll('.resultbtns[data-q]').forEach(function (wrap) {
      var q = wrap.getAttribute('data-q');
      wrap.querySelectorAll('.rbtn').forEach(function (b) {
        b.addEventListener('click', function () { completeQuestion(q, b.getAttribute('data-result')); });
      });
    });

    /* 第5問：公式を開く→判定→解説→確認で完了 */
    var q5btn = document.getElementById('q5-official-btn');
    if (q5btn) q5btn.addEventListener('click', function () {
      document.getElementById('q5-official').hidden = false;
      q5btn.style.display = 'none';
    });
    var judgeStatus = document.getElementById('q5-judge-status');
    document.querySelectorAll('#q5-judge .rbtn').forEach(function (b) {
      b.addEventListener('click', function () {
        var j = b.getAttribute('data-judge');
        document.querySelectorAll('#q5-judge .rbtn').forEach(function (x) { x.classList.toggle('on', x === b); });
        if (j === 'wrong') {
          judgeStatus.textContent = JUDGE_OK;
        } else {
          judgeStatus.textContent = JUDGE_RETRY;
        }
        document.getElementById('q5-explain').hidden = false;
      });
    });
    var q5confirm = document.getElementById('q5-confirm');
    if (q5confirm) q5confirm.addEventListener('click', function () { completeQuestion('q5', 'checked'); });

    /* 参加コード */
    var codeInput = document.getElementById('drill-code');
    if (state.code) codeInput.value = state.code;
    if (state.consented) document.getElementById('drill-consent').checked = true;
    document.getElementById('btn-code').addEventListener('click', function () {
      var code = codeInput.value.trim();
      var consent = document.getElementById('drill-consent').checked;
      var st = document.getElementById('code-status');
      if (!code) { st.textContent = '参加コードを入力してください。'; return; }
      if (!consent) { st.textContent = '同意にチェックを入れてください。チェックがない場合は、記録は送られません。'; return; }
      state.code = code; state.consented = true; save();
      var statusUrl = API + '/drill/status?code=' + encodeURIComponent(code);
      var statusFetch = VERSION === 'v1'
        ? fetch(statusUrl)
        : fetch(statusUrl + '&version=' + encodeURIComponent(VERSION)).then(function (r) {
            if (!r.ok) return fetch(statusUrl); /* サーバ未対応時は従来動作にフォールバック */
            return r;
          });
      statusFetch.then(function (r) {
        if (!r.ok) throw new Error('bad');
        return r.json();
      }).then(function () {
        st.textContent = 'コードを登録しました。これまでの完了分も、あわせて集計へ送ります。';
        syncAll();
      }).catch(function () {
        st.textContent = '集計サーバに届きませんでした。コードはこの端末に保存しました。つながったときに送ります。';
      });
    });

    /* リセット */
    document.getElementById('btn-reset').addEventListener('click', function () {
      var st = document.getElementById('reset-status');
      var code = state.code;
      var finish = function (serverNote) {
        localStorage.removeItem(LS_KEY);
        state = { version: VERSION, answers: {}, code: '', consented: false, deviceCounted: false, deviceId: state.deviceId };
        save();
        document.querySelectorAll('.answer').forEach(function (a) { a.hidden = true; });
        document.querySelectorAll('.qopen').forEach(function (b) { b.style.display = ''; });
        var q5explain = document.getElementById('q5-explain'); if (q5explain) q5explain.hidden = true;
        var q5btn2 = document.getElementById('q5-official-btn'); if (q5btn2) q5btn2.style.display = '';
        var q5judgeStatus = document.getElementById('q5-judge-status'); if (q5judgeStatus) q5judgeStatus.textContent = '';
        document.querySelectorAll('#q5-judge .rbtn').forEach(function (b) { b.classList.remove('on'); });
        QUESTIONS.forEach(function (q) {
          var qst = document.getElementById(q + '-status'); if (qst) qst.textContent = '';
        });
        var memoStamps = document.getElementById('memo-stamps'); if (memoStamps) memoStamps.innerHTML = '';
        var memoTable = document.getElementById('memo-table'); if (memoTable) memoTable.innerHTML = '';
        var memo = document.getElementById('memo'); if (memo) memo.hidden = true;
        refresh();
        st.textContent = 'この端末の記録を消しました。' + serverNote;
      };
      if (code) {
        fetch(API + '/drill/reset', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: code })
        }).then(function (r) {
          finish(r.ok ? '参加コードで送った記録も削除しました。' : '参加コードで送った記録の削除は、サーバに届きませんでした。時間をおいてもう一度お試しください。');
        }).catch(function () {
          finish('参加コードで送った記録の削除は、サーバに届きませんでした。時間をおいてもう一度お試しください。');
        });
      } else {
        finish('');
      }
    });

    /* 完走者数の表示（未集計・未接続なら「集計準備中」のまま）
       countMode "goal"（第1回・棚）: /drill/count の verified を目標300人つきで表示。
       countMode "episode"（第2回以降）: /drill/count?version=eN の completed を表示。 */
    if (COUNT_MODE === 'episode') {
      fetch(API + '/drill/count?version=' + encodeURIComponent(VERSION)).then(function (r) { return r.json(); }).then(function (d) {
        var el = document.getElementById('drill-count');
        if (el && typeof d.completed === 'number') {
          el.textContent = d.completed + '人（' + (d.asof || '') + '集計）';
        }
      }).catch(function () {});
    } else {
      fetch(API + '/drill/count').then(function (r) { return r.json(); }).then(function (d) {
        var el = document.getElementById('drill-count');
        if (el && typeof d.verified === 'number') {
          el.textContent = d.verified + '人／目標300人（' + (d.asof || '') + '集計）';
          var note = document.getElementById('drill-count-note');
          if (note) note.textContent = '。全5問の完了を本人が報告し、重複を除いた累計です。';
        }
      }).catch(function () {});
    }

    refresh();
  });
})();

/* Web Tasarımının Temelleri — Ana Uygulama Mantığı */
(function () {
  'use strict';

  var STORAGE_KEY = 'wt_exam_guide_v1';
  var DATA = window.STUDY_DATA;
  var HL = window.SyntaxHL;
  var PG = window.StudyPlaygrounds;

  var dom = {
    menuToggleBtn: document.getElementById('menuToggleBtn'),
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    tabCss: document.getElementById('tabCss'),
    tabJs: document.getElementById('tabJs'),
    modeStudy: document.getElementById('modeStudy'),
    modeQuiz: document.getElementById('modeQuiz'),
    modeCards: document.getElementById('modeCards'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    searchMeta: document.getElementById('searchMeta'),
    topicNav: document.getElementById('topicNav'),
    topProgressText: document.getElementById('topProgressText'),
    topProgressBar: document.getElementById('topProgressBar'),
    courseProgressLabel: document.getElementById('courseProgressLabel'),
    courseProgressPct: document.getElementById('courseProgressPct'),
    courseProgressBar: document.getElementById('courseProgressBar'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),
    mainContent: document.getElementById('mainContent'),
    contentInner: document.getElementById('contentInner')
  };

  function loadState() {
    var fallback = {
      course: 'css',
      mode: 'study',
      activeTopic: { css: null, js: null },
      completed: {},
      cardStatus: {},
      quizAnswers: { css: {}, js: {} }
    };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return {
        course: parsed.course === 'js' ? 'js' : 'css',
        mode: (parsed.mode === 'quiz' || parsed.mode === 'cards') ? parsed.mode : 'study',
        activeTopic: parsed.activeTopic || fallback.activeTopic,
        completed: parsed.completed || {},
        cardStatus: parsed.cardStatus || {},
        quizAnswers: parsed.quizAnswers || fallback.quizAnswers
      };
    } catch (e) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* Depolama kapalıysa sessizce geç */
    }
  }

  var state = loadState();
  var searchQuery = '';
  var activeFilter = 'all';
  var searchTimer = null;
  var quizOnlyWrong = false;
  var cardIdx = 0;
  var cardFlipped = false;
  var cardOnlyAgain = false;
  var cardOrder = [];

  function ensureActiveTopic() {
    var list = DATA[state.course] || [];
    if (!list.length) return null;
    var cur = state.activeTopic[state.course];
    var found = list.some(function (t) { return t.id === cur; });
    if (!found) {
      state.activeTopic[state.course] = list[0].id;
    }
    return state.activeTopic[state.course];
  }

  function buildTopicSearchText(topic) {
    var parts = [topic.title, topic.pageBadge, topic.summary || ''];
    for (var p = topic.pageStart; p <= topic.pageEnd; p++) {
      parts.push('s. ' + p, 's.' + p, String(p));
    }
    (topic.blocks || []).forEach(function (b) {
      if (b.title) parts.push(b.title);
      if (b.html) parts.push(b.html.replace(/<[^>]+>/g, ' '));
      if (b.code) parts.push(b.code);
      if (b.note) parts.push(b.note);
      if (Array.isArray(b.items)) {
        b.items.forEach(function (it) {
          parts.push(typeof it === 'string' ? it.replace(/<[^>]+>/g, ' ') : ((it.q || '') + ' ' + (it.answer || '') + ' ' + (it.explanation || '')));
        });
      }
      if (Array.isArray(b.rows)) {
        b.rows.forEach(function (r) { parts.push(r.join(' ')); });
      }
    });
    return parts.join(' ').toLowerCase();
  }

  var searchCache = {};
  ['css', 'js'].forEach(function (c) {
    (DATA[c] || []).forEach(function (t) {
      searchCache[t.id] = buildTopicSearchText(t);
    });
  });

  function hasExamNote(topic) {
    return (topic.blocks || []).some(function (b) { return b.type === 'examNote'; });
  }

  function getFilteredTopics() {
    var list = DATA[state.course] || [];
    var q = searchQuery.trim().toLowerCase();
    return list.filter(function (t) {
      if (activeFilter === 'pending' && state.completed[t.id]) return false;
      if (activeFilter === 'exam' && !hasExamNote(t)) return false;
      if (q && searchCache[t.id].indexOf(q) === -1) return false;
      return true;
    });
  }

  function updateProgressUI() {
    var allTopics = (DATA.css || []).concat(DATA.js || []);
    var allDone = allTopics.filter(function (t) { return !!state.completed[t.id]; }).length;
    var allPct = allTopics.length ? Math.round((allDone / allTopics.length) * 100) : 0;
    dom.topProgressText.textContent = allDone + ' / ' + allTopics.length;
    dom.topProgressBar.style.width = allPct + '%';

    var cList = DATA[state.course] || [];
    var cDone = cList.filter(function (t) { return !!state.completed[t.id]; }).length;
    var cPct = cList.length ? Math.round((cDone / cList.length) * 100) : 0;
    dom.courseProgressLabel.textContent = (state.course === 'css' ? 'CSS' : 'JavaScript') + ' İlerlemesi (' + cDone + '/' + cList.length + ')';
    dom.courseProgressPct.textContent = cPct + '%';
    dom.courseProgressBar.style.width = cPct + '%';
  }

  function renderSidebar() {
    var filtered = getFilteredTopics();
    var activeId = ensureActiveTopic();
    var frag = document.createDocumentFragment();

    if (searchQuery.trim() || activeFilter !== 'all') {
      dom.searchMeta.hidden = false;
      dom.searchMeta.textContent = filtered.length + ' konu eşleşti';
    } else {
      dom.searchMeta.hidden = true;
    }

    if (!filtered.length) {
      var empty = document.createElement('div');
      empty.className = 'search-meta';
      empty.style.padding = '12px';
      empty.textContent = 'Arama veya filtreyle eşleşen konu bulunamadı.';
      frag.appendChild(empty);
    } else {
      filtered.forEach(function (topic) {
        var row = document.createElement('div');
        var isDone = !!state.completed[topic.id];
        row.className = 'nav-item' +
          (topic.id === activeId && state.mode === 'study' ? ' is-active' : '') +
          (isDone ? ' is-done' : '');

        var chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.className = 'nav-check';
        chk.checked = isDone;
        chk.setAttribute('aria-label', topic.title + ' tamamlandı');
        chk.addEventListener('change', function (e) {
          e.stopPropagation();
          state.completed[topic.id] = chk.checked;
          saveState();
          updateProgressUI();
          renderSidebar();
          if (state.mode === 'study' && state.activeTopic[state.course] === topic.id) {
            syncHeaderCompleteBtn(topic.id);
          }
        });

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-link-btn';
        btn.innerHTML = '<span class="nav-title">' + HL.escapeHtml(topic.title) + '</span>' +
          '<span class="nav-badge">' + HL.escapeHtml(topic.pageBadge) + '</span>';
        btn.addEventListener('click', function () {
          state.mode = 'study';
          state.activeTopic[state.course] = topic.id;
          saveState();
          closeMobileMenu();
          syncShellTabs();
          renderSidebar();
          renderMain();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        row.appendChild(chk);
        row.appendChild(btn);
        frag.appendChild(row);
      });
    }

    dom.topicNav.innerHTML = '';
    dom.topicNav.appendChild(frag);
  }

  function syncHeaderCompleteBtn(topicId) {
    var btn = document.getElementById('topicCompleteBtn');
    if (!btn) return;
    var done = !!state.completed[topicId];
    btn.classList.toggle('is-done', done);
    btn.textContent = done ? '✓ Tamamlandı' : '○ Tamamlandı İşaretle';
  }

  function syncShellTabs() {
    document.body.classList.toggle('course-css', state.course === 'css');
    document.body.classList.toggle('course-js', state.course === 'js');
    dom.tabCss.classList.toggle('is-active', state.course === 'css');
    dom.tabJs.classList.toggle('is-active', state.course === 'js');

    [
      [dom.modeStudy, 'study'],
      [dom.modeQuiz, 'quiz'],
      [dom.modeCards, 'cards']
    ].forEach(function (pair) {
      var active = state.mode === pair[1];
      pair[0].classList.toggle('is-active', active);
      pair[0].setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function copyText(text, btn) {
    function markOk() {
      var old = btn.textContent;
      btn.textContent = 'Kopyalandı ✓';
      btn.classList.add('is-ok');
      setTimeout(function () {
        btn.textContent = old;
        btn.classList.remove('is-ok');
      }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markOk).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); markOk(); } catch (e) { btn.textContent = 'Kopyalanamadı'; }
      document.body.removeChild(ta);
    }
  }

  function renderBlock(block) {
    var card = document.createElement('section');
    card.className = 'block-card';

    if (block.type === 'text') {
      if (block.title) {
        var h = document.createElement('div');
        h.className = 'block-head';
        h.innerHTML = '<h2 class="block-title">' + HL.escapeHtml(block.title) + '</h2>' +
          (block.page ? '<span class="mini-page-tag">' + HL.escapeHtml(block.page) + '</span>' : '');
        card.appendChild(h);
      }
      var body = document.createElement('div');
      body.innerHTML = block.html;
      card.appendChild(body);
      return card;
    }

    if (block.type === 'table') {
      if (block.title) {
        var th = document.createElement('div');
        th.className = 'block-head';
        th.innerHTML = '<h2 class="block-title">' + HL.escapeHtml(block.title) + '</h2>' +
          (block.page ? '<span class="mini-page-tag">' + HL.escapeHtml(block.page) + '</span>' : '');
        card.appendChild(th);
      }
      var wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      var tbl = document.createElement('table');
      var thead = '<thead><tr>' + block.headers.map(function (c) { return '<th>' + HL.escapeHtml(c) + '</th>'; }).join('') + '</tr></thead>';
      var tbody = '<tbody>' + block.rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + HL.escapeHtml(c) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody>';
      tbl.innerHTML = thead + tbody;
      wrap.appendChild(tbl);
      card.appendChild(wrap);
      return card;
    }

    if (block.type === 'code') {
      card.classList.add('code-card');
      var head = document.createElement('div');
      head.className = 'code-head';
      var left = document.createElement('div');
      left.className = 'code-head-left';
      left.innerHTML = '<span class="lang-pill">' + HL.escapeHtml(block.lang || 'code') + '</span>' +
        '<strong>' + HL.escapeHtml(block.title || 'Kod Örneği') + '</strong>' +
        (block.page ? '<span class="mini-page-tag">' + HL.escapeHtml(block.page) + '</span>' : '');

      var actions = document.createElement('div');
      actions.className = 'code-actions';

      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'code-btn';
      copyBtn.textContent = 'Kodu Kopyala';
      copyBtn.addEventListener('click', function () { copyText(block.code, copyBtn); });
      actions.appendChild(copyBtn);

      var hasOut = !!(block.outputHtml || block.outputText);
      var outBox = null;
      if (hasOut) {
        var outBtn = document.createElement('button');
        outBtn.type = 'button';
        outBtn.className = 'code-btn';
        outBtn.textContent = 'Çıktıyı Göster';
        outBtn.setAttribute('aria-expanded', 'false');
        outBtn.addEventListener('click', function () {
          var show = outBox.hidden;
          outBox.hidden = !show;
          outBtn.textContent = show ? 'Çıktıyı Gizle' : 'Çıktıyı Göster';
          outBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
        });
        actions.appendChild(outBtn);
      }

      head.appendChild(left);
      head.appendChild(actions);
      card.appendChild(head);

      var pre = document.createElement('pre');
      pre.className = 'code-pre';
      pre.innerHTML = '<code>' + HL.highlight(block.code, block.lang) + '</code>';
      card.appendChild(pre);

      if (hasOut) {
        outBox = document.createElement('div');
        outBox.className = 'code-output';
        outBox.hidden = true;
        outBox.innerHTML = '<div class="code-output-label">Örnek Çıktı</div>' +
          (block.outputHtml ? block.outputHtml : '<div>' + HL.escapeHtml(block.outputText) + '</div>');
        card.appendChild(outBox);
      }

      if (block.note) {
        var note = document.createElement('div');
        note.className = 'code-note';
        note.textContent = block.note;
        card.appendChild(note);
      }
      return card;
    }

    if (block.type === 'examNote') {
      card.classList.add('exam-note');
      if (block.level === 'danger') card.classList.add('level-danger');
      if (block.level === 'tip') card.classList.add('level-tip');
      var eh = document.createElement('div');
      eh.className = 'block-head';
      eh.innerHTML = '<h2 class="block-title">⚠ ' + HL.escapeHtml(block.title || 'Sınav Notu / Dikkat') + '</h2>' +
        (block.page ? '<span class="mini-page-tag">' + HL.escapeHtml(block.page) + '</span>' : '');
      card.appendChild(eh);
      var ul = document.createElement('ul');
      (block.items || []).forEach(function (it) {
        var li = document.createElement('li');
        li.innerHTML = it;
        ul.appendChild(li);
      });
      card.appendChild(ul);
      return card;
    }

    if (block.type === 'playground') {
      card.classList.add('pg-card');
      var ph = document.createElement('div');
      ph.className = 'block-head';
      ph.innerHTML = '<h2 class="block-title">' + HL.escapeHtml(block.title) + '</h2>' +
        (block.page ? '<span class="mini-page-tag">' + HL.escapeHtml(block.page) + '</span>' : '');
      card.appendChild(ph);
      if (block.description) {
        var pd = document.createElement('p');
        pd.className = 'pg-desc';
        pd.textContent = block.description;
        card.appendChild(pd);
      }
      var mount = document.createElement('div');
      card.appendChild(mount);
      PG.mount(block.id, mount);
      return card;
    }

    if (block.type === 'exercises') {
      var exh = document.createElement('div');
      exh.className = 'block-head';
      exh.innerHTML = '<h2 class="block-title">' + HL.escapeHtml(block.title || 'Slayt Egzersizleri') + '</h2>' +
        (block.page ? '<span class="mini-page-tag">' + HL.escapeHtml(block.page) + '</span>' : '');
      card.appendChild(exh);
      (block.items || []).forEach(function (item, i) {
        var row = document.createElement('div');
        row.className = 'ex-item';
        var q = document.createElement('div');
        q.className = 'ex-q';
        q.innerHTML = '<strong>' + (i + 1) + '.</strong> ' + HL.escapeHtml(item.q) +
          (item.page ? '<span class="mini-page-tag">' + HL.escapeHtml(item.page) + '</span>' : '');
        var ans = document.createElement('div');
        ans.className = 'ex-answer';
        ans.hidden = true;
        var lang = state.course === 'css' ? (item.answer.indexOf('<') === 0 ? 'html' : 'css') : 'js';
        ans.innerHTML = '<pre><code>' + HL.highlight(item.answer, lang) + '</code></pre>' +
          '<div class="ex-exp">' + HL.escapeHtml(item.explanation || '') + '</div>';

        var toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'code-btn';
        toggle.textContent = 'Cevabı Göster';
        toggle.setAttribute('aria-expanded', 'false');
        toggle.addEventListener('click', function () {
          var show = ans.hidden;
          ans.hidden = !show;
          toggle.textContent = show ? 'Cevabı Gizle' : 'Cevabı Göster';
          toggle.setAttribute('aria-expanded', show ? 'true' : 'false');
        });

        row.appendChild(q);
        row.appendChild(toggle);
        row.appendChild(ans);
        card.appendChild(row);
      });
      return card;
    }

    return card;
  }

  function renderStudyView() {
    var list = DATA[state.course] || [];
    var activeId = ensureActiveTopic();
    var idx = list.findIndex(function (t) { return t.id === activeId; });
    var topic = list[idx];
    var frag = document.createDocumentFragment();

    if (!topic) {
      var e = document.createElement('div');
      e.className = 'empty-state';
      e.textContent = 'Gösterilecek konu bulunamadı.';
      frag.appendChild(e);
      dom.contentInner.innerHTML = '';
      dom.contentInner.appendChild(frag);
      return;
    }

    var hdr = document.createElement('header');
    hdr.className = 'topic-header';
    var metaRow = document.createElement('div');
    metaRow.className = 'topic-meta-row';
    var badge = document.createElement('span');
    badge.className = 'page-badge';
    badge.textContent = topic.pageBadge;
    var doneBtn = document.createElement('button');
    doneBtn.id = 'topicCompleteBtn';
    doneBtn.type = 'button';
    doneBtn.className = 'complete-toggle-btn' + (state.completed[topic.id] ? ' is-done' : '');
    doneBtn.textContent = state.completed[topic.id] ? '✓ Tamamlandı' : '○ Tamamlandı İşaretle';
    doneBtn.addEventListener('click', function () {
      state.completed[topic.id] = !state.completed[topic.id];
      saveState();
      syncHeaderCompleteBtn(topic.id);
      updateProgressUI();
      renderSidebar();
    });
    metaRow.appendChild(badge);
    metaRow.appendChild(doneBtn);

    var h1 = document.createElement('h1');
    h1.className = 'topic-title';
    h1.textContent = topic.title;
    var sum = document.createElement('p');
    sum.className = 'topic-summary';
    sum.textContent = topic.summary;

    hdr.appendChild(metaRow);
    hdr.appendChild(h1);
    hdr.appendChild(sum);
    frag.appendChild(hdr);

    (topic.blocks || []).forEach(function (b) {
      frag.appendChild(renderBlock(b));
    });

    var nav = document.createElement('nav');
    nav.className = 'topic-footer-nav';
    nav.setAttribute('aria-label', 'Konular arası geçiş');

    var prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'pager-btn';
    if (idx > 0) {
      prevBtn.innerHTML = '<span class="pager-label">← Önceki Konu</span><span class="pager-title">' + HL.escapeHtml(list[idx - 1].title) + '</span>';
      prevBtn.addEventListener('click', function () {
        state.activeTopic[state.course] = list[idx - 1].id;
        saveState();
        renderSidebar();
        renderStudyView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      prevBtn.disabled = true;
      prevBtn.innerHTML = '<span class="pager-label">← İlk Konu</span><span class="pager-title">' + (state.course === 'css' ? 'CSS Başlangıcı' : 'JavaScript Başlangıcı') + '</span>';
    }

    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'pager-btn is-next';
    if (idx < list.length - 1) {
      nextBtn.innerHTML = '<span class="pager-label">Sonraki Konu →</span><span class="pager-title">' + HL.escapeHtml(list[idx + 1].title) + '</span>';
      nextBtn.addEventListener('click', function () {
        state.activeTopic[state.course] = list[idx + 1].id;
        saveState();
        renderSidebar();
        renderStudyView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      nextBtn.innerHTML = '<span class="pager-label">Sonraki Adım →</span><span class="pager-title">Pekiştirme Testine Geç</span>';
      nextBtn.addEventListener('click', function () {
        state.mode = 'quiz';
        saveState();
        syncShellTabs();
        renderSidebar();
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    frag.appendChild(nav);

    dom.contentInner.innerHTML = '';
    dom.contentInner.appendChild(frag);
  }

  function renderQuizView() {
    var c = state.course;
    var items = DATA.quizzes[c] || [];
    if (!state.quizAnswers[c]) state.quizAnswers[c] = {};
    var ansMap = state.quizAnswers[c];

    var correct = 0;
    var wrong = 0;
    items.forEach(function (q) {
      if (typeof ansMap[q.id] === 'number') {
        if (ansMap[q.id] === q.correctIndex) correct++;
        else wrong++;
      }
    });

    var visible = quizOnlyWrong
      ? items.filter(function (q) { return typeof ansMap[q.id] === 'number' && ansMap[q.id] !== q.correctIndex; })
      : items;

    var frag = document.createDocumentFragment();
    var head = document.createElement('div');
    head.className = 'practice-header';
    var left = document.createElement('div');
    left.innerHTML = '<h1>' + (c === 'css' ? 'CSS' : 'JavaScript') + ' Pekiştirme Testi</h1>' +
      '<p class="practice-sub">' + (c === 'css' ? '2_CSS_15_11_2024.pdf (s. 1–131)' : '3_Js_15_12_2025.pdf (s. 1–45)') + ' slaytlarından ' + items.length + ' soru</p>';

    var stats = document.createElement('div');
    stats.className = 'quiz-stats';
    stats.innerHTML = '<span class="stat-pill is-ok">Doğru: ' + correct + '</span>' +
      '<span class="stat-pill is-bad">Yanlış: ' + wrong + '</span>' +
      '<span class="stat-pill">Kalan: ' + (items.length - correct - wrong) + '</span>';

    var wrongBtn = document.createElement('button');
    wrongBtn.type = 'button';
    wrongBtn.className = 'code-btn';
    wrongBtn.textContent = quizOnlyWrong ? 'Tüm Soruları Göster' : 'Sadece Yanlışlar';
    wrongBtn.addEventListener('click', function () {
      quizOnlyWrong = !quizOnlyWrong;
      renderQuizView();
    });

    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'code-btn';
    resetBtn.textContent = 'Testi Sıfırla';
    resetBtn.addEventListener('click', function () {
      state.quizAnswers[c] = {};
      quizOnlyWrong = false;
      saveState();
      renderQuizView();
    });

    stats.appendChild(wrongBtn);
    stats.appendChild(resetBtn);
    head.appendChild(left);
    head.appendChild(stats);
    frag.appendChild(head);

    if (!visible.length) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Yanlış cevaplanan soru yok.';
      frag.appendChild(empty);
    } else {
      visible.forEach(function (q, idx) {
        var card = document.createElement('article');
        card.className = 'quiz-card';
        card.innerHTML = '<div class="quiz-q-head"><span class="quiz-num">Soru ' + (idx + 1) + '</span><span class="page-badge">' + HL.escapeHtml(q.pageBadge) + '</span></div>' +
          '<h2 class="quiz-q">' + HL.escapeHtml(q.question) + '</h2>';

        var chosen = ansMap[q.id];
        var answered = typeof chosen === 'number';
        var opts = document.createElement('div');
        opts.className = 'quiz-options';

        q.options.forEach(function (optText, oi) {
          var ob = document.createElement('button');
          ob.type = 'button';
          ob.className = 'quiz-opt';
          ob.textContent = String.fromCharCode(65 + oi) + ') ' + optText;
          if (answered) {
            ob.disabled = true;
            if (oi === q.correctIndex) ob.classList.add('is-correct');
            else if (oi === chosen) ob.classList.add('is-wrong');
          } else {
            ob.addEventListener('click', function () {
              ansMap[q.id] = oi;
              saveState();
              renderQuizView();
            });
          }
          opts.appendChild(ob);
        });
        card.appendChild(opts);

        if (answered) {
          var exp = document.createElement('div');
          exp.className = 'quiz-exp';
          exp.innerHTML = '<strong>' + (chosen === q.correctIndex ? '✓ Doğru!' : '✗ Yanlış.') + '</strong> ' + HL.escapeHtml(q.explanation);
          card.appendChild(exp);
        }
        frag.appendChild(card);
      });
    }

    dom.contentInner.innerHTML = '';
    dom.contentInner.appendChild(frag);
  }

  function getActiveCards() {
    var all = DATA.flashcards[state.course] || [];
    if (!cardOrder.length || cardOrder.length !== all.length || cardOrder[0].courseCheck !== state.course) {
      cardOrder = all.map(function (c, i) { return { idx: i, courseCheck: state.course }; });
    }
    var ordered = cardOrder.map(function (o) { return all[o.idx]; });
    if (cardOnlyAgain) {
      ordered = ordered.filter(function (c) { return state.cardStatus[c.id] === 'again'; });
    }
    return ordered;
  }

  function renderCardsView() {
    var all = DATA.flashcards[state.course] || [];
    var knownCount = all.filter(function (c) { return state.cardStatus[c.id] === 'know'; }).length;
    var againCount = all.filter(function (c) { return state.cardStatus[c.id] === 'again'; }).length;
    var cards = getActiveCards();
    if (cardIdx >= cards.length) cardIdx = 0;

    var frag = document.createDocumentFragment();
    var head = document.createElement('div');
    head.className = 'practice-header';
    head.innerHTML = '<div><h1>' + (state.course === 'css' ? 'CSS' : 'JavaScript') + ' Bilgi Kartları</h1>' +
      '<p class="practice-sub">Kartı çevirmek için tıklayın veya Boşluk tuşuna basın. Gezinme: ← / →</p></div>';
    var stats = document.createElement('div');
    stats.className = 'quiz-stats';
    stats.innerHTML = '<span class="stat-pill is-ok">Biliyorum: ' + knownCount + '</span>' +
      '<span class="stat-pill">Tekrar: ' + againCount + '</span>';

    var filterBtn = document.createElement('button');
    filterBtn.type = 'button';
    filterBtn.className = 'code-btn';
    filterBtn.textContent = cardOnlyAgain ? 'Tüm Kartlar' : 'Sadece Tekrar';
    filterBtn.addEventListener('click', function () {
      cardOnlyAgain = !cardOnlyAgain;
      cardIdx = 0;
      cardFlipped = false;
      renderCardsView();
    });

    var shufBtn = document.createElement('button');
    shufBtn.type = 'button';
    shufBtn.className = 'code-btn';
    shufBtn.textContent = 'Karıştır';
    shufBtn.addEventListener('click', function () {
      cardOrder = all.map(function (c, i) { return { idx: i, courseCheck: state.course }; });
      for (var i = cardOrder.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = cardOrder[i];
        cardOrder[i] = cardOrder[j];
        cardOrder[j] = tmp;
      }
      cardIdx = 0;
      cardFlipped = false;
      renderCardsView();
    });

    stats.appendChild(filterBtn);
    stats.appendChild(shufBtn);
    head.appendChild(stats);
    frag.appendChild(head);

    if (!cards.length) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Tekrar listesinde kart kalmadı!';
      frag.appendChild(empty);
    } else {
      var cur = cards[cardIdx];
      var stage = document.createElement('div');
      stage.className = 'flashcard-stage';
      var cardBtn = document.createElement('button');
      cardBtn.type = 'button';
      cardBtn.id = 'activeFlashcard';
      cardBtn.className = 'flashcard' + (cardFlipped ? ' is-flipped' : '');
      cardBtn.setAttribute('aria-label', 'Bilgi kartını çevir');
      cardBtn.innerHTML =
        '<div class="fc-face"><span class="page-badge">' + HL.escapeHtml(cur.pageBadge) + '</span>' +
        '<span class="fc-label">Soru (' + (cardIdx + 1) + ' / ' + cards.length + ')</span>' +
        '<div class="fc-text">' + HL.escapeHtml(cur.front) + '</div>' +
        '<span class="fc-hint">Cevabı görmek için tıkla</span></div>' +
        '<div class="fc-face fc-back"><span class="page-badge">' + HL.escapeHtml(cur.pageBadge) + '</span>' +
        '<span class="fc-label">Cevap</span>' +
        '<div class="fc-text">' + HL.escapeHtml(cur.back) + '</div></div>';
      cardBtn.addEventListener('click', function () {
        cardFlipped = !cardFlipped;
        cardBtn.classList.toggle('is-flipped', cardFlipped);
      });
      stage.appendChild(cardBtn);
      frag.appendChild(stage);

      var controls = document.createElement('div');
      controls.className = 'fc-controls';
      var prev = document.createElement('button');
      prev.type = 'button';
      prev.className = 'fc-btn';
      prev.textContent = '← Önceki';
      prev.addEventListener('click', function () {
        cardIdx = (cardIdx - 1 + cards.length) % cards.length;
        cardFlipped = false;
        renderCardsView();
      });

      var mid = document.createElement('div');
      mid.style.display = 'flex';
      mid.style.gap = '8px';
      var againBtn = document.createElement('button');
      againBtn.type = 'button';
      againBtn.className = 'fc-btn is-again';
      againBtn.textContent = 'Tekrar Et';
      againBtn.addEventListener('click', function () {
        state.cardStatus[cur.id] = 'again';
        saveState();
        cardIdx = (cardIdx + 1) % cards.length;
        cardFlipped = false;
        renderCardsView();
      });
      var knowBtn = document.createElement('button');
      knowBtn.type = 'button';
      knowBtn.className = 'fc-btn is-know';
      knowBtn.textContent = 'Biliyorum ✓';
      knowBtn.addEventListener('click', function () {
        state.cardStatus[cur.id] = 'know';
        saveState();
        if (!cardOnlyAgain) {
          cardIdx = (cardIdx + 1) % cards.length;
        }
        cardFlipped = false;
        renderCardsView();
      });
      mid.appendChild(againBtn);
      mid.appendChild(knowBtn);

      var next = document.createElement('button');
      next.type = 'button';
      next.className = 'fc-btn';
      next.textContent = 'Sonraki →';
      next.addEventListener('click', function () {
        cardIdx = (cardIdx + 1) % cards.length;
        cardFlipped = false;
        renderCardsView();
      });

      controls.appendChild(prev);
      controls.appendChild(mid);
      controls.appendChild(next);
      frag.appendChild(controls);
    }

    dom.contentInner.innerHTML = '';
    dom.contentInner.appendChild(frag);
  }

  function renderMain() {
    if (state.mode === 'study') renderStudyView();
    else if (state.mode === 'quiz') renderQuizView();
    else renderCardsView();
  }

  function closeMobileMenu() {
    document.body.classList.remove('mobile-menu-open');
    if (window.innerWidth <= 900) {
      dom.menuToggleBtn.setAttribute('aria-expanded', 'false');
    }
  }

  /* Olay Bağlantıları */
  dom.menuToggleBtn.addEventListener('click', function () {
    if (window.innerWidth <= 900) {
      var open = document.body.classList.toggle('mobile-menu-open');
      dom.menuToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    } else {
      var collapsed = document.body.classList.toggle('sidebar-collapsed');
      dom.menuToggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    }
  });
  dom.sidebarBackdrop.addEventListener('click', closeMobileMenu);

  [dom.tabCss, dom.tabJs].forEach(function (tab) {
    tab.addEventListener('click', function () {
      var nextCourse = tab.getAttribute('data-course');
      if (state.course === nextCourse) return;
      state.course = nextCourse;
      cardIdx = 0;
      cardFlipped = false;
      cardOrder = [];
      quizOnlyWrong = false;
      saveState();
      syncShellTabs();
      updateProgressUI();
      renderSidebar();
      renderMain();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  [dom.modeStudy, dom.modeQuiz, dom.modeCards].forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.mode = btn.getAttribute('data-mode');
      saveState();
      syncShellTabs();
      renderSidebar();
      renderMain();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  dom.searchInput.addEventListener('input', function () {
    dom.clearSearchBtn.hidden = !dom.searchInput.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      searchQuery = dom.searchInput.value;
      renderSidebar();
    }, 150);
  });
  dom.clearSearchBtn.addEventListener('click', function () {
    dom.searchInput.value = '';
    searchQuery = '';
    dom.clearSearchBtn.hidden = true;
    renderSidebar();
    dom.searchInput.focus();
  });

  document.querySelectorAll('.filter-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('.filter-chip').forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      activeFilter = chip.getAttribute('data-filter');
      renderSidebar();
    });
  });

  dom.resetProgressBtn.addEventListener('click', function () {
    if (!window.confirm('Tüm tamamlandı işaretleri, test cevapları ve kart durumları sıfırlansın mı?')) return;
    state.completed = {};
    state.cardStatus = {};
    state.quizAnswers = { css: {}, js: {} };
    saveState();
    updateProgressUI();
    renderSidebar();
    renderMain();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileMenu();
      return;
    }
    if (state.mode !== 'cards') return;
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    var cards = getActiveCards();
    if (!cards.length) return;
    if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (e.key === ' ' && e.target && e.target.id === 'activeFlashcard') return;
      e.preventDefault();
      cardFlipped = !cardFlipped;
      var fc = document.getElementById('activeFlashcard');
      if (fc) fc.classList.toggle('is-flipped', cardFlipped);
    } else if (e.key === 'ArrowRight') {
      cardIdx = (cardIdx + 1) % cards.length;
      cardFlipped = false;
      renderCardsView();
    } else if (e.key === 'ArrowLeft') {
      cardIdx = (cardIdx - 1 + cards.length) % cards.length;
      cardFlipped = false;
      renderCardsView();
    }
  });

  /* İlk Yükleme */
  if (window.innerWidth <= 900) {
    dom.menuToggleBtn.setAttribute('aria-expanded', 'false');
  }
  syncShellTabs();
  updateProgressUI();
  renderSidebar();
  renderMain();
})();

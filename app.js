(() => {
  'use strict';

  const STORAGE_KEY = 'ep_pdd_trainer_v1';
  const PASS_MIN_SCORE = 12; // >= 12 из 20 (допускается не более 8 ошибок)
  const MAX_EXAM_MISTAKES = 20 - PASS_MIN_SCORE;
  const EXAM_SECONDS = 20 * 60;

  const TOPIC_MAP = Object.fromEntries(window.EP_TOPICS.map(t => [t.id, t]));
  const GENERATED_QUESTIONS = window.EP_GENERATED_QUESTIONS || [];
  const ALL_QUESTIONS = window.EP_QUESTIONS.concat(GENERATED_QUESTIONS);
  const BASE_QUESTION_IDS = new Set(window.EP_QUESTIONS.map(q => q.id));
  const QUESTION_MAP = Object.fromEntries(ALL_QUESTIONS.map(q => [q.id, q]));
  const NOTE_MAP = Object.fromEntries((window.EP_NOTES || []).map(n => [n.id, n]));

  function getNoteForQuestion(qId) {
    const secId = window.EP_QUESTION_NOTE_MAP && window.EP_QUESTION_NOTE_MAP[qId];
    return secId ? NOTE_MAP[secId] : null;
  }

  // ==================== PERSISTENT STATE ====================
  function loadStore() {
    const defaults = {
      theme: 'light',
      shuffleOptions: true,
      instantFeedbackExam: true,
      randomTimer: true,
      // questionId -> { status: 'correct' | 'wrong', attempts: number }
      progress: {},
      bookmarks: [],
      // ticketId -> { bestScore, lastScore, passed, timeSec, date }
      tickets: {},
      // array of { score, total, passed, timeSec, date }
      randomHistory: [],
      // problemId -> { solved: boolean, attempts: number, variantsSolved: number }
      problemsSolved: {}
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            ...defaults,
            ...parsed,
            progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
            bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
            tickets: parsed.tickets && typeof parsed.tickets === 'object' ? parsed.tickets : {},
            randomHistory: Array.isArray(parsed.randomHistory) ? parsed.randomHistory : [],
            problemsSolved: parsed.problemsSolved && typeof parsed.problemsSolved === 'object' ? parsed.problemsSolved : {}
          };
        }
      }
    } catch (_) {}
    return defaults;
  }

  let store = loadStore();
  if (!store.problemsSolved) store.problemsSolved = {};
  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  // ==================== APP RUNTIME STATE ====================
  let activeTab = 'home'; // 'home' | 'training' | 'tickets' | 'random' | 'problems'
  let session = null; // active quiz session or null
  let timerHandle = null;
  let activeProblemId = null;
  const problemVariants = {};
  const problemInputs = {};
  const problemCheckState = {};
  const problemShowSteps = {};

  // ==================== HELPERS ====================
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getTopicIconSvg(name) {
    const icons = {
      atom: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"/></svg>',
      zap: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      diode: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="12" x2="22" y2="12"/><polygon points="8 7 8 17 16 12" fill="currentColor" fill-opacity="0.15"/><line x1="16" y1="7" x2="16" y2="17"/></svg>',
      cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
      circuit: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12H12l4.8-5M12 12l4.8 5"/></svg>',
      layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>'
    };
    return icons[name] || icons.cpu;
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', store.theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.innerHTML = store.theme === 'dark'
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
  }

  function clearTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function isCorrectSelection(item, selected) {
    if (item.q.multi) {
      const sel = (selected || []).slice().sort((a, b) => a - b);
      const corr = item.correctMapped.slice().sort((a, b) => a - b);
      return sel.length === corr.length && sel.every((v, i) => v === corr[i]);
    }
    return selected === item.correctMapped;
  }

  function buildSessionItem(q, shouldShuffle) {
    const indices = q.options.map((_, i) => i);
    const order = shouldShuffle ? shuffleArray(indices) : indices;
    const options = order.map(i => q.options[i]);
    let correctMapped;
    if (q.multi) {
      correctMapped = q.correct.map(origIdx => order.indexOf(origIdx)).sort((a, b) => a - b);
    } else {
      correctMapped = order.indexOf(q.correct);
    }
    return {
      q,
      options,
      correctMapped,
      selected: q.multi ? [] : null,
      submitted: false,
      isCorrect: null
    };
  }

  function startSession({ mode, title, subtitle, questions, ticketId = null, timed = false, instantFeedback = true }) {
    clearTimer();
    const shouldShuffle = store.shuffleOptions;
    session = {
      mode, // 'training' | 'ticket' | 'random'
      title,
      subtitle,
      ticketId,
      timed,
      instantFeedback,
      items: questions.map(q => buildSessionItem(q, shouldShuffle)),
      index: 0,
      finished: false,
      reviewFilter: 'mistakes', // 'mistakes' | 'all'
      startedAt: Date.now(),
      remainingSec: timed ? EXAM_SECONDS : 0,
      elapsedSec: 0
    };

    if (timed) {
      timerHandle = setInterval(() => {
        if (!session || session.finished) {
          clearTimer();
          return;
        }
        session.remainingSec -= 1;
        session.elapsedSec += 1;
        const timerEl = document.getElementById('quizTimerValue');
        const pillEl = document.getElementById('quizTimerPill');
        if (timerEl) timerEl.textContent = formatTime(session.remainingSec);
        if (pillEl) {
          pillEl.classList.toggle('warn', session.remainingSec <= 180 && session.remainingSec > 60);
          pillEl.classList.toggle('danger', session.remainingSec <= 60);
        }
        if (session.remainingSec <= 0) {
          finishSession(true);
        }
      }, 1000);
    }

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function finishSession(byTimeout = false) {
    if (!session || session.finished) return;
    clearTimer();
    session.finished = true;
    session.byTimeout = byTimeout;
    session.elapsedSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));

    let correctCount = 0;
    session.items.forEach(item => {
      if (!item.submitted) {
        const hasChoice = item.q.multi ? item.selected.length > 0 : item.selected !== null;
        item.submitted = true;
        item.isCorrect = hasChoice ? isCorrectSelection(item, item.selected) : false;
        if (hasChoice) {
          recordProgress(item.q.id, item.isCorrect);
        }
      }
      if (item.isCorrect) correctCount += 1;
    });

    const total = session.items.length;
    const passed = total === 20 ? correctCount >= PASS_MIN_SCORE : correctCount / total >= 0.6;

    if (session.mode === 'ticket' && session.ticketId) {
      const prev = store.tickets[session.ticketId];
      store.tickets[session.ticketId] = {
        bestScore: prev ? Math.max(prev.bestScore, correctCount) : correctCount,
        lastScore: correctCount,
        passed: (prev && prev.passed) || passed,
        lastPassed: passed,
        timeSec: session.elapsedSec,
        date: new Date().toLocaleDateString('ru-RU')
      };
      saveStore();
    } else if (session.mode === 'random') {
      store.randomHistory.unshift({
        score: correctCount,
        total,
        passed,
        timeSec: session.elapsedSec,
        date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
      });
      store.randomHistory = store.randomHistory.slice(0, 8);
      saveStore();
    }

    if (correctCount === total) {
      session.reviewFilter = 'all';
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function recordProgress(qId, ok) {
    const prev = store.progress[qId] || { attempts: 0 };
    store.progress[qId] = {
      status: ok ? 'correct' : 'wrong',
      attempts: prev.attempts + 1
    };
    saveStore();
  }

  function toggleBookmark(qId) {
    const idx = store.bookmarks.indexOf(qId);
    if (idx >= 0) store.bookmarks.splice(idx, 1);
    else store.bookmarks.push(qId);
    saveStore();
    render();
  }

  // ==================== RENDERING ====================
  const TRAINER_TABS = new Set(['training', 'tickets', 'random', 'problems']);

  function setActiveTab(tab) {
    clearTimer();
    session = null;
    activeProblemId = null;
    activeTab = tab;
    try {
      const nextHash = tab === 'home' ? '' : `#${tab}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, '', nextHash || window.location.pathname);
      }
    } catch (_) {}
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateNavTabs() {
    document.querySelectorAll('.mode-tab[data-tab]').forEach(btn => {
      const tab = btn.dataset.tab;
      const isActive = tab === 'home'
        ? activeTab === 'home'
        : (tab === 'training' && TRAINER_TABS.has(activeTab));
      btn.classList.toggle('active', isActive);
    });
  }

  function renderTrainerSubnav() {
    const items = [
      { id: 'training', label: 'Темы (140)' },
      { id: 'tickets', label: 'Билеты (12)' },
      { id: 'random', label: 'Случайные 20' },
      { id: 'problems', label: 'Задачи (5)' }
    ];
    return `
      <nav class="trainer-subnav" aria-label="Режимы тренажёра">
        ${items.map(it => `
          <button type="button" class="trainer-subtab${activeTab === it.id ? ' active' : ''}" data-subtab="${it.id}">
            ${it.label}
          </button>
        `).join('')}
      </nav>
    `;
  }

  function bindTrainerSubnavEvents() {
    document.querySelectorAll('.trainer-subtab[data-subtab]').forEach(btn => {
      btn.addEventListener('click', () => setActiveTab(btn.dataset.subtab));
    });
  }

  function render() {
    updateNavTabs();
    const main = document.getElementById('main');
    if (session) {
      main.innerHTML = session.finished ? renderResultView() : renderQuizView();
      bindQuizEvents();
      return;
    }

    if (activeTab === 'home') {
      main.innerHTML = renderHome();
      bindHomeEvents();
      return;
    }

    const subnav = activeProblemId ? '' : renderTrainerSubnav();
    if (activeTab === 'training') {
      main.innerHTML = subnav + renderTrainingHome();
      bindTrainerSubnavEvents();
      bindTrainingHomeEvents();
    } else if (activeTab === 'tickets') {
      main.innerHTML = subnav + renderTicketsHome();
      bindTrainerSubnavEvents();
      bindTicketsHomeEvents();
    } else if (activeTab === 'problems') {
      main.innerHTML = subnav + (activeProblemId ? renderProblemDetail(activeProblemId) : renderProblemsHome());
      bindTrainerSubnavEvents();
      bindProblemsEvents();
    } else {
      main.innerHTML = subnav + renderRandomHome();
      bindTrainerSubnavEvents();
      bindRandomHomeEvents();
    }
  }

  // -------------------- MODE 0: MAIN HOME PAGE --------------------
  function renderHome() {
    const total = window.EP_QUESTIONS.length;
    const baseEntries = Object.entries(store.progress)
      .filter(([id]) => BASE_QUESTION_IDS.has(Number(id)))
      .map(([, val]) => val);
    const solvedCorrect = baseEntries.filter(e => e.status === 'correct').length;
    const solvedTotal = baseEntries.length;
    const accuracy = solvedTotal > 0 ? Math.round((solvedCorrect / solvedTotal) * 100) : 0;
    const mistakesIds = Object.keys(store.progress).map(Number).filter(id => store.progress[id].status === 'wrong' && QUESTION_MAP[id]);
    const passedTickets = window.EP_TICKETS.filter(t => store.tickets[t.id]?.passed).length;
    const problemsCount = (window.EP_PROBLEMS || []).length;
    const solvedProblems = (window.EP_PROBLEMS || []).filter(p => store.problemsSolved[p.id]?.solved).length;

    return `
      <section class="hub-hero">
        <div class="hub-hero-text">
          <span class="hub-kicker">Электронные приборы • БГУИР</span>
          <h1 class="hub-title">Подготовка к зачёту по ЭП</h1>
          <p class="hub-lead">Разбор реальных билетов с картинками, полный учебник с графиками и УГО, тренажёр по 140+80 вопросам и расчётные задачи.</p>
        </div>
        <div class="hub-hero-cta">
          <a class="btn btn-primary" href="tickets.html">Открыть разбор билетов →</a>
          <button class="btn" type="button" data-go-tab="training">Начать тренировку</button>
        </div>
      </section>

      <div class="stats-strip hub-stats">
        <div class="stat-card">
          <span class="stat-label">База изучена</span>
          <span class="stat-value ok">${solvedCorrect} / ${total}</span>
          <span class="stat-hint">${Math.round((solvedCorrect / total) * 100)}% вопросов</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Точность</span>
          <span class="stat-value">${solvedTotal ? accuracy + '%' : '—'}</span>
          <span class="stat-hint">Отвечено: ${solvedTotal}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Билеты сданы</span>
          <span class="stat-value">${passedTickets} / ${window.EP_TICKETS.length}</span>
          <span class="stat-hint">Зачёт от ${PASS_MIN_SCORE}/20</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Задачи решены</span>
          <span class="stat-value">${solvedProblems} / ${problemsCount}</span>
          <span class="stat-hint">По конспекту лекций</span>
        </div>
      </div>

      ${(mistakesIds.length || store.bookmarks.length) ? `
        <div class="hub-quick-bar">
          ${mistakesIds.length ? `<button class="btn btn-sm" id="homeMistakesBtn" type="button">Разобрать ошибки (${mistakesIds.length})</button>` : ''}
          ${store.bookmarks.length ? `<button class="btn btn-sm" id="homeBookmarksBtn" type="button">Повторить избранное (${store.bookmarks.length})</button>` : ''}
          <button class="btn btn-sm" id="homeNotesBtn" type="button">Быстрый конспект</button>
        </div>
      ` : ''}

      <div class="hub-grid">
        <a class="hub-card hub-card-featured" href="tickets.html">
          <div class="hub-card-top">
            <span class="hub-card-icon primary" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </span>
            <span class="hub-card-badge primary">3 билета • 71 вопрос</span>
          </div>
          <h2>Разбор реальных билетов</h2>
          <p>Все 3 реальных билета (фото гр. 450504 и 2 теста PDF) со схемами, 16 похожих вопросов и выжимка всей теории.</p>
          <span class="hub-card-cta">Открыть разбор →</span>
        </a>

        <a class="hub-card" href="theory.html">
          <div class="hub-card-top">
            <span class="hub-card-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </span>
            <span class="hub-card-badge">12 частей + УГО</span>
          </div>
          <h2>Полный учебник теории</h2>
          <p>Физика ПП, p–n-переход, диоды, ГОСТ-декодер, BJT, MOSFET, ОУ, графики ВАХ и справочник УГО.</p>
          <span class="hub-card-cta">Читать учебник →</span>
        </a>

        <button class="hub-card" type="button" data-go-tab="training">
          <div class="hub-card-top">
            <span class="hub-card-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </span>
            <span class="hub-card-badge">140 + 80 вопр.</span>
          </div>
          <h2>Тренировка по темам</h2>
          <p>6 тематических разделов, вопросы со схемами и сгенерированные задания по конспекту с разбором.</p>
          <span class="hub-card-cta">Перейти к темам →</span>
        </button>

        <button class="hub-card" type="button" data-go-tab="tickets">
          <div class="hub-card-top">
            <span class="hub-card-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/></svg>
            </span>
            <span class="hub-card-badge">12 билетов</span>
          </div>
          <h2>Экзаменационные билеты</h2>
          <p>Режим реального зачёта: 20 вопросов, таймер 20 минут и разбор ошибок после сдачи.</p>
          <span class="hub-card-cta">Выбрать билет →</span>
        </button>

        <button class="hub-card" type="button" data-go-tab="random">
          <div class="hub-card-top">
            <span class="hub-card-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>
            </span>
            <span class="hub-card-badge">20 вопросов</span>
          </div>
          <h2>Случайные 20</h2>
          <p>Быстрая проверка готовности по случайной выборке из всей базы с историей попыток.</p>
          <span class="hub-card-cta">Запустить тест →</span>
        </button>

        <button class="hub-card" type="button" data-go-tab="problems">
          <div class="hub-card-top">
            <span class="hub-card-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="16" y2="15"/></svg>
            </span>
            <span class="hub-card-badge">${problemsCount} задач</span>
          </div>
          <h2>Расчётные задачи</h2>
          <p>Стабилитрон и каскады ОЭ по β и по ВАХ: схемы, проверка чисел и генератор вариантов.</p>
          <span class="hub-card-cta">Решать задачи →</span>
        </button>
      </div>
    `;
  }

  function bindHomeEvents() {
    document.querySelectorAll('[data-go-tab]').forEach(btn => {
      btn.addEventListener('click', () => setActiveTab(btn.dataset.goTab));
    });
    document.getElementById('homeMistakesBtn')?.addEventListener('click', () => {
      const ids = Object.keys(store.progress).map(Number).filter(id => store.progress[id].status === 'wrong' && QUESTION_MAP[id]);
      if (!ids.length) return;
      startSession({
        mode: 'training',
        title: 'Работа над ошибками',
        subtitle: `Повтор ошибочных вопросов (${ids.length})`,
        questions: ids.map(id => QUESTION_MAP[id]),
        timed: false,
        instantFeedback: true
      });
    });
    document.getElementById('homeBookmarksBtn')?.addEventListener('click', () => {
      const qs = store.bookmarks.map(id => QUESTION_MAP[id]).filter(Boolean);
      if (!qs.length) return;
      startSession({
        mode: 'training',
        title: 'Избранные вопросы',
        subtitle: `Отмеченные вами вопросы (${qs.length})`,
        questions: qs,
        timed: false,
        instantFeedback: true
      });
    });
    document.getElementById('homeNotesBtn')?.addEventListener('click', () => openNotesModal(null));
  }

  // -------------------- MODE 1: TRAINING HOME --------------------
  function renderTrainingHome() {
    const total = window.EP_QUESTIONS.length;
    const baseEntries = Object.entries(store.progress)
      .filter(([id]) => BASE_QUESTION_IDS.has(Number(id)))
      .map(([, val]) => val);
    const solvedCorrect = baseEntries.filter(e => e.status === 'correct').length;
    const mistakesIds = Object.keys(store.progress).map(Number).filter(id => store.progress[id].status === 'wrong' && QUESTION_MAP[id]);
    const solvedTotal = baseEntries.length;
    const accuracy = solvedTotal > 0 ? Math.round((solvedCorrect / solvedTotal) * 100) : 0;
    const genSolvedCorrect = GENERATED_QUESTIONS.filter(q => store.progress[q.id]?.status === 'correct').length;

    const topicCards = window.EP_TOPICS.map(topic => {
      const qs = window.EP_QUESTIONS.filter(q => q.topic === topic.id);
      const okCount = qs.filter(q => store.progress[q.id]?.status === 'correct').length;
      const errCount = qs.filter(q => store.progress[q.id]?.status === 'wrong').length;
      const okPct = (okCount / qs.length) * 100;
      const errPct = (errCount / qs.length) * 100;
      const done = okCount + errCount;

      return `
        <button class="topic-card" data-topic="${topic.id}" type="button">
          <div class="topic-top">
            <span class="topic-icon" aria-hidden="true">${getTopicIconSvg(topic.icon)}</span>
            <span class="topic-badge">${qs.length} вопр.</span>
          </div>
          <h3>${esc(topic.title)}</h3>
          <p class="topic-desc">${esc(topic.description)}</p>
          <div class="progress-track" aria-label="Прогресс темы">
            <div class="progress-fill-ok" style="width:${okPct}%"></div>
            <div class="progress-fill-bad" style="width:${errPct}%"></div>
          </div>
          <div class="topic-foot">
            <span>Верно: ${okCount} из ${qs.length}${errCount ? ` • Ошибок: ${errCount}` : ''}</span>
            <span class="topic-cta">${done > 0 && done < qs.length ? 'Продолжить →' : 'Тренировать →'}</span>
          </div>
        </button>
      `;
    }).join('');

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Тренировка по темам</h1>
          <p class="section-subtitle">Все ${total} проверенных вопросов из PDF и фото СЭО, разбитые на 6 разделов с мгновенными пояснениями.</p>
        </div>
      </div>

      <div class="stats-strip">
        <div class="stat-card">
          <span class="stat-label">Изучено верно</span>
          <span class="stat-value ok">${solvedCorrect} / ${total}</span>
          <span class="stat-hint">${Math.round((solvedCorrect / total) * 100)}% всей базы</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Точность</span>
          <span class="stat-value">${solvedTotal ? accuracy + '%' : '—'}</span>
          <span class="stat-hint">Отвечено: ${solvedTotal}</span>
        </div>
        <button class="stat-card clickable" id="practiceMistakesBtn" type="button" ${mistakesIds.length ? '' : 'disabled'}>
          <span class="stat-label">Мои ошибки</span>
          <span class="stat-value ${mistakesIds.length ? 'bad' : ''}">${mistakesIds.length}</span>
          <span class="stat-hint">${mistakesIds.length ? 'Нажмите для разбора →' : 'Ошибок пока нет'}</span>
        </button>
        <button class="stat-card clickable" id="practiceBookmarksBtn" type="button" ${store.bookmarks.length ? '' : 'disabled'}>
          <span class="stat-label">Избранное</span>
          <span class="stat-value ${store.bookmarks.length ? 'warn' : ''}">${store.bookmarks.length}</span>
          <span class="stat-hint">${store.bookmarks.length ? 'Повторить отмеченные →' : 'Отмечайте сложные (F)'}</span>
        </button>
      </div>

      <div class="action-bar">
        <div class="action-group">
          <button class="btn btn-primary" id="startAllTrainingBtn" type="button">
            Пройти все ${total} вопросов подряд
          </button>
          <button class="btn" id="startVisualOnlyBtn" type="button">
            Только вопросы со схемами (22)
          </button>
          <button class="btn" id="openNotesFromHomeBtn" type="button">
            Конспект-шпаргалка
          </button>
          ${GENERATED_QUESTIONS.length ? `
            <button class="btn" id="startGeneratedBtn" type="button">
              Сгенерированные по конспекту (${genSolvedCorrect ? `${genSolvedCorrect}/` : ''}${GENERATED_QUESTIONS.length})
            </button>
          ` : ''}
        </div>
        <div class="action-group">
          <label class="chip-toggle">
            <input type="checkbox" id="shuffleOptToggle" ${store.shuffleOptions ? 'checked' : ''} />
            <span>Перемешивать ответы</span>
          </label>
          ${solvedTotal > 0 ? '<button class="btn btn-sm btn-danger-ghost" id="resetProgressBtn" type="button">Сбросить прогресс</button>' : ''}
        </div>
      </div>

      <div class="topics-grid">${topicCards}</div>
    `;
  }

  function bindTrainingHomeEvents() {
    document.querySelectorAll('.topic-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = TOPIC_MAP[btn.dataset.topic];
        const qs = window.EP_QUESTIONS.filter(q => q.topic === topic.id);
        startSession({
          mode: 'training',
          title: topic.title,
          subtitle: `Тренировка по теме • ${qs.length} вопросов`,
          questions: qs,
          timed: false,
          instantFeedback: true
        });
      });
    });

    document.getElementById('startAllTrainingBtn')?.addEventListener('click', () => {
      startSession({
        mode: 'training',
        title: 'Все вопросы (Марафон)',
        subtitle: `Полная база • ${window.EP_QUESTIONS.length} вопросов`,
        questions: window.EP_QUESTIONS.slice(),
        timed: false,
        instantFeedback: true
      });
    });

    document.getElementById('startVisualOnlyBtn')?.addEventListener('click', () => {
      const qs = window.EP_QUESTIONS.filter(q => q.diagram || q.optionsAreDiagrams);
      startSession({
        mode: 'training',
        title: 'Вопросы со схемами, УГО и графиками',
        subtitle: `Визуальная тренировка • ${qs.length} вопросов`,
        questions: qs,
        timed: false,
        instantFeedback: true
      });
    });

    document.getElementById('openNotesFromHomeBtn')?.addEventListener('click', () => {
      openNotesModal(null);
    });

    document.getElementById('startGeneratedBtn')?.addEventListener('click', () => {
      if (!GENERATED_QUESTIONS.length) return;
      startSession({
        mode: 'training',
        title: 'Сгенерированные вопросы по конспекту',
        subtitle: `По лекциям и фото конспектов • ${GENERATED_QUESTIONS.length} вопросов`,
        questions: GENERATED_QUESTIONS.slice(),
        timed: false,
        instantFeedback: true
      });
    });

    document.getElementById('practiceMistakesBtn')?.addEventListener('click', () => {
      const ids = Object.keys(store.progress).map(Number).filter(id => store.progress[id].status === 'wrong');
      if (!ids.length) return;
      startSession({
        mode: 'training',
        title: 'Работа над ошибками',
        subtitle: `Повторение • ${ids.length} вопр.`,
        questions: ids.map(id => QUESTION_MAP[id]).filter(Boolean),
        timed: false,
        instantFeedback: true
      });
    });

    document.getElementById('practiceBookmarksBtn')?.addEventListener('click', () => {
      if (!store.bookmarks.length) return;
      startSession({
        mode: 'training',
        title: 'Избранные вопросы',
        subtitle: `Закладки • ${store.bookmarks.length} вопр.`,
        questions: store.bookmarks.map(id => QUESTION_MAP[id]).filter(Boolean),
        timed: false,
        instantFeedback: true
      });
    });

    document.getElementById('shuffleOptToggle')?.addEventListener('change', e => {
      store.shuffleOptions = e.target.checked;
      saveStore();
    });

    document.getElementById('resetProgressBtn')?.addEventListener('click', () => {
      if (confirm('Сбросить статистику тренировок и результаты билетов?')) {
        store.progress = {};
        store.tickets = {};
        store.randomHistory = [];
        saveStore();
        render();
      }
    });
  }

  // -------------------- MODE 2: PDD TICKETS HOME --------------------
  function renderTicketsHome() {
    const passedCount = window.EP_TICKETS.filter(t => store.tickets[t.id]?.passed).length;

    const cards = window.EP_TICKETS.map(t => {
      const rec = store.tickets[t.id];
      const cls = rec ? (rec.passed ? 'passed' : 'failed') : '';
      const statusText = rec ? (rec.passed ? 'Сдан' : 'Не сдан') : 'Не решён';
      const statusCls = rec ? (rec.passed ? 'passed' : 'failed') : 'idle';
      const pct = rec ? (rec.bestScore / 20) * 100 : 0;

      return `
        <button class="ticket-card ${cls}" data-ticket="${t.id}" type="button">
          <div class="ticket-head">
            <span class="ticket-num">${esc(t.title)}</span>
            <span class="ticket-status ${statusCls}">${statusText}</span>
          </div>
          <div class="progress-track">
            <div class="${rec && !rec.passed ? 'progress-fill-bad' : 'progress-fill-ok'}" style="width:${pct}%"></div>
          </div>
          <div class="ticket-meta">
            <span>${rec ? `Лучший: ${rec.bestScore}/20` : '20 вопросов'}</span>
            <span>${rec ? formatTime(rec.timeSec) : '20:00'}</span>
          </div>
        </button>
      `;
    }).join('');

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Зачёт по билетам (ПДД-формат)</h1>
          <p class="section-subtitle">${window.EP_TICKETS.length} заготовленных билетов по 20 вопросов — все 140 вопросов базы распределены по билетам с балансом по темам.</p>
        </div>
      </div>

      <div class="tickets-banner">
        <div class="tickets-rules">
          <span class="rule-pill">Сдано: ${passedCount} из ${window.EP_TICKETS.length}</span>
          <span class="rule-pill">20 вопросов</span>
          <span class="rule-pill">20 минут</span>
          <span class="rule-pill">Зачёт: от ${PASS_MIN_SCORE}/20 (≤ ${MAX_EXAM_MISTAKES} ошибок)</span>
        </div>
        <label class="chip-toggle">
          <input type="checkbox" id="instantExamToggle" ${store.instantFeedbackExam ? 'checked' : ''} />
          <span>Показывать правильный ответ сразу (как в ПДД)</span>
        </label>
      </div>

      <div class="tickets-grid">${cards}</div>
    `;
  }

  function bindTicketsHomeEvents() {
    document.getElementById('instantExamToggle')?.addEventListener('change', e => {
      store.instantFeedbackExam = e.target.checked;
      saveStore();
    });

    document.querySelectorAll('.ticket-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const ticketId = Number(btn.dataset.ticket);
        const ticket = window.EP_TICKETS.find(t => t.id === ticketId);
        if (!ticket) return;
        const qs = ticket.questionIds.map(id => QUESTION_MAP[id]).filter(Boolean);
        startSession({
          mode: 'ticket',
          ticketId,
          title: ticket.title,
          subtitle: 'Зачёт по билету • 20 вопросов',
          questions: qs,
          timed: true,
          instantFeedback: store.instantFeedbackExam
        });
      });
    });
  }

  // -------------------- MODE 3: RANDOM 20 HOME --------------------
  function renderRandomHome() {
    const historyHtml = store.randomHistory.length
      ? `
        <div class="history-list">
          <h3 class="history-title">Последние попытки</h3>
          ${store.randomHistory.map(h => `
            <div class="history-item">
              <span><strong>${h.score} / ${h.total}</strong> (${Math.round((h.score / h.total) * 100)}%)</span>
              <span class="ticket-status ${h.passed ? 'passed' : 'failed'}">${h.passed ? 'Сдан' : 'Не сдан'}</span>
              <span style="color:var(--text-soft);font-family:var(--font-mono);font-size:12.5px;">${formatTime(h.timeSec)} • ${esc(h.date)}</span>
            </div>
          `).join('')}
        </div>
      `
      : '';

    return `
      <div class="random-hero">
        <div>
          <h1>20 случайных вопросов</h1>
          <p style="margin-top:8px;">
            Генерация свежего зачётного варианта: 20 случайных вопросов вперемешку из всего пула (${window.EP_QUESTIONS.length} вопросов) со случайным порядком вариантов ответа.
          </p>
        </div>

        <div class="settings-row">
          <label class="chip-toggle">
            <input type="checkbox" id="randomTimerToggle" ${store.randomTimer ? 'checked' : ''} />
            <span>Таймер 20 минут</span>
          </label>
          <label class="chip-toggle">
            <input type="checkbox" id="randomInstantToggle" ${store.instantFeedbackExam ? 'checked' : ''} />
            <span>Показывать ответ сразу</span>
          </label>
        </div>

        <div>
          <button class="btn btn-primary" id="startRandomBtn" type="button" style="padding:12px 24px;font-size:15px;">
            Начать случайный тест (20 вопросов)
          </button>
        </div>
      </div>

      ${historyHtml}
    `;
  }

  function bindRandomHomeEvents() {
    document.getElementById('randomTimerToggle')?.addEventListener('change', e => {
      store.randomTimer = e.target.checked;
      saveStore();
    });
    document.getElementById('randomInstantToggle')?.addEventListener('change', e => {
      store.instantFeedbackExam = e.target.checked;
      saveStore();
    });
    document.getElementById('startRandomBtn')?.addEventListener('click', () => {
      const qs = shuffleArray(window.EP_QUESTIONS).slice(0, 20);
      startSession({
        mode: 'random',
        title: 'Случайный зачёт (20 вопросов)',
        subtitle: 'Вперемешку из всей базы',
        questions: qs,
        timed: store.randomTimer,
        instantFeedback: store.instantFeedbackExam
      });
    });
  }

  // -------------------- QUIZ VIEW --------------------
  function renderQuizView() {
    const item = session.items[session.index];
    const q = item.q;
    const topic = TOPIC_MAP[q.topic];
    const isBookmarked = store.bookmarks.includes(q.id);
    const showFeedback = session.instantFeedback && item.submitted;

    const wrongCount = session.items.filter(it => it.submitted && it.isCorrect === false).length;
    const answeredCount = session.items.filter(it => it.submitted || (it.q.multi ? it.selected.length > 0 : it.selected !== null)).length;

    const stripClass = session.items.length > 24 ? 'pdd-strip scrollable' : 'pdd-strip';
    const tilesHtml = session.items.map((it, idx) => {
      const cls = ['pdd-tile'];
      if (idx === session.index) cls.push('current');
      if (it.submitted && session.instantFeedback) {
        cls.push(it.isCorrect ? 'correct' : 'wrong');
      } else {
        const hasChoice = it.q.multi ? it.selected.length > 0 : it.selected !== null;
        if (hasChoice) cls.push('answered');
      }
      const bm = store.bookmarks.includes(it.q.id) ? '<span class="bm-dot" aria-hidden="true"></span>' : '';
      return `<button class="${cls.join(' ')}" data-jump="${idx}" type="button" aria-label="Вопрос ${idx + 1}">${idx + 1}${bm}</button>`;
    }).join('');

    const diagramHtml = q.diagram && window.EP_DIAGRAMS[q.diagram]
      ? `
        <div class="diagram-box zoomable" id="mainDiagramBox" title="Нажмите, чтобы увеличить">
          <span class="diagram-zoom-hint">Увеличить</span>
          ${window.EP_DIAGRAMS[q.diagram]}
        </div>
      `
      : '';

    let optionsHtml = '';
    if (q.optionsAreDiagrams) {
      const gridCls = q.wideOptions ? 'options-grid-wide' : 'options-grid-diagrams';
      optionsHtml = `
        <div class="${gridCls}">
          ${item.options.map((opt, idx) => {
            const cls = ['option-btn', 'diagram-opt'];
            const isSel = item.selected === idx;
            if (showFeedback) {
              if (idx === item.correctMapped) cls.push('correct');
              else if (isSel) cls.push('wrong');
            } else if (isSel) {
              cls.push('selected');
            }
            const svgMarkup = opt.diagram && window.EP_DIAGRAMS[opt.diagram]
              ? window.EP_DIAGRAMS[opt.diagram]
              : `<div style="padding:26px 10px;font-weight:600;text-align:center;">${esc(opt.label)}</div>`;
            return `
              <button class="${cls.join(' ')}" data-opt="${idx}" type="button" ${showFeedback ? 'disabled' : ''}>
                <div class="option-opt-header">
                  <span class="opt-key">${idx + 1}</span>
                  <span style="font-size:12.5px;color:var(--text-soft);font-weight:600;">${esc(opt.label)}</span>
                </div>
                ${svgMarkup}
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      optionsHtml = `
        <div class="options-list">
          ${item.options.map((opt, idx) => {
            const cls = ['option-btn'];
            const isSel = q.multi ? item.selected.includes(idx) : item.selected === idx;
            if (showFeedback) {
              const isCorr = q.multi ? item.correctMapped.includes(idx) : idx === item.correctMapped;
              if (isCorr) cls.push('correct');
              else if (isSel) cls.push('wrong');
            } else if (isSel) {
              cls.push('selected');
            }
            return `
              <button class="${cls.join(' ')}" data-opt="${idx}" type="button" ${showFeedback ? 'disabled' : ''}>
                <span class="opt-key">${idx + 1}</span>
                <span class="opt-text">${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    const multiSubmitHtml = q.multi && !showFeedback
      ? `
        <div class="multi-submit-row">
          <button class="btn btn-primary" id="multiSubmitBtn" type="button" ${item.selected.length ? '' : 'disabled'}>
            ${session.instantFeedback ? 'Проверить ответ' : 'Подтвердить выбор'}
          </button>
          <span style="font-size:13px;color:var(--text-soft);">Выбрано вариантов: ${item.selected.length}</span>
        </div>
      `
      : '';

    const explanationHtml = showFeedback
      ? `
        <div class="explanation-box ${item.isCorrect ? 'ok' : 'bad'}">
          <div class="explanation-head">
            <span class="explanation-verdict">
              ${item.isCorrect ? '✓ Верно' : '✕ Ошибка'}
            </span>
            ${q.pdfFix ? '<span class="pdf-fix-tag">Проверено: в PDF была ошибка</span>' : ''}
          </div>
          <p class="explanation-text">${esc(q.explanation)}</p>
        </div>
      `
      : '';

    const noteSec = session.mode === 'training' ? getNoteForQuestion(q.id) : null;
    const noteLinkHtml = noteSec
      ? `
        <button class="note-ref-link" id="openQuestionNoteBtn" data-note-id="${noteSec.id}" type="button">
          <span class="note-ref-left">
            <span class="note-ref-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </span>
            <span class="note-ref-meta">
              <span class="note-ref-label">Раздел в конспекте • ${esc(noteSec.ref)}</span>
              <span class="note-ref-title">${esc(noteSec.title)}</span>
            </span>
          </span>
          <span class="note-ref-cta">Открыть →</span>
        </button>
      `
      : '';

    const isLast = session.index === session.items.length - 1;
    const allAnswered = answeredCount === session.items.length;

    return `
      <div class="quiz-topbar">
        <div class="quiz-title-wrap">
          <button class="btn btn-sm" id="exitQuizBtn" type="button">← Назад</button>
          <h2 class="quiz-heading">${esc(session.title)}</h2>
        </div>

        <div class="quiz-status-pills">
          ${session.timed ? `
            <span class="timer-pill ${session.remainingSec <= 60 ? 'danger' : session.remainingSec <= 180 ? 'warn' : ''}" id="quizTimerPill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span id="quizTimerValue">${formatTime(session.remainingSec)}</span>
            </span>
          ` : ''}
          ${session.instantFeedback ? `
            <span class="mistakes-pill ${wrongCount > 0 ? 'has-err' : ''}">
              Ошибок: ${wrongCount}${session.items.length === 20 ? ` / ${MAX_EXAM_MISTAKES}` : ''}
            </span>
          ` : `
            <span class="mistakes-pill">Отвечено: ${answeredCount} / ${session.items.length}</span>
          `}
          <button class="btn btn-sm ${allAnswered ? 'btn-primary' : ''}" id="finishQuizBtn" type="button">Завершить</button>
        </div>
      </div>

      <div class="pdd-strip-wrap">
        <div class="${stripClass}" id="pddStrip">${tilesHtml}</div>
      </div>

      <article class="question-card">
        <div class="q-meta">
          <div class="q-meta-left">
            <span class="q-num-badge">Вопрос ${session.index + 1} из ${session.items.length}</span>
            <span class="q-topic-chip">${esc(topic ? topic.shortTitle : '')}</span>
            ${q.multi ? '<span class="q-multi-chip">Несколько ответов</span>' : ''}
          </div>
          <button class="bm-btn ${isBookmarked ? 'active' : ''}" id="bookmarkBtn" type="button" title="Добавить в избранное (F)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span>${isBookmarked ? 'В избранном' : 'В избранное'}</span>
          </button>
        </div>

        <h1 class="q-text">${esc(q.question)}</h1>
        ${diagramHtml}
        ${optionsHtml}
        ${multiSubmitHtml}
        ${explanationHtml}
        ${noteLinkHtml}

        <div class="quiz-footer">
          <button class="btn" id="prevQBtn" type="button" ${session.index === 0 ? 'disabled' : ''}>← Назад</button>
          <span class="kbd-hint">
            <span><kbd>1</kbd>–<kbd>${item.options.length}</kbd> ответ</span>
            <span><kbd>←</kbd><kbd>→</kbd> навигация</span>
            <span><kbd>F</kbd> избранное</span>
          </span>
          ${isLast
            ? `<button class="btn btn-primary" id="finishBottomBtn" type="button">Показать результаты</button>`
            : `<button class="btn btn-primary" id="nextQBtn" type="button">Следующий →</button>`
          }
        </div>
      </article>
    `;
  }

  function selectOption(optIdx) {
    if (!session || session.finished) return;
    const item = session.items[session.index];
    if (session.instantFeedback && item.submitted) return;

    if (item.q.multi) {
      const pos = item.selected.indexOf(optIdx);
      if (pos >= 0) item.selected.splice(pos, 1);
      else item.selected.push(optIdx);
      render();
      return;
    }

    item.selected = optIdx;
    if (session.instantFeedback) {
      item.submitted = true;
      item.isCorrect = isCorrectSelection(item, item.selected);
      recordProgress(item.q.id, item.isCorrect);
      render();
    } else {
      // Strict exam mode: record selection and jump to next unanswered if available
      render();
    }
  }

  function submitMulti() {
    if (!session || session.finished) return;
    const item = session.items[session.index];
    if (!item.q.multi || !item.selected.length) return;
    if (session.instantFeedback) {
      item.submitted = true;
      item.isCorrect = isCorrectSelection(item, item.selected);
      recordProgress(item.q.id, item.isCorrect);
      render();
    } else if (session.index < session.items.length - 1) {
      session.index += 1;
      render();
    }
  }

  function bindQuizEvents() {
    if (session.finished) {
      document.getElementById('resBackBtn')?.addEventListener('click', () => {
        session = null;
        render();
      });
      document.getElementById('resRetryBtn')?.addEventListener('click', () => {
        if (session.mode === 'ticket') {
          const t = window.EP_TICKETS.find(x => x.id === session.ticketId);
          startSession({
            mode: 'ticket',
            ticketId: t.id,
            title: t.title,
            subtitle: 'Зачёт по билету • 20 вопросов',
            questions: t.questionIds.map(id => QUESTION_MAP[id]),
            timed: true,
            instantFeedback: store.instantFeedbackExam
          });
        } else if (session.mode === 'random') {
          startSession({
            mode: 'random',
            title: 'Случайный зачёт (20 вопросов)',
            subtitle: 'Вперемешку из всей базы',
            questions: shuffleArray(window.EP_QUESTIONS).slice(0, 20),
            timed: store.randomTimer,
            instantFeedback: store.instantFeedbackExam
          });
        } else {
          startSession({
            mode: 'training',
            title: session.title,
            subtitle: session.subtitle,
            questions: session.items.map(i => i.q),
            timed: false,
            instantFeedback: true
          });
        }
      });
      document.getElementById('resNextTicketBtn')?.addEventListener('click', () => {
        const nextId = (session.ticketId % window.EP_TICKETS.length) + 1;
        const t = window.EP_TICKETS.find(x => x.id === nextId);
        startSession({
          mode: 'ticket',
          ticketId: t.id,
          title: t.title,
          subtitle: 'Зачёт по билету • 20 вопросов',
          questions: t.questionIds.map(id => QUESTION_MAP[id]),
          timed: true,
          instantFeedback: store.instantFeedbackExam
        });
      });
      document.getElementById('resPracticeMistakesBtn')?.addEventListener('click', () => {
        const missed = session.items.filter(it => !it.isCorrect).map(it => it.q);
        if (!missed.length) return;
        startSession({
          mode: 'training',
          title: `Разбор ошибок (${missed.length})`,
          subtitle: 'Повторное прохождение ошибок',
          questions: missed,
          timed: false,
          instantFeedback: true
        });
      });
      document.querySelectorAll('[data-rev-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          session.reviewFilter = btn.dataset.revFilter;
          render();
        });
      });
      document.querySelectorAll('[data-note-id]').forEach(btn => {
        btn.addEventListener('click', () => openNotesModal(btn.dataset.noteId));
      });
      return;
    }

    document.getElementById('exitQuizBtn')?.addEventListener('click', () => {
      clearTimer();
      session = null;
      render();
    });

    document.getElementById('finishQuizBtn')?.addEventListener('click', () => finishSession(false));
    document.getElementById('finishBottomBtn')?.addEventListener('click', () => finishSession(false));

    document.getElementById('prevQBtn')?.addEventListener('click', () => {
      if (session.index > 0) {
        session.index -= 1;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    document.getElementById('nextQBtn')?.addEventListener('click', () => {
      if (session.index < session.items.length - 1) {
        session.index += 1;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    document.getElementById('bookmarkBtn')?.addEventListener('click', () => {
      toggleBookmark(session.items[session.index].q.id);
    });

    document.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        session.index = Number(btn.dataset.jump);
        render();
      });
    });

    document.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => selectOption(Number(btn.dataset.opt)));
    });

    document.getElementById('multiSubmitBtn')?.addEventListener('click', submitMulti);

    document.getElementById('mainDiagramBox')?.addEventListener('click', () => {
      const q = session.items[session.index].q;
      openZoomModal(q.question, window.EP_DIAGRAMS[q.diagram]);
    });

    document.getElementById('openQuestionNoteBtn')?.addEventListener('click', e => {
      const noteId = e.currentTarget.dataset.noteId;
      openNotesModal(noteId);
    });

    // Keep active tile visible in scrollable strip
    const activeTile = document.querySelector('.pdd-tile.current');
    if (activeTile && session.items.length > 24) {
      activeTile.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  // -------------------- RESULT VIEW --------------------
  function renderOptionText(opt) {
    if (typeof opt === 'string') return opt;
    return opt.label || 'Схема';
  }

  function renderResultView() {
    const total = session.items.length;
    const correctCount = session.items.filter(it => it.isCorrect).length;
    const wrongCount = total - correctCount;
    const pct = Math.round((correctCount / total) * 100);
    const isExam = session.mode === 'ticket' || session.mode === 'random';
    const passed = isExam ? correctCount >= PASS_MIN_SCORE : pct >= 60;

    const verdictCls = isExam ? (passed ? 'passed' : 'failed') : 'done';
    const verdictLabel = isExam
      ? (passed ? '✓ Зачёт сдан' : (session.byTimeout ? '⏱ Время вышло — не сдано' : '✕ Зачёт не сдан'))
      : '✓ Тренировка завершена';

    const listItems = session.reviewFilter === 'mistakes'
      ? session.items.map((it, i) => ({ it, i })).filter(x => !x.it.isCorrect)
      : session.items.map((it, i) => ({ it, i }));

    const reviewHtml = listItems.length
      ? listItems.map(({ it, i }) => {
          const userAnsText = it.q.multi
            ? (it.selected.length ? it.selected.map(idx => renderOptionText(it.options[idx])).join(', ') : 'Нет ответа')
            : (it.selected !== null ? renderOptionText(it.options[it.selected]) : 'Нет ответа');
          const corrAnsText = it.q.multi
            ? it.correctMapped.map(idx => renderOptionText(it.options[idx])).join(', ')
            : renderOptionText(it.options[it.correctMapped]);
          const diag = it.q.diagram && window.EP_DIAGRAMS[it.q.diagram]
            ? `<div class="diagram-box" style="margin:10px 0;padding:10px;">${window.EP_DIAGRAMS[it.q.diagram]}</div>`
            : '';
          const rNote = getNoteForQuestion(it.q.id);
          const rNoteBtn = rNote
            ? `<button class="review-note-btn" data-note-id="${rNote.id}" type="button">Конспект: ${esc(rNote.title)} →</button>`
            : '';

          return `
            <div class="review-item ${it.isCorrect ? 'ok' : ''}">
              <p class="review-q">${i + 1}. ${esc(it.q.question)}</p>
              ${diag}
              ${!it.isCorrect ? `<div class="review-ans">Ваш ответ: <span class="bad">${esc(userAnsText)}</span></div>` : ''}
              <div class="review-ans">Правильный ответ: <span class="ok">${esc(corrAnsText)}</span></div>
              <p class="review-exp">${esc(it.q.explanation)}</p>
              ${rNoteBtn}
            </div>
          `;
        }).join('')
      : `<div class="review-item ok"><p class="review-q" style="margin:0;">Ни одной ошибки — отличный результат!</p></div>`;

    return `
      <section class="result-card">
        <div class="result-banner">
          <div>
            <span class="verdict-pill ${verdictCls}">${verdictLabel}</span>
            <h1 class="section-title">${esc(session.title)}</h1>
            <p class="section-subtitle">${isExam ? `Для зачёта нужно минимум ${PASS_MIN_SCORE} правильных ответов из 20.` : 'Статистика сохранена в прогресс тренировок.'}</p>
          </div>
          <div class="result-score-big" style="color:${passed ? 'var(--success)' : (isExam ? 'var(--danger)' : 'var(--primary)')};">
            ${correctCount}/${total}
          </div>
        </div>

        <div class="result-metrics">
          <div class="metric-box">
            <small>Точность</small>
            <strong>${pct}%</strong>
          </div>
          <div class="metric-box">
            <small>Ошибок</small>
            <strong style="color:${wrongCount ? 'var(--danger)' : 'var(--success)'}">${wrongCount}</strong>
          </div>
          <div class="metric-box">
            <small>Затрачено времени</small>
            <strong>${formatTime(session.elapsedSec)}</strong>
          </div>
        </div>

        <div class="action-group">
          <button class="btn btn-primary" id="resRetryBtn" type="button">
            ${session.mode === 'random' ? 'Новый набор 20 вопросов' : 'Пройти ещё раз'}
          </button>
          ${session.mode === 'ticket' ? '<button class="btn" id="resNextTicketBtn" type="button">Следующий билет →</button>' : ''}
          ${wrongCount > 0 ? `<button class="btn" id="resPracticeMistakesBtn" type="button">Потренировать ошибки (${wrongCount})</button>` : ''}
          <button class="btn" id="resBackBtn" type="button">К списку</button>
        </div>
      </section>

      <div class="action-bar">
        <div class="action-group">
          <button class="btn btn-sm ${session.reviewFilter === 'mistakes' ? 'btn-primary' : ''}" data-rev-filter="mistakes" type="button">
            Ошибки (${wrongCount})
          </button>
          <button class="btn btn-sm ${session.reviewFilter === 'all' ? 'btn-primary' : ''}" data-rev-filter="all" type="button">
            Все вопросы (${total})
          </button>
        </div>
      </div>

      <div class="review-list">${reviewHtml}</div>
    `;
  }

  // ==================== SEARCH MODAL ====================
  function renderSearchResults() {
    const query = (document.getElementById('searchInput').value || '').trim().toLowerCase();
    const onlyFixes = document.getElementById('searchOnlyFixes').checked;
    const container = document.getElementById('searchResults');

    const matches = window.EP_QUESTIONS.filter(q => {
      if (onlyFixes && !q.pdfFix) return false;
      if (!query) return true;
      const optTexts = q.options.map(o => typeof o === 'string' ? o : (o.label || '')).join(' ');
      const hay = `${q.question} ${optTexts} ${q.explanation}`.toLowerCase();
      return hay.includes(query);
    });

    if (!matches.length) {
      container.innerHTML = '<p style="color:var(--text-soft);text-align:center;padding:24px;">Ничего не найдено.</p>';
      return;
    }

    container.innerHTML = matches.slice(0, 60).map(q => {
      const corrText = q.multi
        ? q.correct.map(i => renderOptionText(q.options[i])).join(', ')
        : renderOptionText(q.options[q.correct]);
      const topic = TOPIC_MAP[q.topic];
      return `
        <div class="search-row">
          <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;font-size:11.5px;color:var(--text-soft);">
            <span>#${q.id} • ${esc(topic ? topic.shortTitle : '')}</span>
            ${q.pdfFix ? '<span class="pdf-fix-tag">Исправлено из PDF</span>' : ''}
          </div>
          <div class="search-row-q">${esc(q.question)}</div>
          <div class="search-row-a">Ответ: ${esc(corrText)}</div>
          <div class="search-row-e">${esc(q.explanation)}</div>
        </div>
      `;
    }).join('');
  }

  function openSearchModal() {
    document.getElementById('searchModal').classList.remove('hidden');
    const inp = document.getElementById('searchInput');
    inp.focus();
    inp.select();
    renderSearchResults();
  }

  function closeSearchModal() {
    document.getElementById('searchModal').classList.add('hidden');
  }

  function openZoomModal(title, svgHtml) {
    document.getElementById('zoomTitle').textContent = title;
    document.getElementById('zoomBody').innerHTML = svgHtml;
    document.getElementById('zoomModal').classList.remove('hidden');
  }

  function closeZoomModal() {
    document.getElementById('zoomModal').classList.add('hidden');
  }

  // ==================== NOTES / CHEAT SHEET MODAL ====================
  let notesRendered = false;
  function ensureNotesRendered() {
    if (notesRendered || !window.EP_NOTES) return;
    const toc = document.getElementById('notesToc');
    const body = document.getElementById('notesBody');

    toc.innerHTML = window.EP_NOTES.map(n => `
      <button class="notes-toc-btn" data-toc-id="${n.id}" type="button">${esc(n.title)}</button>
    `).join('');

    body.innerHTML = window.EP_NOTES.map(n => `
      <section class="note-section" id="note-${n.id}" data-note-sec="${n.id}">
        <div class="note-sec-head">
          <div>
            <span class="note-sec-chapter">${esc(n.chapter)}</span>
            <h3 class="note-sec-title">${esc(n.title)}</h3>
          </div>
          <span class="note-sec-ref">${esc(n.ref)}</span>
        </div>
        <div class="note-sec-content">${n.html}</div>
      </section>
    `).join('');

    toc.querySelectorAll('.notes-toc-btn').forEach(btn => {
      btn.addEventListener('click', () => scrollToNoteSection(btn.dataset.tocId));
    });
    notesRendered = true;
  }

  function scrollToNoteSection(sectionId, instant = false) {
    document.querySelectorAll('.note-section.focused').forEach(el => el.classList.remove('focused'));
    document.querySelectorAll('.notes-toc-btn.active').forEach(el => el.classList.remove('active'));
    if (!sectionId) return;
    const sec = document.getElementById(`note-${sectionId}`);
    const tocBtn = document.querySelector(`.notes-toc-btn[data-toc-id="${sectionId}"]`);
    const toc = document.getElementById('notesToc');
    const body = document.getElementById('notesBody');
    const behavior = instant ? 'instant' : 'smooth';
    if (tocBtn && toc) {
      tocBtn.classList.add('active');
      const targetLeft = tocBtn.offsetLeft - (toc.clientWidth - tocBtn.offsetWidth) / 2;
      toc.scrollTo({ left: Math.max(0, targetLeft), behavior });
    }
    if (sec && body) {
      sec.classList.add('focused');
      const targetTop = sec.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 12;
      body.scrollTo({ top: Math.max(0, targetTop), behavior });
    }
  }

  function openNotesModal(sectionId = null) {
    ensureNotesRendered();
    document.getElementById('notesModal').classList.remove('hidden');
    requestAnimationFrame(() => {
      if (sectionId) {
        scrollToNoteSection(sectionId, true);
      } else {
        document.querySelectorAll('.note-section.focused').forEach(el => el.classList.remove('focused'));
        document.querySelectorAll('.notes-toc-btn.active').forEach(el => el.classList.remove('active'));
        document.getElementById('notesBody').scrollTop = 0;
      }
    });
  }

  function closeNotesModal() {
    document.getElementById('notesModal').classList.add('hidden');
  }

  // ==================== MODE 4: PROBLEMS (ЗАДАЧИ) ====================
  function getProblemList() {
    return window.EP_PROBLEMS || [];
  }

  function getProblemById(id) {
    return getProblemList().find(p => p.id === id) || null;
  }

  function getProblemVariant(problem) {
    if (!problemVariants[problem.id]) {
      problemVariants[problem.id] = problem.defaultVariant();
    }
    return problemVariants[problem.id];
  }

  function parseNumericInput(raw) {
    if (raw === null || raw === undefined) return NaN;
    const cleaned = String(raw).trim().replace(/\s+/g, '').replace(',', '.');
    if (!cleaned) return NaN;
    return Number(cleaned);
  }

  function isFieldCorrect(field, rawValue) {
    if (field.type === 'choice') {
      return rawValue === field.expected;
    }
    const val = parseNumericInput(rawValue);
    if (!Number.isFinite(val)) return false;
    const expectedList = Array.isArray(field.expected) ? field.expected : [field.expected];
    const pct = (field.tolerancePct ?? 5) / 100;
    const absTol = field.toleranceAbs ?? 0;
    return expectedList.some(exp => {
      const tol = Math.max(Math.abs(exp) * pct, absTol, 0.05);
      return Math.abs(val - exp) <= tol;
    });
  }

  function renderProblemsHome() {
    const problems = getProblemList();
    const solvedCount = problems.filter(p => store.problemsSolved[p.id]?.solved).length;
    const totalVariantsSolved = problems.reduce((acc, p) => acc + (store.problemsSolved[p.id]?.variantsSolved || 0), 0);

    const cards = problems.map(p => {
      const st = store.problemsSolved[p.id];
      const badgeClass = st?.solved ? 'problem-status-badge solved' : 'problem-status-badge';
      const badgeText = st?.solved
        ? `Решено${st.variantsSolved > 1 ? ` (${st.variantsSolved} вар.)` : ''}`
        : 'Не решено';

      return `
        <button class="topic-card problem-card" data-problem-id="${p.id}" type="button">
          <div class="topic-top">
            <span class="problem-num-pill">Задача ${p.number}</span>
            <span class="${badgeClass}">${badgeText}</span>
          </div>
          <span class="problem-cat">${esc(p.category)}</span>
          <h3>${esc(p.title)}</h3>
          <p class="topic-desc">${esc(p.shortDesc)}</p>
          <div class="topic-foot">
            <span class="problem-source">${esc(p.source)}</span>
            <span class="topic-cta">Решать →</span>
          </div>
        </button>
      `;
    }).join('');

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title">Расчётные задачи по ЭП</h1>
          <p class="section-subtitle">Задачи из конспектов лекций (стабилитрон и расчёт каскадов ОЭ по β и по ВАХ) со схемами, пошаговым разбором и генератором вариантов.</p>
        </div>
      </div>

      <div class="stats-strip">
        <div class="stat-card">
          <span class="stat-label">Решено типов задач</span>
          <span class="stat-value ok">${solvedCount} / ${problems.length}</span>
          <span class="stat-hint">${problems.length ? Math.round((solvedCount / problems.length) * 100) : 0}% раздела</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Решено вариантов</span>
          <span class="stat-value">${totalVariantsSolved}</span>
          <span class="stat-hint">Включая сгенерированные</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Формат проверки</span>
          <span class="stat-value">±5–7%</span>
          <span class="stat-hint">Учитывает округление и ряд E24</span>
        </div>
      </div>

      <div class="topics-grid problems-grid">
        ${cards}
      </div>
    `;
  }

  function renderProblemDetail(problemId) {
    const p = getProblemById(problemId);
    if (!p) {
      activeProblemId = null;
      return renderProblemsHome();
    }

    const v = getProblemVariant(p);
    const inputs = p.getInputs(v);
    const values = problemInputs[p.id] || {};
    const check = problemCheckState[p.id] || null;
    const showSteps = Boolean(problemShowSteps[p.id]);
    const steps = p.getSteps(v);
    const diagramSvg = p.renderDiagram(v);
    const allProblems = getProblemList();
    const curIdx = allProblems.findIndex(item => item.id === p.id);
    const prevProblem = curIdx > 0 ? allProblems[curIdx - 1] : null;
    const nextProblem = curIdx >= 0 && curIdx < allProblems.length - 1 ? allProblems[curIdx + 1] : null;

    const givenHtml = p.getGiven(v).map(item => `<li>${esc(item)}</li>`).join('');
    const formulasHtml = p.formulas.map(f => `<div class="problem-formula-item">${esc(f)}</div>`).join('');

    const inputsHtml = inputs.map(field => {
      const curVal = values[field.id] ?? '';
      const fieldResult = check ? check.fields[field.id] : null;
      const stateClass = fieldResult === true ? 'is-ok' : fieldResult === false ? 'is-bad' : '';

      if (field.type === 'choice') {
        const optsHtml = field.options.map(opt => `
          <label class="problem-choice-opt ${curVal === opt.value ? 'selected' : ''}">
            <input type="radio" name="prob_${p.id}_${field.id}" data-field-id="${field.id}" value="${opt.value}" ${curVal === opt.value ? 'checked' : ''} />
            <span>${esc(opt.label)}</span>
          </label>
        `).join('');
        return `
          <div class="problem-field ${stateClass}">
            <div class="problem-field-label">${esc(field.label)}</div>
            <div class="problem-choice-group">${optsHtml}</div>
            ${fieldResult !== null ? `<div class="problem-field-feedback ${fieldResult ? 'ok' : 'bad'}">${fieldResult ? '✓ Верно' : `✗ Ожидается: ${esc(field.displayExpected)}`}</div>` : ''}
          </div>
        `;
      }

      return `
        <div class="problem-field ${stateClass}">
          <label class="problem-field-label" for="probInput_${field.id}">${esc(field.label)}</label>
          <div class="problem-input-wrap">
            <input
              id="probInput_${field.id}"
              type="text"
              inputmode="decimal"
              class="problem-input"
              data-field-id="${field.id}"
              value="${esc(curVal)}"
              placeholder="${esc(field.placeholder || '')}"
              autocomplete="off"
            />
            <span class="problem-unit">${esc(field.unit || '')}</span>
          </div>
          ${fieldResult !== null ? `<div class="problem-field-feedback ${fieldResult ? 'ok' : 'bad'}">${fieldResult ? `✓ Верно (${esc(field.displayExpected)})` : `✗ Ожидается: ${esc(field.displayExpected)}`}</div>` : ''}
        </div>
      `;
    }).join('');

    const summaryBanner = check ? `
      <div class="problem-banner ${check.allCorrect ? 'ok' : 'bad'}">
        <strong>${check.allCorrect ? 'Задача решена верно!' : `Верно ${check.correctCount} из ${check.totalCount}`}</strong>
        <span>${check.allCorrect ? 'Можно попробовать новый вариант с другими числами или перейти к следующей задаче.' : 'Проверьте выделенные поля или откройте пошаговый разбор ниже.'}</span>
      </div>
    ` : '';

    const examNotesHtml = (p.examNotes && p.examNotes.length) ? `
      <div class="problem-exam-notes">
        <div class="problem-exam-notes-title">Заметки из конспекта и ловушки на зачёте</div>
        <ul>
          ${p.examNotes.map(n => `<li>${esc(n)}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    const stepsHtml = showSteps ? `
      <div class="problem-steps-card">
        <h3>Пошаговый разбор ${v.isLecture ? '(пример из конспекта)' : '(текущий вариант)'}</h3>
        <ol class="problem-steps-list">
          ${steps.map(st => `
            <li>
              <div class="problem-step-title">${esc(st.title)}</div>
              ${st.explanation ? `<p class="problem-step-explanation">${esc(st.explanation)}</p>` : ''}
              <pre class="problem-step-formula">${esc(st.formula)}</pre>
            </li>
          `).join('')}
        </ol>
        ${examNotesHtml}
      </div>
    ` : '';

    return `
      <div class="problem-topbar">
        <button class="btn btn-secondary" id="problemBackBtn" type="button">← Все задачи</button>
        <div class="problem-topbar-actions">
          ${p.noteSectionId ? `<button class="btn btn-secondary" id="problemNoteBtn" type="button">📖 Теория в конспекте</button>` : ''}
          <button class="btn btn-secondary" id="problemNewVariantBtn" type="button">🎲 Новый вариант</button>
          ${!v.isLecture ? `<button class="btn btn-secondary" id="problemResetLectureBtn" type="button">↺ Пример из конспекта</button>` : ''}
        </div>
      </div>

      <article class="quiz-card problem-workspace">
        <div class="problem-header-meta">
          <span class="problem-num-pill">Задача ${p.number}</span>
          <span class="problem-variant-pill ${v.isLecture ? 'lecture' : 'random'}">${v.isLecture ? 'Пример из конспекта' : 'Случайный вариант'}</span>
          <span class="problem-source">${esc(p.source)}</span>
        </div>

        <h1 class="problem-title">${esc(p.title)}</h1>
        <p class="problem-task-text">${esc(p.getTaskText(v))}</p>

        <div class="problem-layout-top">
          <div class="problem-given-box">
            <h3>Дано</h3>
            <ul>${givenHtml}</ul>
          </div>
          <div class="problem-diagram-box" id="problemDiagramBox" role="button" tabindex="0" title="Нажмите, чтобы увеличить схему">
            ${diagramSvg}
            <span class="diagram-zoom-hint">Нажмите для увеличения</span>
          </div>
        </div>

        <details class="problem-formulas-details">
          <summary>Основные формулы для решения</summary>
          <div class="problem-formulas-list">${formulasHtml}</div>
        </details>

        <div class="problem-form-section">
          <h3>Ваш ответ</h3>
          <div class="problem-fields-grid">
            ${inputsHtml}
          </div>
          ${summaryBanner}
          <div class="problem-form-actions">
            <button class="btn btn-primary" id="problemCheckBtn" type="button">Проверить ответ</button>
            <button class="btn btn-secondary" id="problemToggleStepsBtn" type="button">${showSteps ? 'Скрыть разбор' : 'Показать пошаговый разбор'}</button>
          </div>
        </div>

        ${stepsHtml}

        <div class="problem-nav-footer">
          ${prevProblem ? `<button class="btn btn-secondary" data-jump-problem="${prevProblem.id}" type="button">← Задача ${prevProblem.number}</button>` : '<span></span>'}
          ${nextProblem ? `<button class="btn btn-secondary" data-jump-problem="${nextProblem.id}" type="button">Задача ${nextProblem.number} →</button>` : '<span></span>'}
        </div>
      </article>
    `;
  }

  function checkCurrentProblem(p) {
    const v = getProblemVariant(p);
    const fields = p.getInputs(v);
    const values = problemInputs[p.id] || {};
    const fieldResults = {};
    let correctCount = 0;

    fields.forEach(f => {
      const ok = isFieldCorrect(f, values[f.id]);
      fieldResults[f.id] = ok;
      if (ok) correctCount += 1;
    });

    const allCorrect = correctCount === fields.length;
    problemCheckState[p.id] = {
      fields: fieldResults,
      correctCount,
      totalCount: fields.length,
      allCorrect
    };

    const prev = store.problemsSolved[p.id] || { solved: false, attempts: 0, variantsSolved: 0 };
    store.problemsSolved[p.id] = {
      solved: prev.solved || allCorrect,
      attempts: prev.attempts + 1,
      variantsSolved: prev.variantsSolved + (allCorrect ? 1 : 0)
    };
    saveStore();
    render();
  }

  function bindProblemsEvents() {
    document.querySelectorAll('.problem-card').forEach(card => {
      card.addEventListener('click', () => {
        activeProblemId = card.dataset.problemId;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    if (!activeProblemId) return;
    const p = getProblemById(activeProblemId);
    if (!p) return;

    const backBtn = document.getElementById('problemBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        activeProblemId = null;
        render();
      });
    }

    const noteBtn = document.getElementById('problemNoteBtn');
    if (noteBtn && p.noteSectionId) {
      noteBtn.addEventListener('click', () => openNotesModal(p.noteSectionId));
    }

    const newVarBtn = document.getElementById('problemNewVariantBtn');
    if (newVarBtn) {
      newVarBtn.addEventListener('click', () => {
        const prevJson = JSON.stringify(getProblemVariant(p));
        let nextVar = p.generateVariant();
        for (let i = 0; i < 6 && JSON.stringify(nextVar) === prevJson; i++) {
          nextVar = p.generateVariant();
        }
        problemVariants[p.id] = nextVar;
        problemInputs[p.id] = {};
        delete problemCheckState[p.id];
        problemShowSteps[p.id] = false;
        render();
      });
    }

    const resetBtn = document.getElementById('problemResetLectureBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        problemVariants[p.id] = p.defaultVariant();
        problemInputs[p.id] = {};
        delete problemCheckState[p.id];
        problemShowSteps[p.id] = false;
        render();
      });
    }

    const diagramBox = document.getElementById('problemDiagramBox');
    if (diagramBox) {
      const openDiagram = () => openZoomModal(p.title, p.renderDiagram(getProblemVariant(p)));
      diagramBox.addEventListener('click', openDiagram);
      diagramBox.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDiagram();
        }
      });
    }

    document.querySelectorAll('.problem-input').forEach(inp => {
      inp.addEventListener('input', () => {
        if (!problemInputs[p.id]) problemInputs[p.id] = {};
        problemInputs[p.id][inp.dataset.fieldId] = inp.value;
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          checkCurrentProblem(p);
        }
      });
    });

    document.querySelectorAll('.problem-choice-opt input[type="radio"]').forEach(radio => {
      radio.addEventListener('change', () => {
        if (!problemInputs[p.id]) problemInputs[p.id] = {};
        problemInputs[p.id][radio.dataset.fieldId] = radio.value;
        document.querySelectorAll(`input[name="${radio.name}"]`).forEach(r => {
          r.closest('.problem-choice-opt')?.classList.toggle('selected', r.checked);
        });
      });
    });

    const checkBtn = document.getElementById('problemCheckBtn');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => checkCurrentProblem(p));
    }

    const stepsBtn = document.getElementById('problemToggleStepsBtn');
    if (stepsBtn) {
      stepsBtn.addEventListener('click', () => {
        problemShowSteps[p.id] = !problemShowSteps[p.id];
        render();
      });
    }

    document.querySelectorAll('[data-jump-problem]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeProblemId = btn.dataset.jumpProblem;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // ==================== GLOBAL EVENTS ====================
  document.querySelectorAll('.mode-tab[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
  });

  document.getElementById('brandBtn').addEventListener('click', () => setActiveTab('home'));

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    store.theme = store.theme === 'dark' ? 'light' : 'dark';
    saveStore();
    applyTheme();
  });

  document.getElementById('notesOpenBtn').addEventListener('click', () => openNotesModal(null));
  document.getElementById('notesCloseBtn').addEventListener('click', closeNotesModal);
  document.getElementById('notesModal').addEventListener('click', e => {
    if (e.target.id === 'notesModal') closeNotesModal();
  });

  document.getElementById('searchOpenBtn').addEventListener('click', openSearchModal);
  document.getElementById('searchCloseBtn').addEventListener('click', closeSearchModal);
  document.getElementById('searchModal').addEventListener('click', e => {
    if (e.target.id === 'searchModal') closeSearchModal();
  });
  document.getElementById('searchInput').addEventListener('input', renderSearchResults);
  document.getElementById('searchOnlyFixes').addEventListener('change', renderSearchResults);

  document.getElementById('zoomCloseBtn').addEventListener('click', closeZoomModal);
  document.getElementById('zoomModal').addEventListener('click', e => {
    if (e.target.id === 'zoomModal') closeZoomModal();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
      return;
    }

    const searchOpen = !document.getElementById('searchModal').classList.contains('hidden');
    const zoomOpen = !document.getElementById('zoomModal').classList.contains('hidden');
    const notesOpen = !document.getElementById('notesModal').classList.contains('hidden');
    if (e.key === 'Escape') {
      if (zoomOpen) closeZoomModal();
      else if (notesOpen) closeNotesModal();
      else if (searchOpen) closeSearchModal();
      return;
    }

    if (searchOpen || zoomOpen || notesOpen || !session || session.finished) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

    const item = session.items[session.index];
    const num = Number(e.key);
    if (num >= 1 && num <= item.options.length) {
      e.preventDefault();
      selectOption(num - 1);
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (session.index < session.items.length - 1) {
        session.index += 1;
        render();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (session.index > 0) {
        session.index -= 1;
        render();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (item.q.multi && !item.submitted && item.selected.length > 0) {
        submitMulti();
      } else if (session.index < session.items.length - 1) {
        session.index += 1;
        render();
      } else {
        finishSession(false);
      }
    } else if (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'а') {
      e.preventDefault();
      toggleBookmark(item.q.id);
    }
  });

  // Boot
  const initialHash = window.location.hash.replace('#', '');
  if (['training', 'tickets', 'random', 'problems'].includes(initialHash)) {
    activeTab = initialHash;
  }
  applyTheme();
  render();
})();

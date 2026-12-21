(() => {
  'use strict';

  const STORAGE_KEY = 'ep_pdd_trainer_v1';
  const CHECKLIST_KEY = 'ep_theory_checklist_v1';
  const SIDEBAR_KEY = 'ep_theory_sidebar_collapsed';

  const DEFAULT_STORE = {
    theme: 'light',
    shuffleOptions: true,
    instantFeedbackExam: true,
    randomTimer: true,
    progress: {},
    bookmarks: [],
    tickets: {},
    randomHistory: [],
    problemsSolved: {}
  };

  // ==================== SAFE STORAGE & THEME ====================
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {}
    return fallback;
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function getTheme() {
    const store = readJson(STORAGE_KEY, null);
    return store && store.theme === 'dark' ? 'dark' : 'light';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.innerHTML = theme === 'dark'
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    const existing = readJson(STORAGE_KEY, null);
    const merged = Object.assign({}, DEFAULT_STORE, existing || {});
    merged.theme = theme;
    writeJson(STORAGE_KEY, merged);
  }

  // ==================== INTERACTIVE ZOOM LIGHTBOX ====================
  const ZOOM_STEPS = [75, 100, 140, 180, 230];
  let zoomIndex = 1;

  function applyZoomScale() {
    const canvas = document.querySelector('#zoomBody .th-zoom-canvas');
    const pctBtn = document.getElementById('zoomResetBtn');
    const pct = ZOOM_STEPS[zoomIndex];
    if (pctBtn) pctBtn.textContent = `${pct}%`;
    if (!canvas) return;
    const isPhone = window.innerWidth <= 680;
    const baseWidth = isPhone ? 620 : 840;
    canvas.style.width = `${Math.round((baseWidth * pct) / 100)}px`;
  }

  function openZoom(svgHtml, title) {
    const modal = document.getElementById('zoomModal');
    const titleEl = document.getElementById('zoomTitle');
    const bodyEl = document.getElementById('zoomBody');
    if (!modal || !bodyEl) return;
    if (titleEl) titleEl.textContent = title || 'Схема';
    zoomIndex = 1;
    bodyEl.innerHTML = `<div class="th-zoom-canvas">${svgHtml}</div>`;
    applyZoomScale();
    bodyEl.scrollTop = 0;
    bodyEl.scrollLeft = 0;
    modal.classList.remove('hidden');
  }

  function closeZoom() {
    const modal = document.getElementById('zoomModal');
    if (modal) modal.classList.add('hidden');
  }

  function initZoomModal() {
    const modal = document.getElementById('zoomModal');
    document.getElementById('zoomCloseBtn')?.addEventListener('click', closeZoom);
    document.getElementById('zoomInBtn')?.addEventListener('click', () => {
      if (zoomIndex < ZOOM_STEPS.length - 1) { zoomIndex += 1; applyZoomScale(); }
    });
    document.getElementById('zoomOutBtn')?.addEventListener('click', () => {
      if (zoomIndex > 0) { zoomIndex -= 1; applyZoomScale(); }
    });
    document.getElementById('zoomResetBtn')?.addEventListener('click', () => {
      zoomIndex = 1;
      applyZoomScale();
    });
    if (modal) {
      modal.addEventListener('click', e => { if (e.target === modal) closeZoom(); });
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeZoom();
    });
  }

  // ==================== RENDER THEORY, DIAGRAMS & TABLES ====================
  const ALL_DIAGRAMS = Object.assign({}, window.EP_DIAGRAMS || {}, window.EP_THEORY_DIAGRAMS || {});
  const GRAPH_POINTS = window.EP_THEORY_GRAPH_POINTS || {};
  const IS_TICKETS_PAGE = document.body?.dataset?.page === 'tickets';
  const PARTS = IS_TICKETS_PAGE
    ? (window.EP_TICKETS_PAGE_PARTS || [])
    : (window.EP_THEORY_PARTS || []);

  function getSvgViewBoxWidth(svgStr) {
    const match = svgStr.match(/viewBox="([^"]+)"/);
    if (!match) return 0;
    const nums = match[1].trim().split(/\s+/).map(Number);
    return Number.isFinite(nums[2]) ? nums[2] : 0;
  }

  function buildPointsLegend(points) {
    if (!Array.isArray(points) || !points.length) return '';
    return `
      <div class="th-points-legend" aria-label="Критические точки графика">
        <div class="th-points-title">Критические точки, которые нужно запомнить:</div>
        <ul class="th-points-list">
          ${points.map(pt => `
            <li class="th-point-row">
              <span class="th-point-sym tone-${pt.tone || 'primary'}">${pt.sym}</span>
              <span class="th-point-text">${pt.text}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  function hydrateDiagrams(root) {
    root.querySelectorAll('[data-diagram]').forEach(el => {
      const key = el.getAttribute('data-diagram');
      const caption = el.getAttribute('data-caption') || '';
      const svg = ALL_DIAGRAMS[key];
      if (!svg) return;

      const isWide = getSvgViewBoxWidth(svg) >= 540;
      const legendHtml = buildPointsLegend(GRAPH_POINTS[key]);

      el.innerHTML = `
        <div class="th-diagram-stage ${isWide ? 'is-wide-svg' : ''}" role="button" tabindex="0" aria-label="Увеличить: ${caption || 'схема'}">
          <div class="th-svg-scroll">${svg}</div>
          ${isWide ? '<div class="th-svg-mobile-hint" aria-hidden="true">⇄ Листайте схему • Нажмите для зума</div>' : ''}
          ${caption ? `<div class="th-diagram-caption">${caption} <span class="th-zoom-note">(нажмите для увеличения)</span></div>` : ''}
        </div>
        ${legendHtml}
      `;

      const stage = el.querySelector('.th-diagram-stage');
      if (!stage) return;

      // Avoid accidental zoom while user is horizontally swiping a wide SVG on mobile
      let touchStartX = 0;
      let touchMoved = false;
      stage.addEventListener('touchstart', e => {
        touchStartX = e.touches[0]?.clientX || 0;
        touchMoved = false;
      }, { passive: true });
      stage.addEventListener('touchmove', e => {
        const dx = Math.abs((e.touches[0]?.clientX || 0) - touchStartX);
        if (dx > 10) touchMoved = true;
      }, { passive: true });

      const triggerZoom = () => {
        if (touchMoved) { touchMoved = false; return; }
        openZoom(svg, caption || 'Схема');
      };
      stage.addEventListener('click', triggerZoom);
      stage.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openZoom(svg, caption || 'Схема');
        }
      });
    });
  }

  function enhanceTables(root) {
    const boxes = [];
    root.querySelectorAll('table.th-table').forEach(tbl => {
      if (tbl.closest('.th-table-box')) return;
      const cols = tbl.querySelectorAll('thead tr:first-child th, tr:first-child th, tr:first-child td').length;
      if (cols >= 4) tbl.classList.add('th-table-wide');

      const box = document.createElement('div');
      box.className = 'th-table-box';
      const wrap = document.createElement('div');
      wrap.className = 'th-table-wrap';
      const hint = document.createElement('div');
      hint.className = 'th-scroll-hint';
      hint.setAttribute('aria-hidden', 'true');
      hint.textContent = '⇄ Листайте таблицу влево-вправо';

      tbl.parentNode.insertBefore(box, tbl);
      wrap.appendChild(tbl);
      box.appendChild(wrap);
      box.appendChild(hint);
      boxes.push({ box, wrap });
    });

    const syncTableHints = () => {
      boxes.forEach(({ box, wrap }) => {
        box.classList.toggle('has-overflow', wrap.scrollWidth > wrap.clientWidth + 4);
      });
    };
    requestAnimationFrame(syncTableHints);
    window.addEventListener('resize', syncTableHints, { passive: true });
  }

  function renderTheory() {
    const tocEl = document.getElementById('theoryToc');
    const contentEl = document.getElementById('theoryContent');
    if (!tocEl || !contentEl) return;

    tocEl.innerHTML = PARTS.map(part => `
      <div class="th-toc-part" data-toc-part="${part.id}">
        <a class="th-toc-part-link" href="#${part.id}" data-target="${part.id}">
          <span class="th-toc-part-num">${part.num}.</span>
          <span>${part.title}</span>
        </a>
        <div class="th-toc-subs">
          ${part.sections.map(sec => `
            <a class="th-toc-sub" href="#${sec.id}" data-target="${sec.id}" data-part="${part.id}">${sec.title}</a>
          `).join('')}
        </div>
      </div>
    `).join('');

    contentEl.innerHTML = PARTS.map(part => `
      <article class="th-part" id="${part.id}" data-part-id="${part.id}">
        <header class="th-part-header">
          <span class="th-part-kicker">${part.num}</span>
          <h2>${part.title}</h2>
          <p class="th-part-sub">${part.subtitle}</p>
        </header>
        ${part.sections.map(sec => `
          <section class="th-section" id="${sec.id}" data-sec-id="${sec.id}">
            <h3>${sec.title}</h3>
            ${sec.html}
          </section>
        `).join('')}
      </article>
    `).join('');

    hydrateDiagrams(contentEl);
    hydrateUgoCards(contentEl);
    enhanceTables(contentEl);
  }

  function hydrateUgoCards(root) {
    root.querySelectorAll('.th-ugo-svg').forEach(el => {
      const title = el.getAttribute('data-ugo-title') || 'УГО';
      const svg = el.innerHTML;
      const trigger = () => openZoom(svg, `УГО — ${title}`);
      el.addEventListener('click', trigger);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  // ==================== GOST MARKING DECODER ====================
  const GOST_MAT = {
    'Г': 'Германий (Ge) — широкого применения',
    '1': 'Германий (Ge) — спец./военного назначения',
    'К': 'Кремний (Si) — широкого применения',
    '2': 'Кремний (Si) — спец./военного назначения',
    'А': 'Арсенид галлия / соединения галлия (GaAs / GaP)',
    '3': 'Арсенид галлия (GaAs) — спец./военного назначения',
    'И': 'Соединения индия (In)',
    '4': 'Соединения индия — спец. назначения'
  };

  const GOST_CLASS = {
    'Д': 'Диод (выпрямительный, импульсный или СВЧ)',
    'С': 'Стабилитрон / стабистор',
    'В': 'Варикап',
    'Л': 'Оптоэлектронный прибор (светодиод / излучатель)',
    'Т': 'Биполярный транзистор (БТ)',
    'П': 'Полевой транзистор (ПТ / JFET / MOSFET)',
    'У': 'Тиристор (тринистор / симистор)',
    'И': 'Туннельный / обращённый диод'
  };

  const GOST_BJT_SUB = {
    '1': 'маломощный (P < 0,3 Вт), низкочастотный (f < 3 МГц)',
    '2': 'маломощный (P < 0,3 Вт), среднечастотный (3–30 МГц)',
    '3': 'маломощный (P < 0,3 Вт), высокочастотный / СВЧ (f > 30 МГц)',
    '4': 'средней мощности (0,3–1,5 Вт), низкочастотный',
    '5': 'средней мощности (0,3–1,5 Вт), среднечастотный',
    '6': 'средней мощности (0,3–1,5 Вт), высокочастотный / СВЧ',
    '7': 'мощный (P > 1,5 Вт), низкочастотный',
    '8': 'мощный (P > 1,5 Вт), среднечастотный / низкочастотный',
    '9': 'мощный (P > 1,5 Вт), высокочастотный / СВЧ (f > 30 МГц)!'
  };

  function decodeGost(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase().replace(/\s+/g, '');
    if (code.length < 3) {
      return 'Введите маркировку длиной от 3 символов, например: <strong>КТ908А</strong>, <strong>АЛ102А</strong>, <strong>КС133А</strong>.';
    }
    const [m, c] = [code[0], code[1]];
    const digitsMatch = code.slice(2).match(/^(\d+)([А-ЯA-Z]*)$/);
    if (!GOST_MAT[m] || !GOST_CLASS[c] || !digitsMatch) {
      return `Код <code>${code}</code> не совпадает со стандартной 4-элементной схемой ОСТ 11 336.919 (1-й знак: Г/К/А/1/2/3, 2-й знак: Д/С/В/Л/Т/П/У/И, далее цифры и буква).`;
    }

    const [, numStr, suffix] = digitsMatch;
    const firstDigit = numStr[0];
    let detail = `<li><strong>Номер ${numStr}:</strong> подкласс и номер разработки прибора.</li>`;
    if (c === 'Т' && GOST_BJT_SUB[firstDigit]) {
      detail = `<li><strong>Цифра ${firstDigit} (${numStr}):</strong> ${GOST_BJT_SUB[firstDigit]}</li>`;
    } else if (c === 'С') {
      detail = `<li><strong>Номер ${numStr}:</strong> стабилитрон (для 1xx/2xx последние две цифры часто указывают U_ст × 10, напр. КС133 → 3,3 В; КС156 → 5,6 В).</li>`;
    } else if (c === 'Л') {
      detail = `<li><strong>Номер ${numStr}:</strong> 1xx — светодиод видимого/ИК спектра (АЛ102А — классический арсенид-галлиевый/фосфид-галлиевый светодиод).</li>`;
    }

    return `
      <strong>Расшифровка <code>${code}</code>:</strong>
      <ul style="margin:6px 0 0;padding-left:18px;">
        <li><strong>${m}:</strong> ${GOST_MAT[m]}</li>
        <li><strong>${c}:</strong> ${GOST_CLASS[c]}</li>
        ${detail}
        ${suffix ? `<li><strong>Буква ${suffix}:</strong> технологическая группа (разброс h₂₁, U_проб, цвета свечения и т.п.).</li>` : ''}
      </ul>
    `;
  }

  function initGostWidget() {
    const input = document.getElementById('gostInput');
    const out = document.getElementById('gostOutput');
    if (!input || !out) return;
    const update = () => { out.innerHTML = decodeGost(input.value); };
    input.addEventListener('input', update);
    document.querySelectorAll('[data-gost]').forEach(btn => {
      btn.addEventListener('click', () => {
        input.value = btn.getAttribute('data-gost');
        update();
      });
    });
    update();
  }

  // ==================== CHECKLIST ====================
  function initChecklist() {
    const wrap = document.getElementById('examChecklist');
    const statusEl = document.getElementById('checklistStatus');
    if (!wrap || !statusEl) return;

    const saved = readJson(CHECKLIST_KEY, {});
    const boxes = Array.from(wrap.querySelectorAll('input[type="checkbox"][data-chk]'));

    const refresh = () => {
      let done = 0;
      boxes.forEach(cb => {
        if (cb.checked) done += 1;
        cb.closest('.th-check-item')?.classList.toggle('checked', cb.checked);
      });
      statusEl.textContent = `Готовность: ${done} / ${boxes.length}` + (done === boxes.length ? ' — Вы готовы к зачёту!' : '');
    };

    boxes.forEach(cb => {
      const id = cb.getAttribute('data-chk');
      cb.checked = !!saved[id];
      cb.addEventListener('change', () => {
        saved[id] = cb.checked;
        writeJson(CHECKLIST_KEY, saved);
        refresh();
      });
    });
    refresh();
  }

  // ==================== SEARCH ====================
  function initSearch(closeDrawer) {
    const input = document.getElementById('theorySearch');
    const clearBtn = document.getElementById('theorySearchClear');
    const status = document.getElementById('searchStatus');
    if (!input || !status) return;

    let firstMatchEl = null;

    const runFilter = () => {
      const q = input.value.trim().toLowerCase();
      if (clearBtn) clearBtn.classList.toggle('hidden', !q);

      const parts = document.querySelectorAll('.th-part');
      const tocParts = document.querySelectorAll('.th-toc-part');
      firstMatchEl = null;

      if (!q) {
        parts.forEach(p => {
          p.classList.remove('hidden');
          p.querySelectorAll('.th-section').forEach(s => s.classList.remove('hidden'));
        });
        tocParts.forEach(tp => {
          tp.classList.remove('hidden');
          tp.querySelectorAll('.th-toc-sub').forEach(a => a.classList.remove('hidden'));
        });
        status.classList.add('hidden');
        return;
      }

      let matchedCount = 0;
      const matchedIds = new Set();

      parts.forEach(p => {
        let partMatches = 0;
        p.querySelectorAll('.th-section').forEach(s => {
          const hit = s.textContent.toLowerCase().includes(q);
          s.classList.toggle('hidden', !hit);
          if (hit) {
            if (!firstMatchEl) firstMatchEl = s;
            partMatches += 1;
            matchedCount += 1;
            matchedIds.add(s.id);
          }
        });
        p.classList.toggle('hidden', partMatches === 0);
      });

      tocParts.forEach(tp => {
        let tocHits = 0;
        tp.querySelectorAll('.th-toc-sub').forEach(a => {
          const hit = matchedIds.has(a.getAttribute('data-target'));
          a.classList.toggle('hidden', !hit);
          if (hit) tocHits += 1;
        });
        tp.classList.toggle('hidden', tocHits === 0);
      });

      status.textContent = matchedCount > 0 ? `Найдено разделов: ${matchedCount}` : 'Ничего не найдено';
      status.classList.remove('hidden');
    };

    input.addEventListener('input', runFilter);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && firstMatchEl) {
        e.preventDefault();
        if (window.innerWidth <= 1024 && closeDrawer) closeDrawer();
        firstMatchEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    clearBtn?.addEventListener('click', () => {
      input.value = '';
      runFilter();
      input.focus();
    });
  }

  // ==================== SCROLLSPY, DRAWER & NAVIGATION ====================
  function initScrollAndNav() {
    const bar = document.getElementById('readingProgress');
    const layout = document.getElementById('theoryLayout');
    const sidebar = document.getElementById('theorySidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const tocToggle = document.getElementById('tocToggleBtn');
    const tocClose = document.getElementById('tocCloseBtn');
    const desktopToggle = document.getElementById('sidebarCollapseBtn');
    const mobileCurrent = document.getElementById('mobileCurrentSection');
    const mobileTopBtn = document.getElementById('mobileTopBtn');
    const desktopTopBtn = document.getElementById('desktopTopBtn');

    // Desktop sidebar collapse persistence
    if (layout && desktopToggle) {
      try {
        if (localStorage.getItem(SIDEBAR_KEY) === '1') {
          layout.classList.add('sidebar-collapsed');
          desktopToggle.setAttribute('aria-expanded', 'false');
        }
      } catch (_) {}

      desktopToggle.addEventListener('click', () => {
        const collapsed = layout.classList.toggle('sidebar-collapsed');
        desktopToggle.setAttribute('aria-expanded', String(!collapsed));
        try { localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0'); } catch (_) {}
      });
    }

    const setDrawerOpen = open => {
      if (!sidebar) return;
      sidebar.classList.toggle('open', open);
      backdrop?.classList.toggle('open', open);
      document.body.classList.toggle('th-drawer-open', open);
      tocToggle?.setAttribute('aria-expanded', String(open));
    };

    tocToggle?.addEventListener('click', () => setDrawerOpen(!sidebar.classList.contains('open')));
    tocClose?.addEventListener('click', () => setDrawerOpen(false));
    backdrop?.addEventListener('click', () => setDrawerOpen(false));

    if (sidebar) {
      sidebar.addEventListener('click', e => {
        if (e.target.closest('a') && window.innerWidth <= 1024) setDrawerOpen(false);
      });

      // Swipe left on mobile drawer to close
      let swipeX = 0;
      sidebar.addEventListener('touchstart', e => {
        swipeX = e.touches[0]?.clientX || 0;
      }, { passive: true });
      sidebar.addEventListener('touchend', e => {
        const dx = (e.changedTouches[0]?.clientX || 0) - swipeX;
        if (dx < -60 && sidebar.classList.contains('open')) setDrawerOpen(false);
      }, { passive: true });
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && sidebar?.classList.contains('open')) setDrawerOpen(false);
    });

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    mobileTopBtn?.addEventListener('click', scrollToTop);
    desktopTopBtn?.addEventListener('click', scrollToTop);

    // Scrollspy & reading progress
    const sections = Array.from(document.querySelectorAll('.th-section'));
    const tocSubMap = new Map();
    const tocPartMap = new Map();
    document.querySelectorAll('.th-toc-sub[data-target]').forEach(a => tocSubMap.set(a.getAttribute('data-target'), a));
    document.querySelectorAll('.th-toc-part-link[data-target]').forEach(a => tocPartMap.set(a.getAttribute('data-target'), a));

    let activeSecId = null;
    let activePartId = null;
    let ticking = false;

    const updateOnScroll = () => {
      ticking = false;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      if (bar) bar.style.width = `${pct}%`;

      const showTop = y > 420;
      mobileTopBtn?.classList.toggle('hidden', !showTop);
      desktopTopBtn?.classList.toggle('hidden', !showTop);

      const offset = window.innerWidth <= 1024 ? 130 : 100;
      let currentSec = null;
      for (let i = 0; i < sections.length; i++) {
        const s = sections[i];
        if (s.classList.contains('hidden')) continue;
        if (s.getBoundingClientRect().top <= offset) currentSec = s;
        else break;
      }

      if (!currentSec) {
        if (mobileCurrent) mobileCurrent.textContent = document.body?.dataset?.startLabel || 'Начало учебника';
        if (activeSecId) tocSubMap.get(activeSecId)?.classList.remove('active');
        if (activePartId) tocPartMap.get(activePartId)?.classList.remove('active');
        activeSecId = null;
        activePartId = null;
        return;
      }

      const secId = currentSec.id;
      const partId = currentSec.closest('.th-part')?.id || null;

      if (secId !== activeSecId) {
        if (activeSecId) tocSubMap.get(activeSecId)?.classList.remove('active');
        const nextSub = tocSubMap.get(secId);
        if (nextSub) {
          nextSub.classList.add('active');
          if (window.innerWidth > 1024 && layout && !layout.classList.contains('sidebar-collapsed')) {
            nextSub.scrollIntoView({ block: 'nearest' });
          }
        }
        activeSecId = secId;
        if (mobileCurrent) {
          mobileCurrent.textContent = currentSec.querySelector('h3')?.textContent || 'Учебник теории';
        }
      }

      if (partId !== activePartId) {
        if (activePartId) tocPartMap.get(activePartId)?.classList.remove('active');
        if (partId) tocPartMap.get(partId)?.classList.add('active');
        activePartId = partId;
      }
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    }, { passive: true });

    updateOnScroll();
    return () => setDrawerOpen(false);
  }

  // ==================== BOOT ====================
  document.addEventListener('DOMContentLoaded', () => {
    setTheme(getTheme());
    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });

    initZoomModal();
    renderTheory();
    initGostWidget();
    initChecklist();
    const closeDrawer = initScrollAndNav();
    initSearch(closeDrawer);
  });
})();

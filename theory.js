(() => {
  'use strict';

  const STORAGE_KEY = 'ep_pdd_trainer_v1';
  const CHECKLIST_KEY = 'ep_theory_checklist_v1';

  // ==================== THEME SYNC ====================
  function getTheme() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.theme) return parsed.theme;
      }
    } catch (_) {}
    return 'light';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.innerHTML = theme === 'dark'
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      parsed.theme = theme;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    } catch (_) {}
  }

  // ==================== RENDER CONTENT & TOC ====================
  const ALL_DIAGRAMS = Object.assign({}, window.EP_DIAGRAMS || {}, window.EP_THEORY_DIAGRAMS || {});
  const PARTS = window.EP_THEORY_PARTS || [];

  function renderTheory() {
    const tocEl = document.getElementById('theoryToc');
    const contentEl = document.getElementById('theoryContent');
    if (!tocEl || !contentEl) return;

    let tocHtml = '';
    let contentHtml = '';

    PARTS.forEach(part => {
      tocHtml += `
        <div class="th-toc-part">
          <a class="th-toc-part-link" href="#${part.id}" data-target="${part.id}">
            <span class="th-toc-part-num">${part.num}.</span> ${part.title}
          </a>
          ${part.sections.map(sec => `
            <a class="th-toc-sub" href="#${sec.id}" data-target="${sec.id}">${sec.title}</a>
          `).join('')}
        </div>
      `;

      contentHtml += `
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
      `;
    });

    tocEl.innerHTML = tocHtml;
    contentEl.innerHTML = contentHtml;

    // Hydrate embedded SVG diagrams
    contentEl.querySelectorAll('[data-diagram]').forEach(el => {
      const key = el.getAttribute('data-diagram');
      const caption = el.getAttribute('data-caption') || '';
      const svg = ALL_DIAGRAMS[key];
      if (!svg) return;
      el.innerHTML = svg + (caption ? `<div class="th-diagram-caption">${caption} (нажмите для увеличения)</div>` : '');
      el.addEventListener('click', () => openZoom(svg, caption || 'Схема'));
    });

    // Wrap tables for horizontal scrolling on narrow viewports
    contentEl.querySelectorAll('table.th-table').forEach(tbl => {
      if (tbl.parentElement && !tbl.parentElement.classList.contains('th-table-wrap')) {
        const wrap = document.createElement('div');
        wrap.className = 'th-table-wrap';
        tbl.parentNode.insertBefore(wrap, tbl);
        wrap.appendChild(tbl);
      }
    });
  }

  // ==================== ZOOM LIGHTBOX ====================
  function openZoom(svgHtml, title) {
    const modal = document.getElementById('zoomModal');
    const titleEl = document.getElementById('zoomTitle');
    const bodyEl = document.getElementById('zoomBody');
    if (!modal || !bodyEl) return;
    if (titleEl) titleEl.textContent = title;
    bodyEl.innerHTML = svgHtml;
    modal.classList.remove('hidden');
  }

  function closeZoom() {
    const modal = document.getElementById('zoomModal');
    if (modal) modal.classList.add('hidden');
  }

  // ==================== GOST MARKING DECODER ====================
  function decodeGost(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase().replace(/\s+/g, '');
    if (code.length < 3) {
      return 'Введите маркировку длиной от 3 символов, например: <strong>КТ908А</strong>, <strong>АЛ102А</strong>, <strong>КС133А</strong>.';
    }

    const matMap = {
      'Г': 'Германий (Ge) — широкого применения',
      '1': 'Германий (Ge) — спец./военного назначения',
      'К': 'Кремний (Si) — широкого применения',
      '2': 'Кремний (Si) — спец./военного назначения',
      'А': 'Арсенид галлия / соединения галлия (GaAs / GaP)',
      '3': 'Арсенид галлия (GaAs) — спец./военного назначения',
      'И': 'Соединения индия (In)',
      '4': 'Соединения индия — спец. назначения'
    };

    const classMap = {
      'Д': 'Диод (выпрямительный, импульсный или СВЧ)',
      'С': 'Стабилитрон / стабистор',
      'В': 'Варикап',
      'Л': 'Оптоэлектронный прибор (светодиод / излучатель)',
      'Т': 'Биполярный транзистор (БТ)',
      'П': 'Полевой транзистор (ПТ / JFET / MOSFET)',
      'У': 'Тиристор (тринистор / симистор)',
      'И': 'Туннельный / обращённый диод'
    };

    const bjtSubMap = {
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

    const m = code[0];
    const c = code[1];
    const digitsMatch = code.slice(2).match(/^(\d+)([А-ЯA-Z]*)$/);

    if (!matMap[m] || !classMap[c] || !digitsMatch) {
      return `Код <code>${code}</code> не совпадает со стандартной 4-элементной схемой ОСТ 11 336.919 (1-й знак: Г/К/А/1/2/3, 2-й знак: Д/С/В/Л/Т/П/У/И, далее цифры и буква).`;
    }

    const numStr = digitsMatch[1];
    const suffix = digitsMatch[2];
    const firstDigit = numStr[0];

    let detail = '';
    if (c === 'Т' && bjtSubMap[firstDigit]) {
      detail = `<li><strong>Цифра ${firstDigit} (${numStr}):</strong> ${bjtSubMap[firstDigit]}</li>`;
    } else if (c === 'С') {
      detail = `<li><strong>Номер ${numStr}:</strong> стабилитрон (для 1xx/2xx последние две цифры часто указывают U_ст × 10, напр. КС133 → 3,3 В; КС156 → 5,6 В).</li>`;
    } else if (c === 'Л') {
      detail = `<li><strong>Номер ${numStr}:</strong> 1xx — светодиод видимого/ИК спектра (АЛ102А — классический арсенид-галлиевый/фосфид-галлиевый светодиод).</li>`;
    } else {
      detail = `<li><strong>Номер ${numStr}:</strong> подкласс и номер разработки прибора.</li>`;
    }

    return `
      <strong>Расшифровка <code>${code}</code>:</strong>
      <ul style="margin:6px 0 0;padding-left:18px;">
        <li><strong>${m}:</strong> ${matMap[m]}</li>
        <li><strong>${c}:</strong> ${classMap[c]}</li>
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

  // ==================== CHECKLIST PERSISTENCE ====================
  function initChecklist() {
    const wrap = document.getElementById('examChecklist');
    const statusEl = document.getElementById('checklistStatus');
    if (!wrap || !statusEl) return;

    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}') || {};
    } catch (_) {}

    const boxes = Array.from(wrap.querySelectorAll('input[type="checkbox"][data-chk]'));

    function refresh() {
      let done = 0;
      boxes.forEach(cb => {
        const label = cb.closest('.th-check-item');
        if (cb.checked) done += 1;
        if (label) label.classList.toggle('checked', cb.checked);
      });
      statusEl.textContent = `Готовность: ${done} / ${boxes.length}` + (done === boxes.length ? ' — Вы готовы к зачёту!' : '');
    }

    boxes.forEach(cb => {
      const id = cb.getAttribute('data-chk');
      cb.checked = !!saved[id];
      cb.addEventListener('change', () => {
        saved[id] = cb.checked;
        try { localStorage.setItem(CHECKLIST_KEY, JSON.stringify(saved)); } catch (_) {}
        refresh();
      });
    });

    refresh();
  }

  // ==================== FULL-TEXT SEARCH ====================
  function initSearch() {
    const input = document.getElementById('theorySearch');
    const status = document.getElementById('searchStatus');
    if (!input || !status) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      const parts = document.querySelectorAll('.th-part');
      if (!q) {
        parts.forEach(p => {
          p.classList.remove('hidden');
          p.querySelectorAll('.th-section').forEach(s => s.classList.remove('hidden'));
        });
        status.classList.add('hidden');
        return;
      }

      let matchedSections = 0;
      parts.forEach(p => {
        let partMatches = 0;
        p.querySelectorAll('.th-section').forEach(s => {
          const hit = s.textContent.toLowerCase().includes(q);
          s.classList.toggle('hidden', !hit);
          if (hit) { partMatches += 1; matchedSections += 1; }
        });
        p.classList.toggle('hidden', partMatches === 0);
      });

      status.textContent = matchedSections > 0
        ? `Найдено разделов: ${matchedSections}`
        : 'Ничего не найдено';
      status.classList.remove('hidden');
    });
  }

  // ==================== SCROLL PROGRESS & MOBILE TOC ====================
  function initScrollAndNav() {
    const bar = document.getElementById('readingProgress');
    const sidebar = document.getElementById('theorySidebar');
    const tocToggle = document.getElementById('tocToggleBtn');
    const tocClose = document.getElementById('tocCloseBtn');

    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      if (bar) bar.style.width = pct + '%';
    }, { passive: true });

    if (tocToggle && sidebar) {
      tocToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
    if (tocClose && sidebar) {
      tocClose.addEventListener('click', () => sidebar.classList.remove('open'));
    }
    if (sidebar) {
      sidebar.addEventListener('click', e => {
        if (e.target.closest('a') && window.innerWidth <= 960) {
          sidebar.classList.remove('open');
        }
      });
    }
  }

  // ==================== INIT ====================
  document.addEventListener('DOMContentLoaded', () => {
    setTheme(getTheme());
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(next);
      });
    }

    const zoomClose = document.getElementById('zoomCloseBtn');
    const zoomModal = document.getElementById('zoomModal');
    if (zoomClose) zoomClose.addEventListener('click', closeZoom);
    if (zoomModal) {
      zoomModal.addEventListener('click', e => { if (e.target === zoomModal) closeZoom(); });
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeZoom(); });

    renderTheory();
    initGostWidget();
    initChecklist();
    initSearch();
    initScrollAndNav();
  });
})();

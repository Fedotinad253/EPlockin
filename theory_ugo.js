// Часть XIII: Отдельный справочник УГО (условных графических обозначений) диодов и транзисторов по ГОСТ 2.730-73
window.EP_THEORY_PARTS = window.EP_THEORY_PARTS || [];

(() => {
  'use strict';

  function ugoCard({ name, code, junctions, badgeTone, cue, svg }) {
    return `
      <article class="th-ugo-card">
        <div class="th-ugo-head">
          <strong class="th-ugo-name">${name}</strong>
          <span class="th-ugo-code">${code}</span>
        </div>
        <div class="th-ugo-svg" role="button" tabindex="0" data-ugo-title="${name} (${code})" aria-label="Увеличить УГО: ${name}">
          ${svg}
        </div>
        <div class="th-ugo-meta">
          <span class="th-ugo-badge tone-${badgeTone || 'primary'}">${junctions}</span>
        </div>
        <p class="th-ugo-cue">${cue}</p>
      </article>
    `;
  }

  // ==================== 1. ДИОДЫ И ТИРИСТОРЫ ====================
  const DIODE_CARDS = [
    {
      name: 'Выпрямительный диод',
      code: 'VD',
      junctions: '1 p–n-переход',
      badgeTone: 'primary',
      cue: '<strong>Примета:</strong> треугольник (анод A) упирается в <strong>прямую</strong> чёрточку катода K. Ток идёт по стрелке треугольника (A → K).',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО выпрямительного диода">
          <line x1="18" y1="56" x2="66" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="66,34 108,56 66,78" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="108" y1="34" x2="108" y2="78" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <line x1="108" y1="56" x2="162" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="24" y="46" font-size="13" font-weight="700" fill="currentColor">A (+)</text>
          <text x="128" y="46" font-size="13" font-weight="700" fill="#2563eb">K (−)</text>
          <text x="90" y="99" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.72">прямой катод «|»</text>
        </svg>`
    },
    {
      name: 'Стабилитрон',
      code: 'VD',
      junctions: '1 p–n (обр. пробой)',
      badgeTone: 'warn',
      cue: '<strong>Примета:</strong> у катодной черты <strong>загиб на конце</strong> («клюшка»). Работает в <strong>обратном</strong> включении (плюс на K).',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО стабилитрона">
          <line x1="18" y1="56" x2="66" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="66,34 108,56 66,78" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M 93 26 L 108 34 L 108 78" fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="108" y1="56" x2="162" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="28" y="46" font-size="13" font-weight="700" fill="currentColor">A</text>
          <text x="140" y="46" font-size="13" font-weight="700" fill="#d97706">K</text>
          <text x="90" y="99" text-anchor="middle" font-size="11" fill="#d97706" font-weight="600">загиб катода</text>
        </svg>`
    },
    {
      name: 'Двусторонний стабилитрон',
      code: 'VD',
      junctions: '2 встречных p–n',
      badgeTone: 'warn',
      cue: '<strong>Примета:</strong> два встречных треугольника с общим катодом и симметричными загибами. Ограничивает импульсы обеих полярностей.',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО двустороннего стабилитрона">
          <line x1="16" y1="56" x2="54" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="54,37 88,56 54,75" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
          <polygon points="126,37 92,56 126,75" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M 79 27 L 90 35 L 90 77 L 101 85" fill="none" stroke="#d97706" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="126" y1="56" x2="164" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="90" y="102" text-anchor="middle" font-size="11" fill="#d97706" font-weight="600">симметричный пробой</text>
        </svg>`
    },
    {
      name: 'Диод Шоттки',
      code: 'VD',
      junctions: '0 p–n (металл–ПП)',
      badgeTone: 'teal',
      cue: '<strong>Примета:</strong> катодная черта с <strong>S-образными крючками</strong> («S» = Schottky). Нет накопления заряда, низкое <code>U_пр ≈ 0,2–0,4 В</code>.',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО диода Шоттки">
          <line x1="18" y1="56" x2="64" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="64,34 106,56 64,78" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M 118 42 L 118 33 L 106 33 L 106 79 L 94 79 L 94 70" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="106" y1="56" x2="162" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="28" y="46" font-size="13" font-weight="700" fill="currentColor">A</text>
          <text x="140" y="46" font-size="13" font-weight="700" fill="#059669">K</text>
          <text x="90" y="99" text-anchor="middle" font-size="11" fill="#059669" font-weight="600">катод в виде буквы «S»</text>
        </svg>`
    },
    {
      name: 'Варикап',
      code: 'VD',
      junctions: '1 p–n (управл. C_б)',
      badgeTone: 'primary',
      cue: '<strong>Примета:</strong> к катоду пририсована <strong>вторая обкладка конденсатора</strong>. При обратном напряжении меняет барьерную ёмкость (<code>10–40 пФ</code>).',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО варикапа">
          <line x1="18" y1="56" x2="62" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="62,34 102,56 62,78" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="102" y1="34" x2="102" y2="78" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <line x1="113" y1="34" x2="113" y2="78" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
          <line x1="113" y1="56" x2="162" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="28" y="46" font-size="13" font-weight="700" fill="currentColor">A</text>
          <text x="140" y="46" font-size="13" font-weight="700" fill="#2563eb">K</text>
          <text x="90" y="99" text-anchor="middle" font-size="11" fill="#2563eb" font-weight="600">двойная черта = конденсатор</text>
        </svg>`
    },
    {
      name: 'Туннельный диод',
      code: 'VD',
      junctions: '1 вырожденный p–n',
      badgeTone: 'danger',
      cue: '<strong>Примета:</strong> катод в виде <strong>квадратной скобки «]»</strong>, охватывающей вершину треугольника. Имеет падающий участок N-образной ВАХ.',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО туннельного диода">
          <line x1="18" y1="56" x2="64" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="64,34 106,56 64,78" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M 95 34 L 106 34 L 106 78 L 95 78" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="106" y1="56" x2="162" y2="56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="28" y="46" font-size="13" font-weight="700" fill="currentColor">A</text>
          <text x="140" y="46" font-size="13" font-weight="700" fill="#dc2626">K</text>
          <text x="90" y="99" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="600">скобка «]» к треугольнику</text>
        </svg>`
    },
    {
      name: 'Светодиод (LED)',
      code: 'VD / HL',
      junctions: '1 p–n (GaAs / GaP)',
      badgeTone: 'teal',
      cue: '<strong>Примета:</strong> две параллельные стрелки <strong>НАРУЖУ от диода</strong> (излучает свет). Включается в прямом направлении (пример: <code>АЛ102А</code>).',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО светодиода">
          <defs>
            <marker id="ugo-led" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
            </marker>
          </defs>
          <line x1="18" y1="62" x2="64" y2="62" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="64,42 104,62 64,82" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="104" y1="42" x2="104" y2="82" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="104" y1="62" x2="162" y2="62" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="88" y1="34" x2="106" y2="16" stroke="#059669" stroke-width="2.2" marker-end="url(#ugo-led)"/>
          <line x1="104" y1="38" x2="122" y2="20" stroke="#059669" stroke-width="2.2" marker-end="url(#ugo-led)"/>
          <text x="26" y="52" font-size="13" font-weight="700" fill="currentColor">A</text>
          <text x="142" y="52" font-size="13" font-weight="700" fill="currentColor">K</text>
          <text x="90" y="101" text-anchor="middle" font-size="11" fill="#059669" font-weight="600">стрелки НАРУЖУ = излучает</text>
        </svg>`
    },
    {
      name: 'Фотодиод',
      code: 'VD / BL',
      junctions: '1 p–n (приёмник)',
      badgeTone: 'primary',
      cue: '<strong>Примета:</strong> две параллельные стрелки <strong>ВНУТРЬ на диод</strong> (принимает свет). В фотодиодном режиме включён <strong>обратно</strong>.',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО фотодиода">
          <defs>
            <marker id="ugo-pd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
          </defs>
          <line x1="18" y1="62" x2="64" y2="62" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="64,42 104,62 64,82" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="104" y1="42" x2="104" y2="82" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="104" y1="62" x2="162" y2="62" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="106" y1="14" x2="88" y2="32" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ugo-pd)"/>
          <line x1="122" y1="18" x2="104" y2="36" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ugo-pd)"/>
          <text x="26" y="52" font-size="13" font-weight="700" fill="currentColor">A</text>
          <text x="142" y="52" font-size="13" font-weight="700" fill="currentColor">K</text>
          <text x="90" y="101" text-anchor="middle" font-size="11" fill="#2563eb" font-weight="600">стрелки ВНУТРЬ = ловит свет</text>
        </svg>`
    },
    {
      name: 'Тиристор (тринистор, SCR)',
      code: 'VS',
      junctions: '3 p–n (p–n–p–n)',
      badgeTone: 'danger',
      cue: '<strong>Примета:</strong> диод с <strong>третьим наклонным выводом УЭ</strong> (управляющий электрод) от катода. Открывается импульсом и защёлкивается.',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО тиристора тринистора">
          <line x1="18" y1="48" x2="64" y2="48" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="64,28 106,48 64,68" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="106" y1="28" x2="106" y2="68" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="106" y1="48" x2="162" y2="48" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polyline points="106,60 124,84 156,84" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="26" y="38" font-size="13" font-weight="700" fill="currentColor">A</text>
          <text x="142" y="38" font-size="13" font-weight="700" fill="currentColor">K</text>
          <text x="134" y="99" font-size="12" font-weight="700" fill="#dc2626">УЭ</text>
        </svg>`
    },
    {
      name: 'Симистор (Triac)',
      code: 'VS',
      junctions: '5 слоёв (двунаправл.)',
      badgeTone: 'danger',
      cue: '<strong>Примета:</strong> <strong>два встречно-параллельных диода</strong> с одним выводом УЭ. Проводит переменный ток в обе стороны (диммеры 220 В).',
      svg: `
        <svg viewBox="0 0 180 112" class="ep-svg" role="img" aria-label="УГО симистора">
          <line x1="16" y1="48" x2="54" y2="48" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="54" y1="22" x2="54" y2="74" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="114" y1="22" x2="114" y2="74" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="54,24 114,36 54,48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="114,48 54,60 114,72" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="114" y1="48" x2="164" y2="48" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <polyline points="114,64 130,86 158,86" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="20" y="38" font-size="12" font-weight="700" fill="currentColor">A1</text>
          <text x="142" y="38" font-size="12" font-weight="700" fill="currentColor">A2</text>
          <text x="136" y="101" font-size="12" font-weight="700" fill="#dc2626">УЭ</text>
        </svg>`
    }
  ];

  // ==================== 2. БИПОЛЯРНЫЕ ТРАНЗИСТОРЫ ====================
  const BJT_CARDS = [
    {
      name: 'БТ структуры NPN',
      code: 'VT',
      junctions: '2 p–n-перехода',
      badgeTone: 'primary',
      cue: '<strong>Примета:</strong> вертикальная черта <strong>Б</strong>, наклонный <strong>К</strong> без стрелки, наклонный <strong>Э</strong> со стрелкой <strong>НАРУЖУ</strong> («Не Проникает Навнутрь» = NPN).',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО биполярного NPN транзистора">
          <defs>
            <marker id="ugo-npn" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
          </defs>
          <circle cx="92" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <line x1="20" y1="58" x2="76" y2="58" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="76" y1="33" x2="76" y2="83" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>
          <!-- Collector -->
          <polyline points="76,47 112,26 112,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Emitter with outward arrow -->
          <line x1="76" y1="69" x2="108" y2="88" stroke="#2563eb" stroke-width="2.6" marker-end="url(#ugo-npn)"/>
          <line x1="112" y1="90" x2="112" y2="108" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="26" y="48" font-size="13" font-weight="700" fill="currentColor">Б</text>
          <text x="122" y="23" font-size="13" font-weight="700" fill="currentColor">К</text>
          <text x="122" y="102" font-size="13" font-weight="700" fill="#2563eb">Э (наружу)</text>
        </svg>`
    },
    {
      name: 'БТ структуры PNP',
      code: 'VT',
      junctions: '2 p–n-перехода',
      badgeTone: 'danger',
      cue: '<strong>Примета:</strong> стрелка эмиттера направлена <strong>ВНУТРЬ к базе</strong> («Показывает На Палочку» = PNP). Напряжения <code>U_бэ</code> и <code>U_кэ</code> отрицательны.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО биполярного PNP транзистора">
          <defs>
            <marker id="ugo-pnp" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
            </marker>
          </defs>
          <circle cx="92" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <line x1="20" y1="58" x2="76" y2="58" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="76" y1="33" x2="76" y2="83" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>
          <!-- Collector -->
          <polyline points="76,47 112,26 112,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Emitter with inward arrow -->
          <line x1="112" y1="90" x2="80" y2="71" stroke="#dc2626" stroke-width="2.6" marker-end="url(#ugo-pnp)"/>
          <line x1="112" y1="90" x2="112" y2="108" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="26" y="48" font-size="13" font-weight="700" fill="currentColor">Б</text>
          <text x="122" y="23" font-size="13" font-weight="700" fill="currentColor">К</text>
          <text x="122" y="102" font-size="13" font-weight="700" fill="#dc2626">Э (внутрь)</text>
        </svg>`
    },
    {
      name: 'Транзистор Дарлингтона (составной)',
      code: 'VT',
      junctions: '4 p–n (2 БТ вместе)',
      badgeTone: 'teal',
      cue: '<strong>Примета:</strong> <strong>два БТ в одном круге</strong>: коллекторы объединены, эмиттер 1-го идёт в базу 2-го. <code>β_общ ≈ β₁·β₂</code> (напр. <code>КТ972А</code>), <code>U_бэ ≈ 1,4 В</code>.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО составного транзистора Дарлингтона">
          <defs>
            <marker id="ugo-darl" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
            </marker>
          </defs>
          <circle cx="92" cy="58" r="42" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <!-- Q1 -->
          <line x1="16" y1="52" x2="64" y2="52" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="64" y1="36" x2="64" y2="66" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
          <polyline points="64,44 88,28 118,28" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>
          <line x1="64" y1="59" x2="88" y2="70" stroke="#059669" stroke-width="2.2" marker-end="url(#ugo-darl)"/>
          <!-- Q2 -->
          <line x1="94" y1="56" x2="94" y2="86" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
          <polyline points="94,63 118,46 118,10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="118" cy="28" r="2.6" fill="currentColor"/>
          <line x1="94" y1="78" x2="115" y2="90" stroke="#059669" stroke-width="2.2" marker-end="url(#ugo-darl)"/>
          <line x1="118" y1="92" x2="118" y2="109" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          <text x="20" y="44" font-size="12" font-weight="700" fill="currentColor">Б</text>
          <text x="128" y="22" font-size="12" font-weight="700" fill="currentColor">К</text>
          <text x="128" y="106" font-size="12" font-weight="700" fill="#059669">Э</text>
        </svg>`
    },
    {
      name: 'Фототранзистор (NPN)',
      code: 'VT',
      junctions: '2 p–n (свет → I_б)',
      badgeTone: 'primary',
      cue: '<strong>Примета:</strong> обычный БТ (часто <strong>без вывода базы</strong>) с двумя стрелками света <strong>ВНУТРЬ</strong>. Фототок усиливается в <code>β</code> раз (в оптопарах).',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО фототранзистора">
          <defs>
            <marker id="ugo-pt-l" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
            <marker id="ugo-pt-e" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
            </marker>
          </defs>
          <circle cx="98" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <line x1="82" y1="33" x2="82" y2="83" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>
          <polyline points="82,47 118,26 118,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="82" y1="69" x2="114" y2="88" stroke="currentColor" stroke-width="2.4" marker-end="url(#ugo-pt-e)"/>
          <line x1="118" y1="90" x2="118" y2="108" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Light arrows inward -->
          <line x1="24" y1="32" x2="54" y2="48" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ugo-pt-l)"/>
          <line x1="20" y1="50" x2="50" y2="66" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ugo-pt-l)"/>
          <text x="128" y="23" font-size="13" font-weight="700" fill="currentColor">К</text>
          <text x="128" y="102" font-size="13" font-weight="700" fill="currentColor">Э</text>
          <text x="20" y="96" font-size="11" font-weight="600" fill="#2563eb">hν (свет)</text>
        </svg>`
    }
  ];

  // ==================== 3. ПОЛЕВЫЕ ТРАНЗИСТОРЫ И IGBT ====================
  const FET_CARDS = [
    {
      name: 'JFET с n-каналом',
      code: 'VT',
      junctions: '1 p–n (управл.)',
      badgeTone: 'primary',
      cue: '<strong>Примета:</strong> затвор <strong>упирается в канал БЕЗ зазора</strong>, стрелка <strong>ВНУТРЬ к каналу</strong> = <code>n-канал</code>. При <code>U_зи = 0</code> открыт, запирается минусом.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО полевого транзистора JFET с n-каналом">
          <defs>
            <marker id="ugo-jfet-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
          </defs>
          <circle cx="94" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <!-- Solid channel -->
          <line x1="80" y1="28" x2="80" y2="88" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>
          <!-- Drain & Source -->
          <polyline points="80,36 116,36 116,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <polyline points="80,80 116,80 116,108" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Gate touching channel, arrow INWARD -->
          <line x1="20" y1="74" x2="77" y2="74" stroke="#2563eb" stroke-width="2.6" marker-end="url(#ugo-jfet-n)"/>
          <text x="24" y="64" font-size="13" font-weight="700" fill="#2563eb">З</text>
          <text x="126" y="23" font-size="13" font-weight="700" fill="currentColor">С</text>
          <text x="126" y="102" font-size="13" font-weight="700" fill="currentColor">И</text>
          <text x="34" y="104" font-size="10.5" font-weight="600" fill="#2563eb">без зазора, внутрь</text>
        </svg>`
    },
    {
      name: 'JFET с p-каналом',
      code: 'VT',
      junctions: '1 p–n (управл.)',
      badgeTone: 'danger',
      cue: '<strong>Примета:</strong> затвор <strong>БЕЗ зазора</strong>, стрелка <strong>НАРУЖУ от канала</strong> = <code>p-канал</code>. При <code>U_зи = 0</code> открыт, запирается плюсом.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО полевого транзистора JFET с p-каналом">
          <defs>
            <marker id="ugo-jfet-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
            </marker>
          </defs>
          <circle cx="94" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <line x1="80" y1="28" x2="80" y2="88" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>
          <polyline points="80,36 116,36 116,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <polyline points="80,80 116,80 116,108" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Gate touching channel, arrow OUTWARD -->
          <line x1="80" y1="74" x2="48" y2="74" stroke="#dc2626" stroke-width="2.6" marker-end="url(#ugo-jfet-p)"/>
          <line x1="20" y1="74" x2="48" y2="74" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>
          <text x="24" y="64" font-size="13" font-weight="700" fill="#dc2626">З</text>
          <text x="126" y="23" font-size="13" font-weight="700" fill="currentColor">С</text>
          <text x="126" y="102" font-size="13" font-weight="700" fill="currentColor">И</text>
          <text x="34" y="104" font-size="10.5" font-weight="600" fill="#dc2626">без зазора, наружу</text>
        </svg>`
    },
    {
      name: 'МДП (MOSFET) со встроенным n-каналом',
      code: 'VT',
      junctions: '0 p–n на затворе (SiO₂)',
      badgeTone: 'primary',
      cue: '<strong>Примета:</strong> затвор <strong>с зазором</strong> (диэлектрик) + канал <strong>СПЛОШНОЙ</strong> + стрелка подложки <strong>ВНУТРЬ</strong>. Работает в режимах обеднения и обогащения.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО МДП транзистора со встроенным n-каналом">
          <defs>
            <marker id="ugo-dep-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
          </defs>
          <circle cx="94" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <!-- Isolated gate with gap -->
          <polyline points="18,78 68,78 68,30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Gap highlight -->
          <rect x="70.5" y="30" width="8.5" height="54" fill="#2563eb" fill-opacity="0.14"/>
          <!-- Solid built-in channel -->
          <line x1="82" y1="28" x2="82" y2="88" stroke="#2563eb" stroke-width="3.4" stroke-linecap="round"/>
          <!-- Drain & Source -->
          <polyline points="82,36 118,36 118,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <polyline points="82,80 118,80 118,108" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Substrate arrow INWARD (left toward channel) -->
          <line x1="118" y1="58" x2="85" y2="58" stroke="#2563eb" stroke-width="2.3" marker-end="url(#ugo-dep-n)"/>
          <line x1="118" y1="58" x2="118" y2="80" stroke="currentColor" stroke-width="2"/>
          <circle cx="118" cy="80" r="2.5" fill="currentColor"/>
          <text x="24" y="68" font-size="13" font-weight="700" fill="currentColor">З</text>
          <text x="128" y="23" font-size="13" font-weight="700" fill="currentColor">С</text>
          <text x="128" y="102" font-size="13" font-weight="700" fill="currentColor">И</text>
          <text x="14" y="104" font-size="10.5" font-weight="600" fill="#2563eb">зазор + сплошная, внутрь</text>
        </svg>`
    },
    {
      name: 'МДП (MOSFET) со встроенным p-каналом',
      code: 'VT',
      junctions: '0 p–n на затворе (SiO₂)',
      badgeTone: 'danger',
      cue: '<strong>Примета:</strong> затвор <strong>с зазором</strong> + канал <strong>СПЛОШНОЙ</strong> + стрелка подложки <strong>НАРУЖУ</strong> = <code>p-канал</code>.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО МДП транзистора со встроенным p-каналом">
          <defs>
            <marker id="ugo-dep-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
            </marker>
          </defs>
          <circle cx="94" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <polyline points="18,78 68,78 68,30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="70.5" y="30" width="8.5" height="54" fill="#dc2626" fill-opacity="0.14"/>
          <line x1="82" y1="28" x2="82" y2="88" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>
          <polyline points="82,36 118,36 118,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <polyline points="82,80 118,80 118,108" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Substrate arrow OUTWARD (right away from channel) -->
          <line x1="82" y1="58" x2="115" y2="58" stroke="#dc2626" stroke-width="2.3" marker-end="url(#ugo-dep-p)"/>
          <line x1="118" y1="58" x2="118" y2="80" stroke="currentColor" stroke-width="2"/>
          <circle cx="118" cy="80" r="2.5" fill="currentColor"/>
          <text x="24" y="68" font-size="13" font-weight="700" fill="currentColor">З</text>
          <text x="128" y="23" font-size="13" font-weight="700" fill="currentColor">С</text>
          <text x="128" y="102" font-size="13" font-weight="700" fill="currentColor">И</text>
          <text x="14" y="104" font-size="10.5" font-weight="600" fill="#dc2626">зазор + сплошная, наружу</text>
        </svg>`
    },
    {
      name: 'МДП (MOSFET) с индуцированным n-каналом',
      code: 'VT',
      junctions: '0 p–n на затворе (SiO₂)',
      badgeTone: 'teal',
      cue: '<strong>Примета:</strong> затвор <strong>с зазором</strong> + канал <strong>ПУНКТИРНЫЙ (3 штриха)</strong> + стрелка <strong>ВНУТРЬ</strong>. При <code>U_зи = 0</code> закрыт, открывается при <code>U_зи &gt; U_пор</code>.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО МДП транзистора с индуцированным n-каналом">
          <defs>
            <marker id="ugo-ind-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
            </marker>
          </defs>
          <circle cx="94" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <polyline points="18,78 68,78 68,30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="70.5" y="30" width="8.5" height="54" fill="#059669" fill-opacity="0.14"/>
          <!-- Dashed induced channel: 3 clear segments -->
          <line x1="82" y1="28" x2="82" y2="43" stroke="#059669" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="82" y1="50" x2="82" y2="66" stroke="#059669" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="82" y1="73" x2="82" y2="88" stroke="#059669" stroke-width="3.6" stroke-linecap="round"/>
          <polyline points="82,36 118,36 118,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <polyline points="82,80 118,80 118,108" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="118" y1="58" x2="85" y2="58" stroke="#059669" stroke-width="2.3" marker-end="url(#ugo-ind-n)"/>
          <line x1="118" y1="58" x2="118" y2="80" stroke="currentColor" stroke-width="2"/>
          <circle cx="118" cy="80" r="2.5" fill="currentColor"/>
          <text x="24" y="68" font-size="13" font-weight="700" fill="currentColor">З</text>
          <text x="128" y="23" font-size="13" font-weight="700" fill="currentColor">С</text>
          <text x="128" y="102" font-size="13" font-weight="700" fill="currentColor">И</text>
          <text x="14" y="104" font-size="10.5" font-weight="600" fill="#059669">зазор + пунктир, внутрь</text>
        </svg>`
    },
    {
      name: 'МДП (MOSFET) с индуцированным p-каналом',
      code: 'VT',
      junctions: '0 p–n на затворе (SiO₂)',
      badgeTone: 'warn',
      cue: '<strong>Примета:</strong> затвор <strong>с зазором</strong> + канал <strong>ПУНКТИРНЫЙ (3 штриха)</strong> + стрелка <strong>НАРУЖУ</strong>. Открывается отрицательным <code>U_зи &lt; U_пор</code>.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО МДП транзистора с индуцированным p-каналом">
          <defs>
            <marker id="ugo-ind-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
            </marker>
          </defs>
          <circle cx="94" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <polyline points="18,78 68,78 68,30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="70.5" y="30" width="8.5" height="54" fill="#d97706" fill-opacity="0.14"/>
          <line x1="82" y1="28" x2="82" y2="43" stroke="#d97706" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="82" y1="50" x2="82" y2="66" stroke="#d97706" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="82" y1="73" x2="82" y2="88" stroke="#d97706" stroke-width="3.6" stroke-linecap="round"/>
          <polyline points="82,36 118,36 118,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <polyline points="82,80 118,80 118,108" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="82" y1="58" x2="115" y2="58" stroke="#d97706" stroke-width="2.3" marker-end="url(#ugo-ind-p)"/>
          <line x1="118" y1="58" x2="118" y2="80" stroke="currentColor" stroke-width="2"/>
          <circle cx="118" cy="80" r="2.5" fill="currentColor"/>
          <text x="24" y="68" font-size="13" font-weight="700" fill="currentColor">З</text>
          <text x="128" y="23" font-size="13" font-weight="700" fill="currentColor">С</text>
          <text x="128" y="102" font-size="13" font-weight="700" fill="currentColor">И</text>
          <text x="14" y="104" font-size="10.5" font-weight="600" fill="#d97706">зазор + пунктир, наружу</text>
        </svg>`
    },
    {
      name: 'IGBT (гибрид MOSFET + БТ)',
      code: 'VT',
      junctions: 'Изолир. затвор + БТ',
      badgeTone: 'primary',
      cue: '<strong>Примета:</strong> слева <strong>изолированный затвор с зазором</strong> (как у MOSFET), а справа <strong>наклонные К и Э со стрелкой</strong> (как у БТ). Мощные инверторы.',
      svg: `
        <svg viewBox="0 0 180 116" class="ep-svg" role="img" aria-label="УГО IGBT транзистора">
          <defs>
            <marker id="ugo-igbt" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
          </defs>
          <circle cx="94" cy="58" r="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
          <!-- Isolated gate left -->
          <polyline points="18,78 68,78 68,32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="70.5" y="32" width="8.5" height="52" fill="#2563eb" fill-opacity="0.14"/>
          <!-- BJT-like base bar + slanted C & E -->
          <line x1="82" y1="32" x2="82" y2="84" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>
          <polyline points="82,46 116,26 116,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="82" y1="70" x2="112" y2="88" stroke="#2563eb" stroke-width="2.6" marker-end="url(#ugo-igbt)"/>
          <line x1="116" y1="90" x2="116" y2="108" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <text x="24" y="68" font-size="13" font-weight="700" fill="currentColor">З</text>
          <text x="126" y="23" font-size="13" font-weight="700" fill="currentColor">К</text>
          <text x="126" y="102" font-size="13" font-weight="700" fill="#2563eb">Э</text>
          <text x="18" y="104" font-size="10.5" font-weight="600" fill="#2563eb">зазор + ножки БТ</text>
        </svg>`
    }
  ];

  window.EP_THEORY_PARTS.push({
    id: 'part-13',
    num: 'Часть XIII',
    title: 'Справочник УГО: диоды и транзисторы',
    subtitle: '21 условное графическое обозначение по ГОСТ 2.730-73 — с подписями выводов, числом p–n-переходов и приметами для опознания за 1 секунду',
    topicId: 'diodes',
    sections: [
      {
        id: 'p13-diodes',
        title: '13.1. УГО диодов и тиристоров (10 приборов)',
        html: `
          <p>У всех диодов треугольник — это <strong>анод (A)</strong>, а вертикальная черта — <strong>катод (K)</strong>. Тип диода почти всегда зашифрован в <strong>форме катодной черты</strong> или в <strong>стрелках света</strong>. Нажми на любую карточку, чтобы увеличить символ.</p>
          <div class="th-ugo-grid">
            ${DIODE_CARDS.map(ugoCard).join('')}
          </div>
        `
      },
      {
        id: 'p13-bjt',
        title: '13.2. УГО биполярных транзисторов (БТ)',
        html: `
          <p>У биполярного транзистора 3 вывода: вертикальная палочка — <strong>База (Б)</strong>, наклонный вывод со стрелкой — <strong>Эмиттер (Э)</strong>, наклонный вывод без стрелки — <strong>Коллектор (К)</strong>.</p>
          <div class="th-ugo-grid">
            ${BJT_CARDS.map(ugoCard).join('')}
          </div>
        `
      },
      {
        id: 'p13-fet',
        title: '13.3. УГО полевых транзисторов (JFET, МДП/MOSFET) и IGBT',
        html: `
          <p>У полевого транзистора выводы называются <strong>Затвор (З)</strong>, <strong>Сток (С)</strong>, <strong>Исток (И)</strong>. Сначала смотри на <strong>зазор у затвора</strong> (нет = JFET, есть = МДП), затем на <strong>линию канала</strong> (сплошная = встроенный, пунктир = индуцированный), затем на <strong>стрелку</strong> (внутрь = n-канал, наружу = p-канал).</p>
          <div class="th-ugo-grid">
            ${FET_CARDS.map(ugoCard).join('')}
          </div>
        `
      },
      {
        id: 'p13-cheat',
        title: '13.4. Шпаргалка: как читать любое УГО за 5 секунд',
        html: `
          <div class="th-callout th-callout-exam">
            <strong>4 железных правила на зачёт:</strong>
            <ul>
              <li><strong>Диод — смотри на катод:</strong> прямая <code>|</code> = обычный; загиб <code>┐</code> = стабилитрон; буква <code>S</code> = Шоттки; две черты <code>||</code> = варикап; скобка <code>]</code> = туннельный; стрелки наружу = LED; стрелки внутрь = фотодиод; наклонная 3-я нога УЭ = тиристор.</li>
              <li><strong>БТ — смотри на стрелку эмиттера:</strong> <strong>наружу</strong> = <code>NPN</code>, <strong>внутрь</strong> = <code>PNP</code> (стрелка всегда идёт от <code>p</code> к <code>n</code>).</li>
              <li><strong>ПТ — смотри на стрелку канала:</strong> <strong>внутрь к каналу</strong> = <code>n-канал</code>, <strong>наружу от канала</strong> = <code>p-канал</code> (та же физика: стрелка от <code>p</code> к <code>n</code>!).</li>
              <li><strong>ПТ — зазор и пунктир:</strong> без зазора = <code>JFET (1 p–n)</code>; зазор + сплошная = <code>МДП встроенный</code>; зазор + пунктир (3 штриха) = <code>МДП индуцированный</code>; зазор + наклонные ножки БТ = <code>IGBT</code>.</li>
            </ul>
          </div>
        `
      }
    ]
  });
})();

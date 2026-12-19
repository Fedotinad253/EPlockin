// Crisp vector SVG diagrams for the standalone EP Theory textbook page (theory.html)
// Complements window.EP_DIAGRAMS from diagrams.js with full physics, VAX, rectifier, BJT, MOSFET & thyristor visuals.
window.EP_THEORY_DIAGRAMS = {
  // 1. Зонные диаграммы: проводник, полупроводник, диэлектрик
  bands_compare: `
    <svg viewBox="0 0 640 230" class="ep-svg" role="img" aria-label="Сравнение зонных диаграмм проводника, полупроводника и диэлектрика">
      <defs>
        <marker id="td-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Energy axis -->
      <line x1="36" y1="200" x2="36" y2="20" stroke="currentColor" stroke-width="2" marker-end="url(#td-arr)"/>
      <text x="16" y="32" font-family="serif" font-style="italic" font-size="18" fill="currentColor">W</text>

      <!-- Conductor -->
      <g transform="translate(65,0)">
        <rect x="0" y="50" width="145" height="65" rx="4" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.8"/>
        <rect x="0" y="95" width="145" height="75" rx="4" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.8" fill-opacity="0.75"/>
        <text x="72" y="77" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Зона проводимости</text>
        <text x="72" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="var(--primary, #2563eb)">Перекрытие (ΔW = 0)</text>
        <text x="72" y="145" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Валентная зона</text>
        <text x="72" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Проводник</text>
        <text x="72" y="213" text-anchor="middle" font-size="11" fill="var(--text-soft, #64748b)">ρ &lt; 10⁻⁴ Ом·см</text>
      </g>

      <!-- Semiconductor -->
      <g transform="translate(250,0)">
        <rect x="0" y="38" width="145" height="48" rx="4" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.8"/>
        <text x="72" y="66" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Зона проводимости</text>
        <!-- Fermi level -->
        <line x1="0" y1="107" x2="145" y2="107" stroke="var(--warning, #d97706)" stroke-width="1.6" stroke-dasharray="6 4"/>
        <text x="150" y="111" font-size="11" font-weight="700" fill="var(--warning, #d97706)">W_F</text>
        <!-- Gap -->
        <line x1="18" y1="88" x2="18" y2="126" stroke="currentColor" stroke-width="1.4" marker-start="url(#td-arr)" marker-end="url(#td-arr)"/>
        <text x="76" y="102" text-anchor="middle" font-size="11" fill="currentColor">ΔW ≈ 0,7–1,4 эВ</text>
        <rect x="0" y="128" width="145" height="42" rx="4" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.8"/>
        <text x="72" y="153" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Валентная зона</text>
        <text x="72" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Полупроводник</text>
        <text x="72" y="213" text-anchor="middle" font-size="11" fill="var(--text-soft, #64748b)">ρ = 10⁻⁴…10¹⁰ Ом·см</text>
      </g>

      <!-- Insulator -->
      <g transform="translate(450,0)">
        <rect x="0" y="26" width="145" height="36" rx="4" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.8"/>
        <text x="72" y="49" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Зона проводимости</text>
        <line x1="18" y1="65" x2="18" y2="137" stroke="currentColor" stroke-width="1.4" marker-start="url(#td-arr)" marker-end="url(#td-arr)"/>
        <text x="82" y="104" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--danger, #dc2626)">ΔW &gt; 3–5 эВ</text>
        <rect x="0" y="140" width="145" height="30" rx="4" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.8"/>
        <text x="72" y="160" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Валентная зона</text>
        <text x="72" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Диэлектрик</text>
        <text x="72" y="213" text-anchor="middle" font-size="11" fill="var(--text-soft, #64748b)">ρ &gt; 10¹⁰ Ом·см</text>
      </g>
    </svg>
  `,

  // 2. Донорный (n-тип) и акцепторный (p-тип) полупроводники на зонной диаграмме
  bands_donor_acceptor: `
    <svg viewBox="0 0 600 245" class="ep-svg" role="img" aria-label="Зонные диаграммы n-типа и p-типа полупроводников">
      <defs>
        <marker id="td-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Left: n-type (Donor) -->
      <g transform="translate(24,10)">
        <text x="125" y="16" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">n-тип (донорный: P, As, Sb)</text>
        <line x1="28" y1="205" x2="28" y2="28" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr2)"/>
        <rect x="36" y="34" width="195" height="34" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.8"/>
        <text x="134" y="55" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Зона проводимости (W_п)</text>
        <!-- Fermi level W_Fn -->
        <line x1="36" y1="82" x2="231" y2="82" stroke="var(--warning, #d97706)" stroke-width="1.8"/>
        <text x="236" y="86" font-size="11" font-weight="700" fill="var(--warning, #d97706)">W_Fn</text>
        <!-- Donor level W_d -->
        <line x1="36" y1="100" x2="231" y2="100" stroke="var(--primary, #2563eb)" stroke-width="1.6" stroke-dasharray="6 4"/>
        <text x="236" y="104" font-size="11" font-weight="700" fill="var(--primary, #2563eb)">W_д</text>
        <!-- Transition arrow -->
        <circle cx="115" cy="100" r="5" fill="var(--primary, #2563eb)"/>
        <line x1="115" y1="93" x2="115" y2="69" stroke="var(--primary, #2563eb)" stroke-width="2" marker-end="url(#td-arr2)"/>
        <text x="128" y="95" font-size="10.5" fill="currentColor">e⁻ с донора</text>
        <!-- Mid-gap reference -->
        <line x1="36" y1="122" x2="231" y2="122" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="3 3"/>
        <text x="134" y="142" text-anchor="middle" font-size="11" fill="var(--text-soft, #64748b)">ΔW_д ≈ 0,01–0,05 эВ (мало!)</text>
        <rect x="36" y="166" width="195" height="34" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.8"/>
        <text x="134" y="187" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Валентная зона (W_в)</text>
        <text x="134" y="220" text-anchor="middle" font-size="11" fill="var(--text-muted, #475569)">Основные: e⁻ (n ≫ p) • W_Fn ближе к W_п</text>
      </g>

      <!-- Right: p-type (Acceptor) -->
      <g transform="translate(320,10)">
        <text x="125" y="16" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">p-тип (акцепторный: B, Al, Ga)</text>
        <line x1="28" y1="205" x2="28" y2="28" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr2)"/>
        <rect x="36" y="34" width="195" height="34" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.8"/>
        <text x="134" y="55" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Зона проводимости (W_п)</text>
        <!-- Mid-gap reference -->
        <line x1="36" y1="115" x2="231" y2="115" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="3 3"/>
        <!-- Fermi level W_Fp -->
        <line x1="36" y1="134" x2="231" y2="134" stroke="var(--warning, #d97706)" stroke-width="1.8"/>
        <text x="236" y="138" font-size="11" font-weight="700" fill="var(--warning, #d97706)">W_Fp</text>
        <!-- Acceptor level W_a -->
        <line x1="36" y1="150" x2="231" y2="150" stroke="var(--danger, #dc2626)" stroke-width="1.6" stroke-dasharray="6 4"/>
        <text x="236" y="154" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">W_а</text>
        <!-- Valence band -->
        <rect x="36" y="166" width="195" height="34" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.8"/>
        <text x="134" y="187" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Валентная зона (W_в)</text>
        <!-- Transition arrow -->
        <circle cx="96" cy="176" r="5" fill="var(--surface-diagram, #fff)" stroke="var(--danger, #dc2626)" stroke-width="1.8"/>
        <circle cx="96" cy="150" r="5" fill="var(--danger, #dc2626)"/>
        <line x1="96" y1="170" x2="96" y2="157" stroke="var(--danger, #dc2626)" stroke-width="1.8" marker-end="url(#td-arr2)"/>
        <text x="108" y="162" font-size="10.5" fill="currentColor">захват e⁻ → дырка h⁺</text>
        <text x="134" y="220" text-anchor="middle" font-size="11" fill="var(--text-muted, #475569)">Основные: h⁺ (p ≫ n) • W_Fp ближе к W_в</text>
      </g>
    </svg>
  `,

  // 3. Физика p-n перехода: равновесие, прямое и обратное смещение
  pn_junction_physics: `
    <svg viewBox="0 0 640 275" class="ep-svg" role="img" aria-label="Структура p-n перехода в равновесии, при прямом и обратном смещении">
      <defs>
        <marker id="td-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Equilibrium -->
      <g transform="translate(15,12)">
        <text x="305" y="14" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">1. Равновесие (U = 0): I_диф = I_др, суммарный ток I = 0</text>
        <!-- p-region -->
        <rect x="60" y="26" width="180" height="68" fill="var(--danger-soft, #fef2f2)" stroke="var(--danger, #dc2626)" stroke-width="1.6"/>
        <text x="115" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="var(--danger, #dc2626)">p-область</text>
        <text x="115" y="74" text-anchor="middle" font-size="11" fill="currentColor">основные: h⁺</text>
        <!-- n-region -->
        <rect x="370" y="26" width="180" height="68" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.6"/>
        <text x="495" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="var(--primary, #2563eb)">n-область</text>
        <text x="495" y="74" text-anchor="middle" font-size="11" fill="currentColor">основные: e⁻</text>
        <!-- Depletion layer -->
        <rect x="240" y="26" width="130" height="68" fill="var(--warning-soft, #fffbeb)" stroke="var(--warning, #d97706)" stroke-width="1.8" stroke-dasharray="5 3"/>
        <line x1="305" y1="26" x2="305" y2="94" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
        <!-- Immobile ions -->
        <text x="272" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="var(--danger, #dc2626)">⊖ ⊖</text>
        <text x="272" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="var(--danger, #dc2626)">⊖ ⊖</text>
        <text x="272" y="86" text-anchor="middle" font-size="9.5" fill="currentColor">акцепторы</text>
        <text x="338" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="var(--primary, #2563eb)">⊕ ⊕</text>
        <text x="338" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="var(--primary, #2563eb)">⊕ ⊕</text>
        <text x="338" y="86" text-anchor="middle" font-size="9.5" fill="currentColor">доноры</text>
        <!-- Internal E-field arrow (from + in n to - in p) -->
        <line x1="352" y1="108" x2="258" y2="108" stroke="var(--warning, #d97706)" stroke-width="2" marker-end="url(#td-arr3)"/>
        <text x="305" y="123" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warning, #d97706)">E_диф (от n к p) • барьер φ_k</text>
      </g>

      <!-- Forward vs Reverse bottom row -->
      <g transform="translate(15,152)">
        <!-- Forward -->
        <rect x="0" y="0" width="295" height="110" rx="8" fill="var(--success-soft, #ecfdf5)" stroke="var(--success-border, #6ee7b7)" stroke-width="1.4"/>
        <text x="148" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--success, #059669)">2. Прямое включение (+ к p, − к n)</text>
        <rect x="30" y="32" width="95" height="36" fill="var(--danger-soft, #fef2f2)" stroke="var(--danger, #dc2626)"/>
        <text x="77" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">p (+)</text>
        <rect x="125" y="32" width="44" height="36" fill="var(--warning-soft, #fffbeb)" stroke="var(--warning, #d97706)"/>
        <text x="147" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">δ ↓</text>
        <rect x="169" y="32" width="95" height="36" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)"/>
        <text x="216" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">n (−)</text>
        <text x="148" y="86" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Барьер φ_k − U ↓ • Инжекция</text>
        <text x="148" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--success, #059669)">I_диф ≫ I_др (большой ток)</text>

        <!-- Reverse -->
        <rect x="315" y="0" width="295" height="110" rx="8" fill="var(--danger-soft, #fef2f2)" stroke="var(--danger-border, #fca5a5)" stroke-width="1.4"/>
        <text x="462" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--danger, #dc2626)">3. Обратное включение (− к p, + к n)</text>
        <rect x="345" y="32" width="62" height="36" fill="var(--danger-soft, #fef2f2)" stroke="var(--danger, #dc2626)"/>
        <text x="376" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">p (−)</text>
        <rect x="407" y="32" width="110" height="36" fill="var(--warning-soft, #fffbeb)" stroke="var(--warning, #d97706)"/>
        <text x="462" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">δ ↑↑ (широкий)</text>
        <rect x="517" y="32" width="62" height="36" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)"/>
        <text x="548" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">n (+)</text>
        <text x="462" y="86" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Барьер φ_k + |U| ↑ • Экстракция</text>
        <text x="462" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">I_др ≫ I_диф (малый ток утечки I₀)</text>
      </g>
    </svg>
  `,

  // 4. Полная ВАХ диода (прямая, обратная, пробой, реальная vs идеальная)
  diode_vax_full: `
    <svg viewBox="0 0 560 310" class="ep-svg" role="img" aria-label="Полная вольт-амперная характеристика полупроводникового диода">
      <defs>
        <marker id="td-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="30" y1="185" x2="530" y2="185" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr4)"/>
      <line x1="300" y1="295" x2="300" y2="20" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr4)"/>
      <text x="516" y="176" font-size="13" font-weight="700" fill="currentColor">+U_пр (В)</text>
      <text x="34" y="176" font-size="13" font-weight="700" fill="currentColor">−U_обр (В)</text>
      <text x="310" y="30" font-size="13" font-weight="700" fill="currentColor">+I_пр (мА)</text>
      <text x="310" y="292" font-size="13" font-weight="700" fill="currentColor">−I_обр (мкА)</text>
      <text x="288" y="200" font-size="12" fill="currentColor">0</text>

      <!-- Ideal curve (dashed) -->
      <path d="M 300 185 C 335 184, 352 178, 365 130 C 372 95, 378 55, 382 32" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="355" y="46" font-size="10.5" fill="var(--text-soft, #64748b)">Теор. (идеальная)</text>

      <!-- Real forward curve (Si) -->
      <path d="M 300 185 C 350 184, 380 180, 405 150 C 425 124, 442 78, 456 32" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>
      <text x="462" y="54" font-size="12" font-weight="700" fill="var(--primary, #2563eb)">Реальная (Si)</text>
      <text x="462" y="70" font-size="10.5" fill="var(--text-muted, #475569)">сдвиг вправо из-за R_базы</text>

      <!-- Threshold U_por -->
      <line x1="392" y1="185" x2="392" y2="165" stroke="var(--success, #059669)" stroke-width="1.4" stroke-dasharray="3 3"/>
      <text x="392" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--success, #059669)">U_пор</text>
      <text x="392" y="216" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">Ge: ~0,3В • Si: ~0,7В</text>

      <!-- Reverse branch -->
      <path d="M 300 185 C 250 193, 180 198, 125 204 C 110 206, 102 214, 96 240 L 88 290" fill="none" stroke="var(--danger, #dc2626)" stroke-width="2.8"/>
      <!-- Ideal reverse I0 -->
      <line x1="300" y1="193" x2="120" y2="193" stroke="var(--text-soft, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <text x="215" y="176" text-anchor="middle" font-size="11" fill="var(--text-soft, #64748b)">I₀ (ток насыщения)</text>
      <text x="205" y="218" text-anchor="middle" font-size="11" fill="var(--danger, #dc2626)">Реальный I_обр &gt; I₀ (термогенерация + утечка)</text>

      <!-- Breakdown U_prob -->
      <line x1="106" y1="185" x2="106" y2="210" stroke="var(--danger, #dc2626)" stroke-width="1.4" stroke-dasharray="3 3"/>
      <text x="106" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">U_проб</text>
      <text x="148" y="262" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">Область пробоя</text>
      <text x="148" y="277" font-size="10.5" fill="var(--text-muted, #475569)">(рабочая зона стабилитрона)</text>
    </svg>
  `,

  // 5. Выпрямители и коэффициент пульсаций (покрывает билет Q4 и Q12!)
  rectifiers_waveforms: `
    <svg viewBox="0 0 640 310" class="ep-svg" role="img" aria-label="Схемы выпрямителей, формы сигналов и коэффициент пульсаций">
      <!-- Top row: 3 waveforms -->
      <g transform="translate(20,10)">
        <text x="0" y="14" font-size="12.5" font-weight="700" fill="currentColor">1. Входное переменное U_вх (f_вх)</text>
        <line x1="0" y1="52" x2="180" y2="52" stroke="currentColor" stroke-width="1.2"/>
        <line x1="0" y1="24" x2="0" y2="80" stroke="currentColor" stroke-width="1.2"/>
        <path d="M 0 52 Q 20 20 40 52 T 80 52 T 120 52 T 160 52" fill="none" stroke="var(--text-muted, #475569)" stroke-width="2.2"/>
      </g>
      <g transform="translate(225,10)">
        <text x="0" y="14" font-size="12.5" font-weight="700" fill="var(--warning, #d97706)">2. Однополупериодный U₁ (f_п = f_вх)</text>
        <line x1="0" y1="68" x2="180" y2="68" stroke="currentColor" stroke-width="1.2"/>
        <line x1="0" y1="24" x2="0" y2="78" stroke="currentColor" stroke-width="1.2"/>
        <path d="M 0 68 Q 20 28 40 68 L 80 68 Q 100 28 120 68 L 160 68" fill="none" stroke="var(--warning, #d97706)" stroke-width="2.4"/>
      </g>
      <g transform="translate(435,10)">
        <text x="0" y="14" font-size="12.5" font-weight="700" fill="var(--primary, #2563eb)">3. Двухполупериодный U₂ (f_п = 2·f_вх)</text>
        <line x1="0" y1="68" x2="180" y2="68" stroke="currentColor" stroke-width="1.2"/>
        <line x1="0" y1="24" x2="0" y2="78" stroke="currentColor" stroke-width="1.2"/>
        <path d="M 0 68 Q 20 28 40 68 Q 60 28 80 68 Q 100 28 120 68 Q 140 28 160 68" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
      </g>

      <!-- Bottom: Smoothing capacitor waveform & Ripple Factor K_p (Exam Q4!) -->
      <g transform="translate(20,115)">
        <rect x="0" y="0" width="600" height="182" rx="10" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--border, #e2e8f0)"/>
        <text x="20" y="24" font-size="13.5" font-weight="700" fill="currentColor">Сглаживающий фильтр (конденсатор C) и коэффициент пульсаций K_п</text>

        <!-- Axes -->
        <line x1="45" y1="158" x2="360" y2="158" stroke="currentColor" stroke-width="1.6"/>
        <line x1="45" y1="158" x2="45" y2="42" stroke="currentColor" stroke-width="1.6"/>
        <text x="30" y="50" font-size="12" font-weight="700" fill="currentColor">U</text>
        <text x="355" y="172" font-size="12" font-weight="700" fill="currentColor">t</text>

        <!-- Unfiltered dashed peaks -->
        <path d="M 45 158 Q 85 52 125 158 Q 165 52 205 158 Q 245 52 285 158" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.5" stroke-dasharray="4 4"/>

        <!-- Filtered voltage ripple -->
        <path d="M 45 158 Q 65 92 85 68 L 146 98 Q 156 80 165 68 L 226 98 Q 236 80 245 68 L 306 98" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>

        <!-- Mean level U_0 (line 2) -->
        <line x1="45" y1="83" x2="335" y2="83" stroke="var(--success, #059669)" stroke-width="1.6" stroke-dasharray="6 4"/>
        <!-- Dimension 1: Peak U_max -->
        <line x1="85" y1="68" x2="85" y2="158" stroke="var(--text-muted, #475569)" stroke-width="1.3"/>
        <text x="92" y="138" font-size="11.5" font-weight="700" fill="currentColor">1 (U_max)</text>
        <!-- Dimension 2: Mean U_0 -->
        <line x1="196" y1="83" x2="196" y2="158" stroke="var(--success, #059669)" stroke-width="1.8"/>
        <text x="202" y="130" font-size="11.5" font-weight="700" fill="var(--success, #059669)">2 (U₀ — среднее)</text>
        <!-- Dimension 3: Ripple amplitude U_m1 -->
        <line x1="165" y1="68" x2="165" y2="83" stroke="var(--danger, #dc2626)" stroke-width="2.4"/>
        <text x="172" y="64" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">3 (U_m1 — амплитуда пульсаций)</text>

        <!-- Formula box on right -->
        <rect x="380" y="42" width="202" height="122" rx="8" fill="var(--surface, #fff)" stroke="var(--primary-border, #bfdbfe)"/>
        <text x="481" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary, #2563eb)">K_п = U_m1 / U₀</text>
        <text x="481" y="88" text-anchor="middle" font-size="11.5" fill="currentColor">По рисунку билета:</text>
        <text x="481" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--success, #059669)">отношение амплитуды 3 к 2</text>
        <text x="481" y="128" text-anchor="middle" font-size="10.5" fill="var(--text-soft, #64748b)">ΔU_размах = 2·U_m1</text>
        <text x="481" y="146" text-anchor="middle" font-size="10.5" fill="var(--text-soft, #64748b)">Чем больше C и R_н → меньше K_п</text>
      </g>
    </svg>
  `,

  // 6. Нагрузочная прямая БТ, классы усиления A/AB/B/C и графический расчёт h21 (покрывает билет Q9 и Q10!)
  bjt_loadline_classes: `
    <svg viewBox="0 0 640 300" class="ep-svg" role="img" aria-label="Выходные характеристики БТ, нагрузочная прямая, классы усиления и расчёт h21">
      <defs>
        <marker id="td-arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Left: Load line and Amplifier Classes A, AB, B, C -->
      <g transform="translate(15,10)">
        <text x="150" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Нагрузочная прямая и классы усиления</text>
        <line x1="36" y1="245" x2="305" y2="245" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr6)"/>
        <line x1="36" y1="245" x2="36" y2="30" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr6)"/>
        <text x="12" y="42" font-size="12" font-weight="700" fill="currentColor">I_К</text>
        <text x="285" y="264" font-size="12" font-weight="700" fill="currentColor">U_КЭ</text>

        <!-- Output curves -->
        <path d="M 36 245 Q 42 232 54 231 L 275 227" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>
        <text x="278" y="231" font-size="9.5" fill="var(--text-soft, #64748b)">I_Б=0</text>
        <path d="M 36 245 Q 44 195 60 192 L 275 184" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>
        <path d="M 36 245 Q 46 150 64 146 L 275 135" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>
        <path d="M 36 245 Q 48 105 68 100 L 275 88" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>
        <path d="M 36 245 Q 50 68 72 62 L 275 50" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>

        <!-- Load line from (36, 48) E_k/R_k to (265, 245) E_k -->
        <line x1="36" y1="48" x2="265" y2="245" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
        <text x="42" y="44" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">E_К / R_К</text>
        <text x="265" y="262" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">E_К</text>

        <!-- Point 4/5: Saturation -->
        <circle cx="54" cy="64" r="5" fill="var(--danger, #dc2626)"/>
        <text x="64" y="62" font-size="10.5" font-weight="700" fill="var(--danger, #dc2626)">Насыщение</text>

        <!-- Point 3: Class A (middle of active region) -->
        <circle cx="145" cy="142" r="5.5" fill="var(--success, #059669)"/>
        <text x="155" y="138" font-size="11" font-weight="700" fill="var(--success, #059669)">Класс A (середина)</text>

        <!-- Point AB: between B and A -->
        <circle cx="204" cy="193" r="5" fill="var(--warning, #d97706)"/>
        <text x="212" y="191" font-size="10.5" font-weight="700" fill="var(--warning, #d97706)">Класс AB</text>

        <!-- Point 1: Class B (I_B = 0 cutoff boundary) -->
        <circle cx="247" cy="229" r="5.5" fill="var(--primary, #2563eb)"/>
        <text x="180" y="224" font-size="11" font-weight="700" fill="var(--primary, #2563eb)">Класс B (I_Б=0)</text>

        <!-- Class C note -->
        <text x="150" y="280" text-anchor="middle" font-size="10.5" fill="var(--text-muted, #475569)">Класс C: смещение за отсечку (U_БЭ &lt; 0, θ &lt; 90°)</text>
      </g>

      <!-- Right: Graphical h21E calculation (Exam Q9!) -->
      <g transform="translate(345,10)">
        <text x="140" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Графический расчёт h₂₁Э по ВАХ</text>
        <line x1="36" y1="220" x2="275" y2="220" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr6)"/>
        <line x1="36" y1="220" x2="36" y2="32" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr6)"/>
        <text x="6" y="42" font-size="11.5" font-weight="700" fill="currentColor">I_К, мА</text>
        <text x="242" y="238" font-size="11.5" font-weight="700" fill="currentColor">U_КЭ, В</text>

        <!-- Curves with step dI_B = 2 uA -->
        <line x1="48" y1="185" x2="258" y2="173" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
        <text x="260" y="177" font-size="9.5" fill="var(--text-soft, #64748b)">4 мкА</text>
        <line x1="48" y1="145" x2="258" y2="128" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
        <text x="260" y="132" font-size="9.5" fill="var(--text-soft, #64748b)">6 мкА</text>
        <line x1="48" y1="102" x2="258" y2="82" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
        <text x="260" y="86" font-size="9.5" fill="var(--text-soft, #64748b)">8 мкА</text>

        <!-- Vertical U_CE = const = 11 V -->
        <line x1="158" y1="45" x2="158" y2="220" stroke="var(--danger, #dc2626)" stroke-width="1.8" stroke-dasharray="5 3"/>
        <text x="158" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger, #dc2626)">U_КЭ = 11 В</text>

        <!-- Highlighted points -->
        <circle cx="158" cy="136" r="5" fill="var(--primary, #2563eb)"/>
        <circle cx="158" cy="91" r="5" fill="var(--primary, #2563eb)"/>
        <line x1="146" y1="136" x2="146" y2="91" stroke="var(--success, #059669)" stroke-width="2.4" marker-start="url(#td-arr6)" marker-end="url(#td-arr6)"/>
        <text x="138" y="117" text-anchor="end" font-size="11" font-weight="700" fill="var(--success, #059669)">ΔI_К ≈ 1,2 мА</text>

        <!-- Formula summary -->
        <rect x="20" y="248" width="252" height="38" rx="6" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary-border, #bfdbfe)"/>
        <text x="146" y="264" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary, #2563eb)">h₂₁Э = ΔI_К / ΔI_Б | U_КЭ=const</text>
        <text x="146" y="279" text-anchor="middle" font-size="10.5" fill="currentColor">1,2 мА / 2 мкА = 1200 / 2 = 600</text>
      </g>
    </svg>
  `,

  // 7. MOSFET: передаточная и выходная характеристики (области отсечки, линейная и насыщения)
  mosfet_regions: `
    <svg viewBox="0 0 640 265" class="ep-svg" role="img" aria-label="Передаточная и выходная характеристики n-канального MOSFET с индуцированным каналом">
      <defs>
        <marker id="td-arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Left: Transfer characteristic I_D(V_GS) -->
      <g transform="translate(15,10)">
        <text x="135" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Передаточная I_С(U_ЗИ)</text>
        <line x1="40" y1="215" x2="265" y2="215" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr7)"/>
        <line x1="40" y1="215" x2="40" y2="32" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr7)"/>
        <text x="14" y="42" font-size="12" font-weight="700" fill="currentColor">I_С</text>
        <text x="242" y="234" font-size="12" font-weight="700" fill="currentColor">U_ЗИ</text>

        <!-- Cutoff shading -->
        <rect x="41" y="45" width="74" height="169" fill="var(--danger-soft, #fef2f2)" fill-opacity="0.55"/>
        <text x="78" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">Отсечка</text>
        <text x="78" y="150" text-anchor="middle" font-size="10" fill="var(--text-muted, #475569)">I_С = 0</text>

        <!-- Parabolic curve starting at V_TH -->
        <path d="M 115 215 Q 165 205 228 45" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>
        <circle cx="115" cy="215" r="4.5" fill="var(--primary, #2563eb)"/>
        <text x="115" y="234" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary, #2563eb)">U_пор (V_TH)</text>
        <text x="195" y="162" text-anchor="middle" font-size="10.5" fill="currentColor">I_С = k·(U_ЗИ − U_пор)²</text>
      </g>

      <!-- Right: Output characteristic I_D(V_DS) -->
      <g transform="translate(320,10)">
        <text x="150" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Выходная I_С(U_СИ) — 3 области</text>
        <line x1="36" y1="215" x2="295" y2="215" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr7)"/>
        <line x1="36" y1="215" x2="36" y2="32" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr7)"/>
        <text x="12" y="42" font-size="12" font-weight="700" fill="currentColor">I_С</text>
        <text x="272" y="234" font-size="12" font-weight="700" fill="currentColor">U_СИ</text>

        <!-- Pinch-off boundary parabola U_DS = U_GS - U_TH -->
        <path d="M 36 215 Q 92 185 130 46" fill="none" stroke="var(--warning, #d97706)" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="116" y="42" font-size="10" font-weight="700" fill="var(--warning, #d97706)">U_СИ = U_ЗИ − U_пор</text>

        <!-- Curves -->
        <path d="M 36 215 Q 55 182 82 178 L 275 174" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>
        <path d="M 36 215 Q 68 140 105 132 L 275 126" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>
        <path d="M 36 215 Q 82 95 126 80 L 275 72" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>

        <text x="64" y="102" font-size="10.5" font-weight="700" fill="var(--success, #059669)">Линейная</text>
        <text x="64" y="115" font-size="9.5" fill="var(--text-muted, #475569)">(триодная,</text>
        <text x="64" y="127" font-size="9.5" fill="var(--text-muted, #475569)">ключ ON)</text>

        <text x="208" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary, #2563eb)">Насыщение (активная)</text>
        <text x="208" y="116" text-anchor="middle" font-size="10" fill="var(--text-muted, #475569)">режим усилителя (I_С ≈ const)</text>
        <text x="170" y="208" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger, #dc2626)">Отсечка (U_ЗИ &lt; U_пор)</text>
      </g>
    </svg>
  `,

  // 8. ВАХ тиристора (SCR) и идеальный ОУ
  thyristor_opamp: `
    <svg viewBox="0 0 640 250" class="ep-svg" role="img" aria-label="ВАХ тиристора и условное обозначение операционного усилителя">
      <defs>
        <marker id="td-arr8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Left: Thyristor V-I -->
      <g transform="translate(15,10)">
        <text x="150" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">ВАХ тиристора (тринистора SCR)</text>
        <line x1="20" y1="168" x2="295" y2="168" stroke="currentColor" stroke-width="1.6" marker-end="url(#td-arr8)"/>
        <line x1="125" y1="230" x2="125" y2="30" stroke="currentColor" stroke-width="1.6" marker-end="url(#td-arr8)"/>
        <text x="132" y="38" font-size="11.5" font-weight="700" fill="currentColor">+I_А</text>
        <text x="278" y="184" font-size="11.5" font-weight="700" fill="currentColor">+U_АК</text>

        <!-- Reverse branch -->
        <path d="M 125 168 L 52 174 L 40 222" fill="none" stroke="var(--danger, #dc2626)" stroke-width="2"/>
        <text x="72" y="196" font-size="10" fill="var(--danger, #dc2626)">Обратное</text>

        <!-- Forward blocking -> switch -> conducting -->
        <path d="M 125 168 C 195 166, 238 160, 252 146 C 228 134, 178 130, 152 122 C 148 92, 154 58, 160 36" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
        <!-- With gate current I_у > 0 -->
        <path d="M 125 168 C 175 164, 200 156, 204 146 C 185 134, 165 128, 152 122" fill="none" stroke="var(--success, #059669)" stroke-width="1.8" stroke-dasharray="5 3"/>

        <circle cx="252" cy="146" r="4" fill="var(--warning, #d97706)"/>
        <text x="252" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warning, #d97706)">U_вкл</text>
        <circle cx="152" cy="122" r="4" fill="var(--danger, #dc2626)"/>
        <text x="118" y="125" text-anchor="end" font-size="10" font-weight="700" fill="var(--danger, #dc2626)">I_удерж</text>
        <text x="208" y="114" font-size="10" fill="var(--success, #059669)">I_у &gt; 0 снижает U_вкл</text>
        <text x="172" y="58" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">Открыт (защёлкнут)</text>
      </g>

      <!-- Right: Ideal Op-Amp -->
      <g transform="translate(345,10)">
        <text x="135" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Идеальный операционный усилитель (ОУ)</text>
        <!-- Triangle -->
        <polygon points="85,55 85,155 185,105" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>
        <!-- Inputs -->
        <line x1="35" y1="80" x2="85" y2="80" stroke="currentColor" stroke-width="2"/>
        <line x1="35" y1="130" x2="85" y2="130" stroke="currentColor" stroke-width="2"/>
        <text x="96" y="86" font-size="16" font-weight="800" fill="var(--danger, #dc2626)">−</text>
        <text x="96" y="136" font-size="16" font-weight="800" fill="var(--success, #059669)">+</text>
        <text x="30" y="74" font-size="10" fill="var(--text-muted, #475569)">Инв. U₋</text>
        <text x="30" y="148" font-size="10" fill="var(--text-muted, #475569)">Неинв. U₊</text>
        <!-- Output -->
        <line x1="185" y1="105" x2="245" y2="105" stroke="currentColor" stroke-width="2"/>
        <text x="220" y="96" font-size="11" font-weight="700" fill="currentColor">U_вых</text>

        <!-- Specs box -->
        <rect x="20" y="170" width="245" height="58" rx="8" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--border, #e2e8f0)"/>
        <text x="142" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary, #2563eb)">K_U → ∞  •  R_вх → ∞  •  R_вых → 0</text>
        <text x="142" y="208" text-anchor="middle" font-size="10.5" fill="currentColor">Полоса Δf → ∞ (от 0 Гц)  •  U_см = 0</text>
        <text x="142" y="222" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">U_вых = K_U · (U₊ − U₋)</text>
      </g>
    </svg>
  `,

  // 9. Наглядное сравнение токов и h21 в схемах ОБ, ОЭ и ОК (на примере I_Б=1 мА, I_К=100 мА, I_Э=101 мА)
  bjt_configs_intuition: `
    <svg viewBox="0 0 640 235" class="ep-svg" role="img" aria-label="Сравнение входного и выходного тока и параметра h21 в схемах ОБ, ОЭ и ОК">
      <defs>
        <marker id="td-arr9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <text x="320" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Один и тот же транзистор (β = 100): I_Б = 1 мА, I_К = 100 мА, I_Э = I_Б + I_К = 101 мА</text>

      <!-- Card 1: CB (ОБ) -->
      <g transform="translate(12,32)">
        <rect x="0" y="0" width="196" height="190" rx="10" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--border, #e2e8f0)" stroke-width="1.4"/>
        <text x="98" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">1. Общая база (ОБ)</text>
        <text x="98" y="38" text-anchor="middle" font-size="10.5" fill="var(--text-soft, #64748b)">Общий электрод: База (Б)</text>
        <!-- Flow -->
        <rect x="14" y="50" width="168" height="32" rx="6" fill="var(--warning-soft, #fffbeb)" stroke="var(--warning-border, #fcd34d)"/>
        <text x="98" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Вход: I_Э = 101 мА</text>
        <line x1="98" y1="84" x2="98" y2="104" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr9)"/>
        <text x="150" y="98" text-anchor="middle" font-size="9.5" fill="var(--danger, #dc2626)">−1 мА в Б</text>
        <rect x="14" y="106" width="168" height="32" rx="6" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary-border, #bfdbfe)"/>
        <text x="98" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Выход: I_К = 100 мА</text>
        <!-- Result -->
        <text x="98" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="var(--primary, #2563eb)">h₂₁Б = 100 / 101 ≈ 0,99</text>
        <text x="98" y="176" text-anchor="middle" font-size="10.5" fill="var(--text-muted, #475569)">Ток не усиливает (α &lt; 1)</text>
      </g>

      <!-- Card 2: CE (ОЭ) -->
      <g transform="translate(222,32)">
        <rect x="0" y="0" width="196" height="190" rx="10" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--primary-border, #bfdbfe)" stroke-width="1.6"/>
        <text x="98" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--primary, #2563eb)">2. Общий эмиттер (ОЭ)</text>
        <text x="98" y="38" text-anchor="middle" font-size="10.5" fill="var(--text-soft, #64748b)">Общий электрод: Эмиттер (Э)</text>
        <!-- Flow -->
        <rect x="14" y="50" width="168" height="32" rx="6" fill="var(--warning-soft, #fffbeb)" stroke="var(--warning-border, #fcd34d)"/>
        <text x="98" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Вход: I_Б = 1 мА</text>
        <line x1="98" y1="84" x2="98" y2="104" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr9)"/>
        <text x="148" y="98" text-anchor="middle" font-size="9.5" fill="var(--success, #059669)">× β (100)</text>
        <rect x="14" y="106" width="168" height="32" rx="6" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary-border, #bfdbfe)"/>
        <text x="98" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Выход: I_К = 100 мА</text>
        <!-- Result -->
        <text x="98" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="var(--primary, #2563eb)">h₂₁Э = 100 / 1 = 100</text>
        <text x="98" y="176" text-anchor="middle" font-size="10.5" fill="var(--text-muted, #475569)">Усиливает и I, и U → макс. K_P</text>
      </g>

      <!-- Card 3: CC (ОК) -->
      <g transform="translate(432,32)">
        <rect x="0" y="0" width="196" height="190" rx="10" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--success-border, #6ee7b7)" stroke-width="1.6"/>
        <text x="98" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--success, #059669)">3. Общий коллектор (ОК)</text>
        <text x="98" y="38" text-anchor="middle" font-size="10.5" fill="var(--text-soft, #64748b)">Общий электрод: Коллектор (К)</text>
        <!-- Flow -->
        <rect x="14" y="50" width="168" height="32" rx="6" fill="var(--warning-soft, #fffbeb)" stroke="var(--warning-border, #fcd34d)"/>
        <text x="98" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Вход: I_Б = 1 мА</text>
        <line x1="98" y1="84" x2="98" y2="104" stroke="currentColor" stroke-width="1.8" marker-end="url(#td-arr9)"/>
        <text x="150" y="98" text-anchor="middle" font-size="9.5" fill="var(--success, #059669)">I_К + I_Б</text>
        <rect x="14" y="106" width="168" height="32" rx="6" fill="var(--success-soft, #ecfdf5)" stroke="var(--success-border, #6ee7b7)"/>
        <text x="98" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Выход: I_Э = 101 мА</text>
        <!-- Result -->
        <text x="98" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="var(--success, #059669)">h₂₁К = 101 / 1 = 101</text>
        <text x="98" y="176" text-anchor="middle" font-size="10.5" fill="var(--text-muted, #475569)">Макс. h₂₁ = β + 1 (но K_U ≈ 1)</text>
      </g>
    </svg>
  `,

  // 10. Формы тока транзистора в классах усиления A, AB, B, C и D (ШИМ)
  amp_classes_waveforms: `
    <svg viewBox="0 0 640 240" class="ep-svg" role="img" aria-label="Формы выходного тока и напряжения в классах усиления A, AB, B, C и D">
      <text x="320" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Форма тока транзистора i_К(t) в режимах A, AB, B, C и ключевого напряжения в классе D</text>

      <!-- Class A -->
      <g transform="translate(12,32)">
        <rect x="0" y="0" width="116" height="194" rx="8" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--border, #e2e8f0)"/>
        <text x="58" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--success, #059669)">Класс A</text>
        <text x="58" y="35" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">θ = 180° (360°)</text>
        <line x1="12" y1="126" x2="104" y2="126" stroke="currentColor" stroke-width="1.2"/>
        <line x1="12" y1="88" x2="104" y2="88" stroke="var(--success, #059669)" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="14" y="84" font-size="9" fill="var(--success, #059669)">I_К0</text>
        <path d="M 14 88 Q 28 52 42 88 T 70 88 T 98 88" fill="none" stroke="var(--success, #059669)" stroke-width="2.4"/>
        <text x="58" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">КПД ≤ 25–50%</text>
        <text x="58" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">Ток течёт всегда</text>
        <text x="58" y="179" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">Мин. искажения</text>
      </g>

      <!-- Class AB -->
      <g transform="translate(137,32)">
        <rect x="0" y="0" width="116" height="194" rx="8" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--border, #e2e8f0)"/>
        <text x="58" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--warning, #d97706)">Класс AB</text>
        <text x="58" y="35" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">90° &lt; θ &lt; 180°</text>
        <line x1="12" y1="126" x2="104" y2="126" stroke="currentColor" stroke-width="1.2"/>
        <line x1="12" y1="112" x2="104" y2="112" stroke="var(--warning, #d97706)" stroke-width="1" stroke-dasharray="3 3"/>
        <path d="M 14 112 Q 28 56 44 126 L 64 126 Q 80 56 96 126" fill="none" stroke="var(--warning, #d97706)" stroke-width="2.4"/>
        <text x="58" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">КПД ~50–70%</text>
        <text x="58" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">Малый ток покоя</text>
        <text x="58" y="179" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">Без «ступеньки»</text>
      </g>

      <!-- Class B -->
      <g transform="translate(262,32)">
        <rect x="0" y="0" width="116" height="194" rx="8" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--primary-border, #bfdbfe)"/>
        <text x="58" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--primary, #2563eb)">Класс B</text>
        <text x="58" y="35" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">θ = 90° (180°)</text>
        <line x1="12" y1="126" x2="104" y2="126" stroke="currentColor" stroke-width="1.2"/>
        <path d="M 14 126 Q 28 56 42 126 L 68 126 Q 82 56 96 126" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
        <text x="58" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">КПД ≤ 78,5%</text>
        <text x="58" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">I_К0 = 0 (отсечка)</text>
        <text x="58" y="179" text-anchor="middle" font-size="9.5" fill="var(--danger, #dc2626)">Есть «ступенька»</text>
      </g>

      <!-- Class C -->
      <g transform="translate(387,32)">
        <rect x="0" y="0" width="116" height="194" rx="8" fill="var(--surface-subtle, #f1f5fd)" stroke="var(--border, #e2e8f0)"/>
        <text x="58" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--danger, #dc2626)">Класс C</text>
        <text x="58" y="35" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">θ &lt; 90°</text>
        <line x1="12" y1="126" x2="104" y2="126" stroke="currentColor" stroke-width="1.2"/>
        <path d="M 14 126 L 24 126 Q 31 58 38 126 L 74 126 Q 81 58 88 126 L 102 126" fill="none" stroke="var(--danger, #dc2626)" stroke-width="2.4"/>
        <text x="58" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">КПД 85–90%</text>
        <text x="58" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">Узкие импульсы</text>
        <text x="58" y="179" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">Нужен LC-контур</text>
      </g>

      <!-- Class D (PWM) -->
      <g transform="translate(512,32)">
        <rect x="0" y="0" width="116" height="194" rx="8" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.5"/>
        <text x="58" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--primary, #2563eb)">Класс D</text>
        <text x="58" y="35" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">Ключевой (ШИМ)</text>
        <line x1="12" y1="126" x2="104" y2="126" stroke="currentColor" stroke-width="1.2"/>
        <!-- PWM pulses -->
        <path d="M 14 126 L 14 66 L 22 66 L 22 126 L 30 126 L 30 66 L 46 66 L 46 126 L 54 126 L 54 66 L 74 66 L 74 126 L 84 126 L 84 66 L 92 66 L 92 126 L 102 126" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>
        <!-- Filtered sine overlay -->
        <path d="M 14 112 Q 56 62 102 112" fill="none" stroke="var(--success, #059669)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="58" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">КПД 90–95%+</text>
        <text x="58" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">ON/OFF + ФНЧ</text>
        <text x="58" y="179" text-anchor="middle" font-size="9.5" fill="var(--text-muted, #475569)">Почти не греется</text>
      </g>
    </svg>
  `
};

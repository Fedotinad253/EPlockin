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

  // 4. Полная ВАХ диода определена в theory_graphs.js (с точками U_пор, U_ном/I_ном, I₀, U_проб)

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
  `,

  // 10. Билет 1, Q4: Коэффициент пульсаций (точные отрезки 1, 2, 3 с фото билета)
  ticket_q4_ripple: `
    <svg viewBox="0 0 560 220" class="ep-svg" role="img" aria-label="Осциллограмма с отрезками 1, 2, 3 для расчёта коэффициента пульсаций">
      <defs>
        <marker id="tq4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="48" y1="184" x2="510" y2="184" stroke="currentColor" stroke-width="2" marker-end="url(#tq4-arr)"/>
      <line x1="48" y1="184" x2="48" y2="24" stroke="currentColor" stroke-width="2" marker-end="url(#tq4-arr)"/>
      <text x="34" y="34" font-size="15" font-weight="700" font-style="italic" fill="currentColor">U</text>
      <text x="518" y="188" font-size="15" font-weight="700" font-style="italic" fill="currentColor">t</text>

      <!-- Average line U0 -->
      <line x1="48" y1="90" x2="490" y2="90" stroke="var(--primary, #2563eb)" stroke-width="1.6" stroke-dasharray="7 5"/>
      <text x="494" y="94" font-size="12" font-weight="700" fill="var(--primary, #2563eb)">U₀</text>

      <!-- Peak line -->
      <line x1="48" y1="56" x2="365" y2="56" stroke="var(--warning, #d97706)" stroke-width="1.2" stroke-dasharray="4 4"/>

      <!-- Rectified + filtered curve -->
      <path d="M 48 184 Q 82 56 122 56 Q 168 56 206 118 Q 246 56 286 56 Q 332 56 370 118 Q 410 56 450 56 Q 474 56 490 88"
            fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>

      <!-- Segment 1: peak Umax -->
      <line x1="122" y1="184" x2="122" y2="58" stroke="var(--text-muted, #64748b)" stroke-width="2" marker-end="url(#tq4-arr)"/>
      <circle cx="136" cy="144" r="11" fill="var(--surface-subtle, #f1f5f9)" stroke="currentColor" stroke-width="1.5"/>
      <text x="136" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">1</text>

      <!-- Segment 2: average U0 -->
      <line x1="286" y1="184" x2="286" y2="92" stroke="var(--primary, #2563eb)" stroke-width="2.4" marker-end="url(#tq4-arr)"/>
      <circle cx="302" cy="144" r="11" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.8"/>
      <text x="302" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="var(--primary, #2563eb)">2</text>

      <!-- Segment 3: ripple amplitude Um1 -->
      <line x1="252" y1="90" x2="252" y2="58" stroke="var(--success, #059669)" stroke-width="2.6" marker-start="url(#tq4-arr)" marker-end="url(#tq4-arr)"/>
      <circle cx="234" cy="73" r="11" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.8"/>
      <text x="234" y="77" text-anchor="middle" font-size="12" font-weight="800" fill="var(--success, #059669)">3</text>

      <!-- Formula box -->
      <rect x="336" y="130" width="194" height="44" rx="8" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.5"/>
      <text x="433" y="149" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--success, #059669)">K_п = U_m1 / U₀ = 3 / 2</text>
      <text x="433" y="166" text-anchor="middle" font-size="10.5" fill="currentColor">3 — пульсация, 2 — среднее</text>
    </svg>
  `,

  // 11. Билет 1, Q9: Выходная ВАХ из билета с кругом при Uкэ = 11 В и шагом Iб = 2 мкА
  ticket_q9_h21_vax: `
    <svg viewBox="0 0 580 265" class="ep-svg" role="img" aria-label="Выходная ВАХ из билета №1 задание 9: расчёт h21 в области Uкэ = 11 В">
      <defs>
        <marker id="tq9-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Grid (x: 56..336 = 0..16V, 17.5px/V; y: 220..40 = 0..10mA, 18px/mA) -->
      <g stroke="var(--border, #cbd5e1)" stroke-width="0.9">
        <line x1="56" y1="220" x2="336" y2="220"/>
        <line x1="56" y1="184" x2="336" y2="184"/>
        <line x1="56" y1="148" x2="336" y2="148"/>
        <line x1="56" y1="112" x2="336" y2="112"/>
        <line x1="56" y1="76" x2="336" y2="76"/>
        <line x1="56" y1="40" x2="336" y2="40"/>
        <line x1="56" y1="40" x2="56" y2="220"/>
        <line x1="126" y1="40" x2="126" y2="220"/>
        <line x1="196" y1="40" x2="196" y2="220"/>
        <line x1="266" y1="40" x2="266" y2="220"/>
        <line x1="336" y1="40" x2="336" y2="220"/>
      </g>
      <!-- Axes -->
      <line x1="56" y1="220" x2="352" y2="220" stroke="currentColor" stroke-width="2" marker-end="url(#tq9-arr)"/>
      <line x1="56" y1="220" x2="56" y2="22" stroke="currentColor" stroke-width="2" marker-end="url(#tq9-arr)"/>
      <text x="20" y="34" font-size="13" font-weight="700" fill="currentColor">I_к, мА</text>
      <text x="342" y="242" font-size="13" font-weight="700" fill="currentColor">U_кэ, В</text>

      <!-- Axis labels -->
      <g font-size="11" fill="var(--text-muted, #64748b)" text-anchor="end">
        <text x="49" y="224">0</text>
        <text x="49" y="188">2</text>
        <text x="49" y="152">4</text>
        <text x="49" y="116">6</text>
        <text x="49" y="80">8</text>
        <text x="49" y="44">10</text>
      </g>
      <g font-size="11" fill="var(--text-muted, #64748b)" text-anchor="middle">
        <text x="56" y="236">0</text>
        <text x="126" y="236">4</text>
        <text x="196" y="236">8</text>
        <text x="266" y="236">12</text>
        <text x="336" y="236">16</text>
      </g>

      <!-- Curves: Ib = 0, 2, 4, 6, 8, 10 uA (approx 1.2mA step at Uke=11V -> x=248.5) -->
      <path d="M 56 220 Q 62 214 78 214 L 336 210" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M 56 220 Q 64 196 80 194 L 336 184" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M 56 220 Q 65 174 82 170 L 336 154" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M 56 220 Q 66 150 84 144 L 336 122" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>
      <path d="M 56 220 Q 67 124 86 118 L 336 90" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>
      <path d="M 56 220 Q 68 98 88 90 L 336 58" fill="none" stroke="currentColor" stroke-width="1.8"/>

      <!-- Curve labels -->
      <g font-size="10.5" font-weight="600" fill="currentColor">
        <text x="340" y="213">I_б = 0</text>
        <text x="340" y="187">I_б = 2 мкА</text>
        <text x="340" y="157">4 мкА</text>
        <text x="340" y="125" fill="var(--primary, #2563eb)">6 мкА</text>
        <text x="340" y="93" fill="var(--primary, #2563eb)">8 мкА</text>
        <text x="340" y="61">10 мкА</text>
      </g>

      <!-- Vertical line Uke = 11 V (x = 56 + 11*17.5 = 248.5) -->
      <line x1="248" y1="220" x2="248" y2="54" stroke="var(--danger, #dc2626)" stroke-width="1.6" stroke-dasharray="5 3"/>
      <text x="248" y="255" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--danger, #dc2626)">U_кэ = 11 В</text>

      <!-- Highlighted circle from exam paper -->
      <circle cx="248" cy="116" r="34" fill="var(--warning-soft, #fffbeb)" fill-opacity="0.35" stroke="var(--warning, #d97706)" stroke-width="2.2"/>
      <!-- Delta Ik segment -->
      <line x1="248" y1="130" x2="248" y2="100" stroke="var(--success, #059669)" stroke-width="3.2"/>
      <circle cx="248" cy="130" r="3.5" fill="var(--success, #059669)"/>
      <circle cx="248" cy="100" r="3.5" fill="var(--success, #059669)"/>

      <!-- Calculation callout -->
      <rect x="406" y="42" width="164" height="162" rx="10" fill="var(--surface-subtle, #f8fafc)" stroke="var(--primary-border, #93c5fd)" stroke-width="1.5"/>
      <text x="488" y="64" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--primary, #2563eb)">Расчёт h₂₁</text>
      <text x="488" y="86" text-anchor="middle" font-size="11.5" fill="currentColor">U_кэ = 11 В = const</text>
      <text x="488" y="108" text-anchor="middle" font-size="11.5" fill="currentColor">ΔI_б = 8 − 6 = 2 мкА</text>
      <text x="488" y="130" text-anchor="middle" font-size="11.5" fill="currentColor">ΔI_к ≈ 6,6 − 5,4 = 1,2 мА</text>
      <text x="488" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">1,2 мА = 1200 мкА!</text>
      <line x1="420" y1="162" x2="556" y2="162" stroke="var(--border, #cbd5e1)" stroke-width="1"/>
      <text x="488" y="182" text-anchor="middle" font-size="13" font-weight="800" fill="var(--success, #059669)">h₂₁ = 1200 / 2 = 600</text>
      <text x="488" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--success, #059669)">→ 500–750 (вар. 4)</text>
    </svg>
  `,

  // 12. Билет 1, Q10: Нагрузочная прямая с точками 1..5 (точка 1 на Iб=0 — режим B)
  ticket_q10_loadline: `
    <svg viewBox="0 0 560 245" class="ep-svg" role="img" aria-label="Нагрузочная прямая БТ с точками 1, 2, 3, 4, 5: точка 1 соответствует режиму B">
      <defs>
        <marker id="tq10-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="54" y1="210" x2="344" y2="210" stroke="currentColor" stroke-width="2" marker-end="url(#tq10-arr)"/>
      <line x1="54" y1="210" x2="54" y2="20" stroke="currentColor" stroke-width="2" marker-end="url(#tq10-arr)"/>
      <text x="36" y="32" font-size="14" font-weight="700" fill="currentColor">I_к</text>
      <text x="348" y="215" font-size="14" font-weight="700" fill="currentColor">U_кэ</text>
      <text x="42" y="226" font-size="12" fill="var(--text-muted, #64748b)">0</text>

      <!-- Saturation region shading -->
      <rect x="55" y="34" width="24" height="175" fill="var(--danger-soft, #fef2f2)" fill-opacity="0.7"/>
      <line x1="79" y1="210" x2="79" y2="195" stroke="var(--danger, #dc2626)" stroke-width="1.5"/>
      <text x="86" y="226" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">U_к.нас</text>

      <!-- Output curves -->
      <path d="M 54 210 Q 62 192 78 190 L 315 186" fill="none" stroke="var(--success, #059669)" stroke-width="2"/>
      <path d="M 54 210 Q 64 156 80 152 L 315 144" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M 54 210 Q 66 116 82 110 L 315 100" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M 54 210 Q 68 78 84 72 L 315 62" fill="none" stroke="currentColor" stroke-width="1.6"/>

      <text x="319" y="190" font-size="11" font-weight="800" fill="var(--success, #059669)">I_б = 0</text>
      <text x="319" y="148" font-size="10.5" fill="currentColor">I_б1</text>
      <text x="319" y="104" font-size="10.5" fill="currentColor">I_б2</text>
      <text x="319" y="66" font-size="10.5" fill="currentColor">I_б3</text>

      <!-- Load line from (54, 42) to (316, 210) -->
      <line x1="54" y1="42" x2="316" y2="210" stroke="var(--primary, #2563eb)" stroke-width="2.5"/>

      <!-- Points 5, 4, 3, 2, 1 -->
      <!-- Point 5 (deep saturation) -->
      <circle cx="62" cy="47" r="4.5" fill="var(--danger, #dc2626)"/>
      <text x="66" y="38" font-size="12" font-weight="800" fill="var(--danger, #dc2626)">5</text>
      <!-- Point 4 (saturation knee) -->
      <circle cx="88" cy="64" r="4.5" fill="var(--danger, #dc2626)"/>
      <text x="97" y="59" font-size="12" font-weight="800" fill="var(--danger, #dc2626)">4</text>
      <!-- Point 3 -->
      <circle cx="152" cy="105" r="4.5" fill="var(--primary, #2563eb)"/>
      <text x="161" y="99" font-size="12" font-weight="800" fill="var(--primary, #2563eb)">3</text>
      <!-- Point 2 (center = Class A) -->
      <circle cx="216" cy="146" r="4.5" fill="var(--primary, #2563eb)"/>
      <text x="225" y="140" font-size="12" font-weight="800" fill="var(--primary, #2563eb)">2</text>
      <!-- Point 1 (on Ib=0 = Class B!) -->
      <circle cx="280" cy="187" r="7" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="2.6"/>
      <circle cx="280" cy="187" r="3" fill="var(--success, #059669)"/>
      <text x="289" y="177" font-size="13" font-weight="800" fill="var(--success, #059669)">1 (Режим B!)</text>

      <!-- Legend panel -->
      <rect x="374" y="28" width="176" height="186" rx="10" fill="var(--surface-subtle, #f8fafc)" stroke="var(--border, #cbd5e1)" stroke-width="1.4"/>
      <text x="462" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">Точки на прямой</text>
      <text x="386" y="76" font-size="11.5" font-weight="800" fill="var(--success, #059669)">• Точка 1 → Режим B</text>
      <text x="394" y="92" font-size="10.5" fill="var(--text-muted, #64748b)">(на I_б = 0, отсечка)</text>
      <text x="386" y="114" font-size="11.5" font-weight="700" fill="var(--warning, #d97706)">• Между 1 и 2 → AB</text>
      <text x="386" y="136" font-size="11.5" font-weight="700" fill="var(--primary, #2563eb)">• Точка 2 (2–3) → A</text>
      <text x="386" y="158" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">• Точки 4–5 → Насыщ.</text>
      <text x="386" y="182" font-size="11.5" font-weight="700" fill="currentColor">• Правее 1 → Режим C</text>
      <text x="394" y="198" font-size="10.5" fill="var(--text-muted, #64748b)">(глубокая отсечка)</text>
    </svg>
  `,

  // 13. Билет 1, Q12: Схема двухполупериодного выпрямителя со средней точкой + Uвх, U1, U2
  ticket_q12_rectifier: `
    <svg viewBox="0 0 600 225" class="ep-svg" role="img" aria-label="Схема двухполупериодного выпрямителя со средней точкой W1, W2, 2 диода и формы Uвх, U1, U2">
      <!-- Left: Center-tapped transformer rectifier -->
      <g transform="translate(12,18)">
        <text x="155" y="12" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Схема из билета (ср. точка + 2 диода)</text>
        <!-- Primary -->
        <circle cx="24" cy="54" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle cx="24" cy="154" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
        <text x="8" y="108" font-size="13" font-weight="700" fill="currentColor">U</text>
        <path d="M 28 54 L 62 54 L 62 72 Q 74 78 62 86 Q 74 94 62 102 Q 74 110 62 118 Q 74 126 62 134 L 62 154 L 28 154" fill="none" stroke="currentColor" stroke-width="2"/>
        <!-- Core -->
        <line x1="78" y1="54" x2="78" y2="154" stroke="currentColor" stroke-width="2.2"/>
        <line x1="85" y1="54" x2="85" y2="154" stroke="currentColor" stroke-width="2.2"/>
        <!-- Secondary W1 & W2 -->
        <path d="M 102 42 L 102 58 Q 90 64 102 72 Q 90 80 102 88 L 102 104 L 102 120 Q 90 126 102 134 Q 90 142 102 150 L 102 166" fill="none" stroke="currentColor" stroke-width="2"/>
        <text x="112" y="76" font-size="12" font-weight="700" fill="currentColor">W₁</text>
        <text x="112" y="142" font-size="12" font-weight="700" fill="currentColor">W₂</text>
        <!-- Top diode -->
        <line x1="102" y1="42" x2="178" y2="42" stroke="currentColor" stroke-width="2"/>
        <polygon points="178,30 202,42 178,54" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="2"/>
        <line x1="202" y1="30" x2="202" y2="54" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
        <line x1="202" y1="42" x2="264" y2="42" stroke="currentColor" stroke-width="2"/>
        <!-- Bottom diode -->
        <line x1="102" y1="166" x2="178" y2="166" stroke="currentColor" stroke-width="2"/>
        <polygon points="178,154 202,166 178,178" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="2"/>
        <line x1="202" y1="154" x2="202" y2="178" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
        <line x1="202" y1="166" x2="264" y2="166" stroke="currentColor" stroke-width="2"/>
        <!-- Common cathodes bus -->
        <line x1="264" y1="42" x2="264" y2="166" stroke="currentColor" stroke-width="2"/>
        <!-- Center tap to Rn -->
        <circle cx="102" cy="104" r="3.5" fill="currentColor"/>
        <line x1="102" y1="104" x2="174" y2="104" stroke="currentColor" stroke-width="2"/>
        <rect x="174" y="92" width="54" height="24" rx="3" fill="var(--surface-subtle, #f8fafc)" stroke="currentColor" stroke-width="2"/>
        <text x="201" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">R_н</text>
        <line x1="228" y1="104" x2="264" y2="104" stroke="currentColor" stroke-width="2"/>
        <circle cx="264" cy="104" r="3.5" fill="currentColor"/>
      </g>

      <!-- Right: 3 waveforms -->
      <g transform="translate(328,16)">
        <!-- Uвх -->
        <text x="0" y="18" font-size="12" font-weight="700" fill="currentColor">U_вх</text>
        <line x1="36" y1="30" x2="246" y2="30" stroke="currentColor" stroke-width="1.2"/>
        <line x1="36" y1="8" x2="36" y2="52" stroke="currentColor" stroke-width="1.2"/>
        <path d="M 36 30 Q 56 4 76 30 T 116 30 T 156 30 T 196 30 T 236 30" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2"/>

        <!-- U1 -->
        <text x="0" y="94" font-size="12" font-weight="700" fill="var(--warning, #d97706)">U₁</text>
        <line x1="36" y1="112" x2="246" y2="112" stroke="currentColor" stroke-width="1.2"/>
        <line x1="36" y1="74" x2="36" y2="118" stroke="currentColor" stroke-width="1.2"/>
        <path d="M 36 112 Q 56 76 76 112 L 116 112 Q 136 76 156 112 L 196 112 Q 216 76 236 112" fill="none" stroke="var(--warning, #d97706)" stroke-width="2.2"/>
        <text x="152" y="128" font-size="10" fill="var(--text-soft, #64748b)">(1 диод — паузы)</text>

        <!-- U2 (CORRECT) -->
        <rect x="-8" y="138" width="268" height="64" rx="8" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.6"/>
        <text x="0" y="164" font-size="13" font-weight="800" fill="var(--success, #059669)">U₂ ✓</text>
        <line x1="36" y1="184" x2="246" y2="184" stroke="currentColor" stroke-width="1.2"/>
        <line x1="36" y1="146" x2="36" y2="190" stroke="currentColor" stroke-width="1.2"/>
        <path d="M 36 184 Q 56 148 76 184 Q 96 148 116 184 Q 136 148 156 184 Q 176 148 196 184 Q 216 148 236 184" fill="none" stroke="var(--success, #059669)" stroke-width="2.6"/>
        <text x="142" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success, #059669)">2-полупериодный (без пауз, f_п = 2f)</text>
      </g>
    </svg>
  `,

  // 14. PDF Q5: Сравнение прямых ВАХ германия (кривая 1) и кремния (кривая 2)
  ticket_pdf_si_ge_vax: `
    <svg viewBox="0 0 500 220" class="ep-svg" role="img" aria-label="Сравнение прямых ВАХ диодов: кривая 1 — германий (0,3 В), кривая 2 — кремний (0,7 В)">
      <defs>
        <marker id="tge-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="56" y1="182" x2="340" y2="182" stroke="currentColor" stroke-width="2" marker-end="url(#tge-arr)"/>
      <line x1="56" y1="182" x2="56" y2="20" stroke="currentColor" stroke-width="2" marker-end="url(#tge-arr)"/>
      <text x="22" y="32" font-size="13" font-weight="700" fill="currentColor">I_пр</text>
      <text x="346" y="187" font-size="13" font-weight="700" fill="currentColor">U_пр, В</text>

      <!-- Curve 1: Ge (~0.3V) -->
      <path d="M 56 182 Q 112 180 128 164 Q 144 134 156 34" fill="none" stroke="var(--warning, #d97706)" stroke-width="2.8"/>
      <line x1="124" y1="182" x2="124" y2="168" stroke="var(--warning, #d97706)" stroke-width="1.4" stroke-dasharray="3 3"/>
      <text x="124" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--warning, #d97706)">~0,3 В</text>
      <circle cx="152" cy="64" r="11" fill="var(--warning-soft, #fffbeb)" stroke="var(--warning, #d97706)" stroke-width="1.8"/>
      <text x="152" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--warning, #d97706)">1</text>

      <!-- Curve 2: Si (~0.7V) -->
      <path d="M 56 182 Q 198 181 224 166 Q 244 134 258 34" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>
      <line x1="220" y1="182" x2="220" y2="168" stroke="var(--primary, #2563eb)" stroke-width="1.4" stroke-dasharray="3 3"/>
      <text x="220" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary, #2563eb)">~0,7 В</text>
      <circle cx="254" cy="64" r="11" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="1.8"/>
      <text x="254" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--primary, #2563eb)">2</text>

      <!-- Explanation card -->
      <rect x="304" y="34" width="184" height="122" rx="10" fill="var(--surface-subtle, #f8fafc)" stroke="var(--border, #cbd5e1)" stroke-width="1.4"/>
      <text x="396" y="56" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">Запомни правило</text>
      <text x="318" y="82" font-size="11.5" font-weight="700" fill="var(--warning, #d97706)">1 — Германий (Ge)</text>
      <text x="318" y="98" font-size="10.5" fill="var(--text-muted, #64748b)">ΔW = 0,72 эВ → U_отк ≈ 0,3 В</text>
      <text x="318" y="124" font-size="11.5" font-weight="700" fill="var(--primary, #2563eb)">2 — Кремний (Si)</text>
      <text x="318" y="140" font-size="10.5" fill="var(--text-muted, #64748b)">ΔW = 1,12 эВ → U_отк ≈ 0,7 В</text>
    </svg>
  `,

  // 15. PDF Q19: Схема каскада ОЭ с фиксированным током базы и расчётом Rб = (E - Uбэ0)/Iб0
  ticket_pdf_rb_circuit: `
    <svg viewBox="0 0 540 230" class="ep-svg" role="img" aria-label="Схема каскада ОЭ с фиксированным током базы: Rб = (E - Uбэ0) / Iб0">
      <!-- +E rail -->
      <line x1="90" y1="30" x2="250" y2="30" stroke="var(--danger, #dc2626)" stroke-width="2.2"/>
      <circle cx="170" cy="30" r="4" fill="var(--danger, #dc2626)"/>
      <text x="170" y="20" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--danger, #dc2626)">+E (E_к)</text>

      <!-- Rb branch -->
      <line x1="110" y1="30" x2="110" y2="54" stroke="currentColor" stroke-width="2"/>
      <rect x="98" y="54" width="24" height="54" rx="3" fill="var(--primary-soft, #eff6ff)" stroke="var(--primary, #2563eb)" stroke-width="2"/>
      <text x="86" y="86" text-anchor="end" font-size="13" font-weight="800" fill="var(--primary, #2563eb)">R_б</text>
      <line x1="110" y1="108" x2="110" y2="144" stroke="currentColor" stroke-width="2"/>
      <line x1="110" y1="144" x2="178" y2="144" stroke="currentColor" stroke-width="2"/>
      <text x="144" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary, #2563eb)">I_б0 →</text>

      <!-- Rk branch -->
      <line x1="222" y1="30" x2="222" y2="54" stroke="currentColor" stroke-width="2"/>
      <rect x="210" y="54" width="24" height="54" rx="3" fill="var(--surface-subtle, #f8fafc)" stroke="currentColor" stroke-width="2"/>
      <text x="244" y="86" font-size="13" font-weight="700" fill="currentColor">R_к</text>
      <line x1="222" y1="108" x2="222" y2="126" stroke="currentColor" stroke-width="2"/>

      <!-- NPN BJT -->
      <circle cx="204" cy="144" r="28" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="192" y1="126" x2="192" y2="162" stroke="currentColor" stroke-width="3"/>
      <line x1="178" y1="144" x2="192" y2="144" stroke="currentColor" stroke-width="2"/>
      <!-- Collector -->
      <line x1="192" y1="134" x2="222" y2="126" stroke="currentColor" stroke-width="2"/>
      <!-- Emitter with arrow OUT -->
      <line x1="192" y1="154" x2="222" y2="164" stroke="currentColor" stroke-width="2"/>
      <polygon points="222,164 210,156 213,166" fill="currentColor"/>
      <line x1="222" y1="164" x2="222" y2="194" stroke="currentColor" stroke-width="2"/>

      <!-- Ground -->
      <line x1="198" y1="194" x2="246" y2="194" stroke="currentColor" stroke-width="2.2"/>
      <line x1="208" y1="201" x2="236" y2="201" stroke="currentColor" stroke-width="1.8"/>
      <line x1="216" y1="208" x2="228" y2="208" stroke="currentColor" stroke-width="1.5"/>

      <!-- Ube0 indicator -->
      <text x="150" y="178" font-size="11.5" font-weight="700" fill="var(--success, #059669)">U_бэ0 ≈ 0,7 В</text>

      <!-- KVL formula box -->
      <rect x="284" y="42" width="242" height="148" rx="10" fill="var(--surface-subtle, #f8fafc)" stroke="var(--primary-border, #93c5fd)" stroke-width="1.6"/>
      <text x="405" y="66" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--primary, #2563eb)">2-й закон Кирхгофа для входа</text>
      <text x="405" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">E = I_б0 · R_б + U_бэ0</text>
      <line x1="306" y1="112" x2="504" y2="112" stroke="var(--border, #cbd5e1)" stroke-width="1"/>
      <text x="405" y="142" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--success, #059669)">R_б = (E − U_бэ0) / I_б0</text>
      <text x="405" y="170" text-anchor="middle" font-size="11" fill="var(--text-muted, #64748b)">Напряжение на R_б равно E − U_бэ0</text>
    </svg>
  `,

  // 16. PDF Тест 2, Q4: УГО NPN транзистора (стрелка наружу) + соответствие ВАХ
  ticket_pdf_npn_ugo: `
    <svg viewBox="0 0 500 185" class="ep-svg" role="img" aria-label="УГО биполярного транзистора n-p-n (стрелка наружу) и p-n-p (стрелка внутрь)">
      <!-- NPN (correct in PDF) -->
      <rect x="16" y="16" width="222" height="154" rx="10" fill="var(--success-soft, #ecfdf5)" stroke="var(--success, #059669)" stroke-width="1.8"/>
      <text x="127" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--success, #059669)">NPN (ответ в PDF: вар. 4) ✓</text>
      <circle cx="127" cy="96" r="32" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="113" y1="76" x2="113" y2="116" stroke="currentColor" stroke-width="3.2"/>
      <line x1="72" y1="96" x2="113" y2="96" stroke="currentColor" stroke-width="2.2"/>
      <line x1="113" y1="86" x2="147" y2="68" stroke="currentColor" stroke-width="2.2"/>
      <line x1="147" y1="68" x2="147" y2="52" stroke="currentColor" stroke-width="2.2"/>
      <line x1="113" y1="106" x2="147" y2="124" stroke="currentColor" stroke-width="2.2"/>
      <polygon points="147,124 134,113 130,123" fill="var(--success, #059669)"/>
      <line x1="147" y1="124" x2="147" y2="140" stroke="currentColor" stroke-width="2.2"/>
      <text x="64" y="92" font-size="12" font-weight="700" fill="currentColor">Б</text>
      <text x="156" y="66" font-size="12" font-weight="700" fill="currentColor">К</text>
      <text x="156" y="136" font-size="12" font-weight="700" fill="var(--success, #059669)">Э</text>
      <text x="127" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Стрелка НАРУЖУ • +U_кэ, +I_к</text>

      <!-- PNP (for comparison) -->
      <rect x="262" y="16" width="222" height="154" rx="10" fill="var(--surface-subtle, #f8fafc)" stroke="var(--border, #cbd5e1)" stroke-width="1.5"/>
      <text x="373" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text-muted, #64748b)">PNP (для сравнения)</text>
      <circle cx="373" cy="96" r="32" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="359" y1="76" x2="359" y2="116" stroke="currentColor" stroke-width="3.2"/>
      <line x1="318" y1="96" x2="359" y2="96" stroke="currentColor" stroke-width="2.2"/>
      <line x1="359" y1="86" x2="393" y2="68" stroke="currentColor" stroke-width="2.2"/>
      <line x1="393" y1="68" x2="393" y2="52" stroke="currentColor" stroke-width="2.2"/>
      <line x1="359" y1="106" x2="393" y2="124" stroke="currentColor" stroke-width="2.2"/>
      <polygon points="362,107 375,118 379,108" fill="var(--primary, #2563eb)"/>
      <line x1="393" y1="124" x2="393" y2="140" stroke="currentColor" stroke-width="2.2"/>
      <text x="310" y="92" font-size="12" font-weight="700" fill="currentColor">Б</text>
      <text x="402" y="66" font-size="12" font-weight="700" fill="currentColor">К</text>
      <text x="402" y="136" font-size="12" font-weight="700" fill="var(--primary, #2563eb)">Э</text>
      <text x="373" y="158" text-anchor="middle" font-size="11" fill="var(--text-muted, #64748b)">Стрелка ВНУТРЬ • −U_кэ, −I_к</text>
    </svg>
  `
};

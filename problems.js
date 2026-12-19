// Интерактивные расчётные задачи по курсу «Электронные приборы» (ЭП)
// Собраны по конспектам лекций: стабилитрон (стр. 19–20) и расчёт каскадов ОЭ (конспект Стаса, stas_10–12).

(function () {
  'use strict';

  const E24 = [
    10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30,
    33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91
  ];

  function ceilE24(ohms) {
    if (ohms <= 0) return 10;
    const exp = Math.floor(Math.log10(ohms)) - 1;
    for (let d = 0; d <= 2; d++) {
      const s = Math.pow(10, exp + d);
      for (let i = 0; i < E24.length; i++) {
        const val = E24[i] * s;
        if (val >= ohms - 1e-6) {
          return Math.round(val * 10) / 10;
        }
      }
    }
    return Math.ceil(ohms);
  }

  function fmt(num, digits = 2) {
    const rounded = Number(Number(num).toFixed(digits));
    return String(rounded).replace('.', ',');
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // ==================== SVG DIAGRAMS ====================

  function svgZener(v) {
    const uLine = `${fmt(v.uIn1, 0)}–${fmt(v.uIn2, 0)} В`;
    return `
      <svg viewBox="0 0 640 245" class="ep-svg" role="img" aria-label="Схема параметрического стабилизатора на стабилитроне и нагрузочная прямая">
        <defs>
          <marker id="prob-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Schematic -->
        <text x="155" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Схема стабилизатора</text>

        <!-- Input terminals -->
        <circle cx="38" cy="68" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <circle cx="38" cy="196" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="16" y="73" font-size="14" font-weight="700" fill="currentColor">+</text>
        <text x="18" y="201" font-size="14" font-weight="700" fill="currentColor">−</text>
        <line x1="38" y1="80" x2="38" y2="184" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#prob-arr)"/>
        <text x="10" y="128" font-size="12" font-weight="600" fill="currentColor">U<tspan dy="3" font-size="9">вх</tspan></text>
        <text x="8" y="146" font-size="11" fill="var(--primary, #2563eb)">${uLine}</text>

        <!-- Top rail + Ballast resistor R -->
        <line x1="42" y1="68" x2="88" y2="68" stroke="currentColor" stroke-width="2"/>
        <rect x="88" y="56" width="58" height="24" rx="2" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="117" y="49" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary, #2563eb)">R = ?</text>
        <line x1="146" y1="68" x2="274" y2="68" stroke="currentColor" stroke-width="2"/>

        <!-- Bottom rail -->
        <line x1="42" y1="196" x2="274" y2="196" stroke="currentColor" stroke-width="2"/>

        <!-- Nodes -->
        <circle cx="192" cy="68" r="3.5" fill="currentColor"/>
        <circle cx="192" cy="196" r="3.5" fill="currentColor"/>

        <!-- Zener diode (reverse biased: cathode up, anode down) -->
        <line x1="192" y1="68" x2="192" y2="112" stroke="currentColor" stroke-width="2"/>
        <line x1="192" y1="144" x2="192" y2="196" stroke="currentColor" stroke-width="2"/>
        <!-- Cathode bar with zener wings -->
        <path d="M 176 112 L 208 112 L 214 104 M 176 112 L 170 120" fill="none" stroke="currentColor" stroke-width="2.2"/>
        <!-- Triangle pointing UP (anode bottom, cathode top) -->
        <polygon points="192,113 177,142 207,142" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="150" y="132" font-size="12" font-weight="600" fill="currentColor">VD</text>
        <text x="135" y="150" font-size="11" fill="var(--text-muted, #64748b)">${fmt(v.uSt, 1)} В</text>

        <!-- Current arrow Iст -->
        <line x1="208" y1="80" x2="208" y2="100" stroke="var(--primary, #2563eb)" stroke-width="1.6" marker-end="url(#prob-arr)"/>
        <text x="215" y="94" font-size="11" font-weight="600" fill="var(--primary, #2563eb)">I<tspan dy="3" font-size="8">ст</tspan></text>

        <!-- Load resistor Rn -->
        <line x1="274" y1="68" x2="274" y2="102" stroke="currentColor" stroke-width="2"/>
        <rect x="262" y="102" width="24" height="58" rx="2" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <line x1="274" y1="160" x2="274" y2="196" stroke="currentColor" stroke-width="2"/>
        <text x="294" y="128" font-size="12" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="9">н</tspan></text>
        <text x="294" y="146" font-size="11" fill="var(--text-muted, #64748b)">${fmt(v.rLoadK, 2)} кОм</text>

        <!-- Divider -->
        <line x1="354" y1="18" x2="354" y2="230" stroke="var(--border, #cbd5e1)" stroke-width="1.2" stroke-dasharray="4 4"/>

        <!-- RIGHT: Reverse Zener VAH + Load Line -->
        <text x="498" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">ВАХ стабилитрона и нагрузочная прямая</text>

        <!-- Axes in III quadrant (origin top-right of plot) -->
        <line x1="595" y1="54" x2="380" y2="54" stroke="currentColor" stroke-width="1.8" marker-end="url(#prob-arr)"/>
        <line x1="595" y1="54" x2="595" y2="228" stroke="currentColor" stroke-width="1.8" marker-end="url(#prob-arr)"/>
        <text x="366" y="70" font-size="12" font-style="italic" fill="currentColor">−U</text>
        <text x="604" y="226" font-size="12" font-style="italic" fill="currentColor">−I<tspan dy="3" font-size="9">ст</tspan></text>

        <!-- Zener reverse breakdown curve -->
        <path d="M 595 54 Q 515 56 490 68 Q 475 78 470 218" fill="none" stroke="currentColor" stroke-width="2.4"/>

        <!-- Min / Max markers on curve -->
        <line x1="473" y1="95" x2="595" y2="95" stroke="var(--success, #059669)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="601" y="99" font-size="10" fill="var(--success, #059669)">I<tspan dy="2" font-size="8">min</tspan></text>

        <line x1="471" y1="192" x2="595" y2="192" stroke="var(--danger, #dc2626)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="601" y="196" font-size="10" fill="var(--danger, #dc2626)">I<tspan dy="2" font-size="8">max</tspan></text>

        <!-- Load line -->
        <line x1="418" y1="54" x2="595" y2="212" stroke="var(--primary, #2563eb)" stroke-width="2"/>
        <circle cx="473" cy="103" r="4.5" fill="var(--primary, #2563eb)"/>
        <text x="424" y="44" text-anchor="middle" font-size="10" fill="var(--primary, #2563eb)">E·R<tspan dy="2" font-size="8">н</tspan><tspan dy="-2">/(R+R</tspan><tspan dy="2" font-size="8">н</tspan><tspan dy="-2">)</tspan></text>
        <text x="556" y="220" text-anchor="end" font-size="11" fill="var(--primary, #2563eb)">E / R</text>
        <text x="456" y="128" text-anchor="end" font-size="11" font-weight="600" fill="var(--primary, #2563eb)">U<tspan dy="2" font-size="8">ст</tspan></text>
      </svg>
    `;
  }

  function svgFixedIb(v) {
    return `
      <svg viewBox="0 0 420 265" class="ep-svg" role="img" aria-label="Схема каскада ОЭ с фиксированным током базы">
        <defs>
          <marker id="prob-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- Top power rail +E -->
        <line x1="90" y1="36" x2="290" y2="36" stroke="currentColor" stroke-width="2.2"/>
        <circle cx="290" cy="36" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="302" y="41" font-size="14" font-weight="700" fill="var(--primary, #2563eb)">+E = ${fmt(v.E, 1)} В</text>

        <!-- Rb branch -->
        <line x1="120" y1="36" x2="120" y2="66" stroke="currentColor" stroke-width="2"/>
        <rect x="108" y="66" width="24" height="56" rx="2" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="98" y="99" text-anchor="end" font-size="13" font-weight="700" fill="var(--primary, #2563eb)">R<tspan dy="3" font-size="9">б</tspan><tspan dy="-3"> = ?</tspan></text>
        <line x1="120" y1="122" x2="120" y2="168" stroke="currentColor" stroke-width="2"/>
        <line x1="120" y1="168" x2="196" y2="168" stroke="currentColor" stroke-width="2"/>
        <!-- Ib arrow -->
        <line x1="138" y1="158" x2="174" y2="158" stroke="var(--primary, #2563eb)" stroke-width="1.6" marker-end="url(#prob-arr-b)"/>
        <text x="156" y="150" text-anchor="middle" font-size="11" font-weight="600" fill="var(--primary, #2563eb)">I<tspan dy="2" font-size="8">б0</tspan></text>

        <!-- Rk branch -->
        <line x1="238" y1="36" x2="238" y2="66" stroke="currentColor" stroke-width="2"/>
        <rect x="226" y="66" width="24" height="56" rx="2" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="260" y="92" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="9">к</tspan></text>
        <text x="260" y="110" font-size="11" fill="var(--text-muted, #64748b)">${fmt(v.rK, 2)} кОм</text>
        <line x1="238" y1="122" x2="238" y2="146" stroke="currentColor" stroke-width="2"/>
        <!-- Ik arrow -->
        <line x1="252" y1="126" x2="252" y2="145" stroke="var(--success, #059669)" stroke-width="1.6" marker-end="url(#prob-arr-b)"/>
        <text x="260" y="140" font-size="11" font-weight="600" fill="var(--success, #059669)">I<tspan dy="2" font-size="8">к0</tspan></text>

        <!-- Collector output tap -->
        <circle cx="238" cy="142" r="3.5" fill="currentColor"/>
        <line x1="238" y1="142" x2="318" y2="142" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="318" cy="142" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="328" y="147" font-size="12" font-weight="600" fill="currentColor">U<tspan dy="3" font-size="9">кэ0</tspan><tspan dy="-3"> = E/2</tspan></text>

        <!-- NPN BJT -->
        <circle cx="216" cy="168" r="28" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <line x1="198" y1="149" x2="198" y2="187" stroke="currentColor" stroke-width="3"/>
        <!-- Collector lead -->
        <line x1="198" y1="160" x2="238" y2="146" stroke="currentColor" stroke-width="2"/>
        <!-- Emitter lead with NPN arrow -->
        <line x1="198" y1="176" x2="238" y2="190" stroke="currentColor" stroke-width="2"/>
        <polygon points="234,189 220,180 217,189" fill="currentColor"/>
        <line x1="238" y1="190" x2="238" y2="226" stroke="currentColor" stroke-width="2"/>

        <!-- Ground rail -->
        <line x1="90" y1="226" x2="318" y2="226" stroke="currentColor" stroke-width="2.2"/>
        <line x1="224" y1="226" x2="252" y2="226" stroke="currentColor" stroke-width="3"/>
        <line x1="230" y1="234" x2="246" y2="234" stroke="currentColor" stroke-width="2.2"/>
        <line x1="235" y1="241" x2="241" y2="241" stroke="currentColor" stroke-width="2"/>

        <!-- Ube label -->
        <line x1="120" y1="176" x2="120" y2="218" stroke="var(--text-soft, #64748b)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#prob-arr-b)"/>
        <text x="110" y="203" text-anchor="end" font-size="11" fill="var(--text-muted, #64748b)">U<tspan dy="2" font-size="8">бэ0</tspan><tspan dy="-2"> ≈ ${fmt(v.uBe, 1)} В</tspan></text>
      </svg>
    `;
  }

  function svgDivider(v) {
    return `
      <svg viewBox="0 0 460 275" class="ep-svg" role="img" aria-label="Схема каскада ОЭ с делителем напряжения в цепи базы">
        <defs>
          <marker id="prob-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- Top power rail +E -->
        <line x1="95" y1="32" x2="320" y2="32" stroke="currentColor" stroke-width="2.2"/>
        <circle cx="320" cy="32" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="332" y="37" font-size="14" font-weight="700" fill="var(--primary, #2563eb)">+E = ${fmt(v.E, 1)} В</text>

        <!-- R1 (upper divider) -->
        <line x1="130" y1="32" x2="130" y2="62" stroke="currentColor" stroke-width="2"/>
        <rect x="118" y="62" width="24" height="54" rx="2" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="108" y="94" text-anchor="end" font-size="13" font-weight="700" fill="var(--primary, #2563eb)">R<tspan dy="3" font-size="9">1</tspan><tspan dy="-3"> = ?</tspan></text>
        <line x1="130" y1="116" x2="130" y2="152" stroke="currentColor" stroke-width="2"/>

        <!-- Base node -->
        <circle cx="130" cy="152" r="3.5" fill="currentColor"/>
        <line x1="130" y1="152" x2="226" y2="152" stroke="currentColor" stroke-width="2"/>

        <!-- R2 (lower divider) -->
        <line x1="130" y1="152" x2="130" y2="174" stroke="currentColor" stroke-width="2"/>
        <rect x="118" y="174" width="24" height="52" rx="2" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="108" y="205" text-anchor="end" font-size="13" font-weight="700" fill="var(--primary, #2563eb)">R<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"> = ?</tspan></text>
        <line x1="130" y1="226" x2="130" y2="244" stroke="currentColor" stroke-width="2"/>

        <!-- Current arrows Iд + Iб0, Iд, Iб0 -->
        <line x1="152" y1="120" x2="152" y2="142" stroke="var(--warning, #d97706)" stroke-width="1.5" marker-end="url(#prob-arr-d)"/>
        <text x="158" y="135" font-size="10" font-weight="600" fill="var(--warning, #d97706)">I<tspan dy="2" font-size="8">д</tspan><tspan dy="-2">+I</tspan><tspan dy="2" font-size="8">б0</tspan></text>

        <line x1="152" y1="184" x2="152" y2="212" stroke="var(--warning, #d97706)" stroke-width="1.5" marker-end="url(#prob-arr-d)"/>
        <text x="159" y="203" font-size="11" font-weight="600" fill="var(--warning, #d97706)">I<tspan dy="2" font-size="8">д</tspan></text>

        <line x1="168" y1="164" x2="204" y2="164" stroke="var(--primary, #2563eb)" stroke-width="1.5" marker-end="url(#prob-arr-d)"/>
        <text x="186" y="178" text-anchor="middle" font-size="11" font-weight="600" fill="var(--primary, #2563eb)">I<tspan dy="2" font-size="8">б0</tspan></text>

        <!-- Rk branch -->
        <line x1="268" y1="32" x2="268" y2="62" stroke="currentColor" stroke-width="2"/>
        <rect x="256" y="62" width="24" height="54" rx="2" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="290" y="86" font-size="13" font-weight="600" fill="currentColor">R<tspan dy="3" font-size="9">к</tspan></text>
        <text x="290" y="104" font-size="11" fill="var(--text-muted, #64748b)">${fmt(v.rK, 2)} кОм</text>
        <line x1="268" y1="116" x2="268" y2="132" stroke="currentColor" stroke-width="2"/>

        <!-- Collector output tap -->
        <circle cx="268" cy="128" r="3.5" fill="currentColor"/>
        <line x1="268" y1="128" x2="348" y2="128" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="348" cy="128" r="4" fill="var(--surface-diagram, #fff)" stroke="currentColor" stroke-width="2"/>
        <text x="358" y="133" font-size="12" font-weight="600" fill="currentColor">U<tspan dy="3" font-size="9">кэ0</tspan><tspan dy="-3"> = E/2</tspan></text>

        <!-- NPN BJT -->
        <circle cx="246" cy="152" r="28" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <line x1="228" y1="133" x2="228" y2="171" stroke="currentColor" stroke-width="3"/>
        <line x1="228" y1="144" x2="268" y2="130" stroke="currentColor" stroke-width="2"/>
        <line x1="228" y1="160" x2="268" y2="174" stroke="currentColor" stroke-width="2"/>
        <polygon points="264,173 250,164 247,173" fill="currentColor"/>
        <line x1="268" y1="174" x2="268" y2="244" stroke="currentColor" stroke-width="2"/>

        <!-- Ground rail -->
        <line x1="95" y1="244" x2="348" y2="244" stroke="currentColor" stroke-width="2.2"/>
        <line x1="254" y1="244" x2="282" y2="244" stroke="currentColor" stroke-width="3"/>
        <line x1="260" y1="252" x2="276" y2="252" stroke="currentColor" stroke-width="2.2"/>
        <line x1="265" y1="259" x2="271" y2="259" stroke="currentColor" stroke-width="2"/>
      </svg>
    `;
  }

  function svgVahLoadLine(v, titleSuffix) {
    const ikMax = v.E / v.rK; // мА
    return `
      <svg viewBox="0 0 640 245" class="ep-svg" role="img" aria-label="Входная и выходная ВАХ транзистора с нагрузочной прямой (${titleSuffix})">
        <defs>
          <marker id="prob-arr-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Input VAH Ib(Ube) -->
        <text x="150" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">1. Входная ВАХ: I<tspan dy="2" font-size="9">б</tspan><tspan dy="-2">(U</tspan><tspan dy="2" font-size="9">бэ</tspan><tspan dy="-2">)</tspan></text>
        <line x1="56" y1="210" x2="56" y2="38" stroke="currentColor" stroke-width="1.8" marker-end="url(#prob-arr-v)"/>
        <line x1="56" y1="210" x2="275" y2="210" stroke="currentColor" stroke-width="1.8" marker-end="url(#prob-arr-v)"/>
        <text x="46" y="45" text-anchor="end" font-size="12" font-style="italic" fill="currentColor">I<tspan dy="2" font-size="9">б</tspan></text>
        <text x="272" y="228" text-anchor="end" font-size="12" font-style="italic" fill="currentColor">U<tspan dy="2" font-size="9">бэ</tspan></text>

        <!-- Exponential input curve -->
        <path d="M 56 210 Q 130 208 158 190 Q 186 168 205 64" fill="none" stroke="currentColor" stroke-width="2.4"/>

        <!-- Operating point on input VAH -->
        <line x1="56" y1="138" x2="184" y2="138" stroke="var(--primary, #2563eb)" stroke-width="1.5" stroke-dasharray="5 3"/>
        <line x1="184" y1="138" x2="184" y2="210" stroke="var(--primary, #2563eb)" stroke-width="1.5" stroke-dasharray="5 3"/>
        <circle cx="184" cy="138" r="4.5" fill="var(--primary, #2563eb)"/>
        <text x="50" y="142" text-anchor="end" font-size="11" font-weight="700" fill="var(--primary, #2563eb)">${fmt(v.iB_uA, 0)} мкА</text>
        <text x="184" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="var(--primary, #2563eb)">U<tspan dy="2" font-size="8">бэ0</tspan><tspan dy="-2"> = ${fmt(v.uBe, 1)} В</tspan></text>

        <!-- Transfer arrow between charts -->
        <line x1="335" y1="126" x2="286" y2="126" stroke="var(--warning, #d97706)" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#prob-arr-v)"/>
        <text x="311" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warning, #d97706)">I<tspan dy="2" font-size="8">б0</tspan></text>

        <!-- RIGHT: Output VAH Ik(Uke) + Load Line -->
        <text x="485" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">2. Выходная ВАХ и нагрузочная прямая</text>
        <line x1="370" y1="210" x2="370" y2="38" stroke="currentColor" stroke-width="1.8" marker-end="url(#prob-arr-v)"/>
        <line x1="370" y1="210" x2="615" y2="210" stroke="currentColor" stroke-width="1.8" marker-end="url(#prob-arr-v)"/>
        <text x="360" y="45" text-anchor="end" font-size="12" font-style="italic" fill="currentColor">I<tspan dy="2" font-size="9">к</tspan></text>
        <text x="614" y="228" text-anchor="end" font-size="12" font-style="italic" fill="currentColor">U<tspan dy="2" font-size="9">кэ</tspan></text>

        <!-- Family of output curves -->
        <path d="M 370 210 Q 380 176 402 174 L 585 166" fill="none" stroke="var(--text-soft, #94a3b8)" stroke-width="1.4"/>
        <path d="M 370 210 Q 382 138 408 134 L 585 124" fill="none" stroke="currentColor" stroke-width="2.1"/>
        <path d="M 370 210 Q 384 102 412 96 L 585 84" fill="none" stroke="var(--text-soft, #94a3b8)" stroke-width="1.4"/>
        <path d="M 370 210 Q 386 72 416 64 L 585 52" fill="none" stroke="var(--text-soft, #94a3b8)" stroke-width="1.4"/>

        <!-- Load line from (0, E/Rk) to (E, 0) -->
        <line x1="370" y1="54" x2="574" y2="210" stroke="var(--danger, #dc2626)" stroke-width="2.2"/>

        <!-- Operating point A (midpoint) -->
        <circle cx="472" cy="132" r="5" fill="var(--primary, #2563eb)"/>
        <text x="480" y="122" font-size="12" font-weight="700" fill="var(--primary, #2563eb)">A (реж. А)</text>
        <text x="588" y="128" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">${fmt(v.iB_uA, 0)} мкА</text>

        <!-- Projections of A -->
        <line x1="472" y1="132" x2="472" y2="210" stroke="var(--primary, #2563eb)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <line x1="370" y1="132" x2="472" y2="132" stroke="var(--primary, #2563eb)" stroke-width="1.3" stroke-dasharray="4 3"/>

        <!-- Axis ticks -->
        <text x="364" y="58" text-anchor="end" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">${fmt(ikMax, 1)} мА</text>
        <text x="364" y="136" text-anchor="end" font-size="10" fill="var(--primary, #2563eb)">${fmt(ikMax / 2, 1)}</text>
        <text x="472" y="226" text-anchor="middle" font-size="10" fill="var(--primary, #2563eb)">${fmt(v.E / 2, 1)} В</text>
        <text x="574" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">${fmt(v.E, 1)} В</text>
      </svg>
    `;
  }

  // ==================== PROBLEMS CATALOG ====================

  window.EP_PROBLEMS = [
    {
      id: 'zener_stabilizer',
      number: 1,
      category: 'Диоды и стабилитроны',
      source: 'Конспект лекций, стр. 19–20',
      title: 'Расчёт параметрического стабилизатора на стабилитроне',
      shortDesc: 'Выбор балластного резистора R и проверка обеспечения стабилизации на границах Uвх1..Uвх2.',
      noteSectionId: 'diode_zener',
      formulas: [
        'Uвх.ср = (Uвх1 + Uвх2) / 2',
        'Iст.ср = (Iст.min + Iст.max) / 2',
        'R = (Uвх.ср − Uст) / (Iст.ср + Uст / Rн)',
        'Iст(Uвх) = Uвх / R − ((R + Rн) / (R · Rн)) · Uст = (Uвх − Uст) / R − Uст / Rн',
        'Условие стабилизации: Iст.min ≤ Iст(Uвх1) и Iст(Uвх2) ≤ Iст.max'
      ],
      defaultVariant() {
        return {
          uIn1: 12,
          uIn2: 16,
          uSt: 10,
          rLoadK: 1,
          iMin: 4,
          iMax: 28,
          isLecture: true
        };
      },
      generateVariant() {
        const presets = [
          { uIn1: 11, uIn2: 15, uSt: 8.2, rLoadK: 0.82, iMin: 5, iMax: 35 },
          { uIn1: 14, uIn2: 18, uSt: 12, rLoadK: 1.2, iMin: 3, iMax: 25 },
          { uIn1: 10, uIn2: 14, uSt: 6.8, rLoadK: 0.68, iMin: 5, iMax: 45 },
          { uIn1: 13, uIn2: 17, uSt: 10, rLoadK: 1.0, iMin: 3, iMax: 35 },
          { uIn1: 15, uIn2: 21, uSt: 12, rLoadK: 1.5, iMin: 5, iMax: 25 },
          { uIn1: 8.5, uIn2: 11.5, uSt: 5.6, rLoadK: 0.56, iMin: 4, iMax: 40 },
          { uIn1: 16, uIn2: 22, uSt: 15, rLoadK: 1.5, iMin: 4, iMax: 30 }
        ];
        return Object.assign({}, pick(presets), { isLecture: false });
      },
      solve(v) {
        const uInAvg = (v.uIn1 + v.uIn2) / 2;
        const iStAvg = (v.iMin + v.iMax) / 2; // мА
        const iLoad = v.uSt / v.rLoadK; // мА (В / кОм = мА)
        const rExact = ((uInAvg - v.uSt) / (iStAvg + iLoad)) * 1000; // Ом
        const rStd = ceilE24(rExact); // Ом (ближайший больший номинал ряда E24)
        const iAt1 = ((v.uIn1 - v.uSt) / rStd) * 1000 - iLoad; // мА
        const iAt2 = ((v.uIn2 - v.uSt) / rStd) * 1000 - iLoad; // мА
        const iAt1Exact = ((v.uIn1 - v.uSt) / rExact) * 1000 - iLoad;
        const iAt2Exact = ((v.uIn2 - v.uSt) / rExact) * 1000 - iLoad;
        const ok = iAt1 >= v.iMin && iAt2 <= v.iMax;
        return { uInAvg, iStAvg, iLoad, rExact, rStd, iAt1, iAt2, iAt1Exact, iAt2Exact, ok };
      },
      getGiven(v) {
        return [
          `Uвх1 = ${fmt(v.uIn1, 1)} В`,
          `Uвх2 = ${fmt(v.uIn2, 1)} В`,
          `Uст = ${fmt(v.uSt, 1)} В`,
          `Rн = ${fmt(v.rLoadK, 2)} кОм`,
          `Iст = ${fmt(v.iMin, 0)} — ${fmt(v.iMax, 0)} мА`
        ];
      },
      getTaskText() {
        return 'Рассчитать балластное сопротивление R (выбрать ближайший стандартный номинал E24), найти токи стабилитрона на границах Uвх1 и Uвх2 и определить, будет ли обеспечена стабилизация.';
      },
      renderDiagram(v) {
        return svgZener(v);
      },
      getInputs(v) {
        const s = this.solve(v);
        return [
          {
            id: 'r',
            label: 'Балластное сопротивление R (расч. или E24)',
            unit: 'Ом',
            type: 'number',
            placeholder: 'например, 160',
            expected: [s.rExact, s.rStd],
            tolerancePct: 6,
            displayExpected: `${fmt(s.rExact, 1)} Ом → стандарт ${fmt(s.rStd, 0)} Ом`
          },
          {
            id: 'i1',
            label: `Ток Iст при Uвх1 = ${fmt(v.uIn1, 1)} В`,
            unit: 'мА',
            type: 'number',
            placeholder: 'например, 2.5',
            expected: [s.iAt1, s.iAt1Exact],
            toleranceAbs: 0.6,
            tolerancePct: 8,
            displayExpected: `${fmt(s.iAt1, 2)} мА (при R = ${fmt(s.rStd, 0)} Ом)`
          },
          {
            id: 'i2',
            label: `Ток Iст при Uвх2 = ${fmt(v.uIn2, 1)} В`,
            unit: 'мА',
            type: 'number',
            placeholder: 'например, 27.5',
            expected: [s.iAt2, s.iAt2Exact],
            toleranceAbs: 0.8,
            tolerancePct: 8,
            displayExpected: `${fmt(s.iAt2, 2)} мА (при R = ${fmt(s.rStd, 0)} Ом)`
          },
          {
            id: 'ok',
            label: 'Будет ли обеспечена стабилизация?',
            type: 'choice',
            options: [
              { value: 'yes', label: 'Да, токи в пределах [Iст.min; Iст.max]' },
              { value: 'no', label: 'Нет, выход за допустимый диапазон токов' }
            ],
            expected: s.ok ? 'yes' : 'no',
            displayExpected: s.ok ? 'Да (стабилизация обеспечена)' : 'Нет (стабилизация не обеспечена)'
          }
        ];
      },
      getSteps(v) {
        const s = this.solve(v);
        const rLoadOhm = Math.round(v.rLoadK * 1000);
        return [
          {
            title: 'Среднее входное напряжение',
            formula: `Uвх.ср = (Uвх1 + Uвх2) / 2 = (${fmt(v.uIn1, 1)} + ${fmt(v.uIn2, 1)}) / 2 = ${fmt(s.uInAvg, 2)} В`
          },
          {
            title: 'Средний ток стабилитрона и ток нагрузки',
            formula: `Iст.ср = (${fmt(v.iMin, 0)} + ${fmt(v.iMax, 0)}) / 2 = ${fmt(s.iStAvg, 1)} мА;  Iн = Uст / Rн = ${fmt(v.uSt, 1)} / ${fmt(v.rLoadK, 2)} кОм = ${fmt(s.iLoad, 2)} мА`
          },
          {
            title: 'Расчёт балластного резистора R',
            formula: `R = (Uвх.ср − Uст) / (Iст.ср + Iн) = (${fmt(s.uInAvg, 2)} − ${fmt(v.uSt, 1)}) / (${fmt(s.iStAvg, 1)} + ${fmt(s.iLoad, 2)})·10⁻³ = ${fmt(s.rExact, 1)} Ом`
          },
          {
            title: 'Выбор стандартного номинала (ряд E24)',
            formula: `R = ${fmt(s.rStd, 0)} Ом`
          },
          {
            title: 'Проверка токов на границах диапазона Uвх',
            formula: `Iст(Uвх1) = ${fmt(v.uIn1, 1)}/${fmt(s.rStd, 0)} − (${fmt(s.rStd + rLoadOhm, 0)}/(${fmt(s.rStd, 0)}·${rLoadOhm}))·${fmt(v.uSt, 1)} = ${fmt(s.iAt1, 2)} мА\nIст(Uвх2) = ${fmt(v.uIn2, 1)}/${fmt(s.rStd, 0)} − (${fmt(s.rStd + rLoadOhm, 0)}/(${fmt(s.rStd, 0)}·${rLoadOhm}))·${fmt(v.uSt, 1)} = ${fmt(s.iAt2, 2)} мА`
          },
          {
            title: 'Вывод',
            formula: s.ok
              ? `Оба тока (${fmt(s.iAt1, 2)} мА и ${fmt(s.iAt2, 2)} мА) лежат в рабочем диапазоне [${fmt(v.iMin, 0)}; ${fmt(v.iMax, 0)}] мА → стабилизация ОБЕСПЕЧЕНА.`
              : `При Uвх1 ток ${fmt(s.iAt1, 2)} мА ${s.iAt1 < v.iMin ? `< Iст.min (${fmt(v.iMin, 0)} мА)` : ''}${s.iAt2 > v.iMax ? `; при Uвх2 ток ${fmt(s.iAt2, 2)} мА > Iст.max (${fmt(v.iMax, 0)} мА)` : ''} → стабилизация НЕ обеспечена.`
          }
        ];
      }
    },

    {
      id: 'bjt_fixed_ib_beta',
      number: 2,
      category: 'Биполярные транзисторы (каскад ОЭ)',
      source: 'Конспект Стаса, stas_10–11',
      title: 'Схема с фиксированным током базы (по заданному β)',
      shortDesc: 'Расчёт рабочей точки в режиме А и сопротивления базового резистора Rб по среднему β (h21э).',
      noteSectionId: 'bjt_schemes',
      formulas: [
        'Режим А (середина нагрузочной прямой): Uкэ0 = E / 2',
        'Iк0 = (E − Uкэ0) / Rк = E / (2 · Rк)',
        'βср = (βmin + βmax) / 2,  Iб0 ≈ Iк0 / βср',
        'Точно: Rб = (E − Uбэ0) / Iб0   (для Si: Uбэ0 ≈ 0,5…0,6 В)',
        'Приближённо: Rб ≈ E / Iб0'
      ],
      defaultVariant() {
        return {
          E: 10,
          rK: 1,
          betaMin: 50,
          betaMax: 150,
          uBe: 0.5,
          isLecture: true
        };
      },
      generateVariant() {
        const presets = [
          { E: 12, rK: 1.5, betaMin: 60, betaMax: 140, uBe: 0.6 },
          { E: 12, rK: 2, betaMin: 40, betaMax: 120, uBe: 0.6 },
          { E: 15, rK: 1.5, betaMin: 80, betaMax: 160, uBe: 0.6 },
          { E: 9, rK: 1.5, betaMin: 50, betaMax: 150, uBe: 0.6 },
          { E: 16, rK: 2, betaMin: 60, betaMax: 100, uBe: 0.6 },
          { E: 10, rK: 2, betaMin: 50, betaMax: 150, uBe: 0.6 }
        ];
        return Object.assign({}, pick(presets), { isLecture: false });
      },
      solve(v) {
        const uKe0 = v.E / 2;
        const iK0 = uKe0 / v.rK; // мА
        const betaAvg = (v.betaMin + v.betaMax) / 2;
        const iB0_mA = iK0 / betaAvg; // мА
        const iB0_uA = iB0_mA * 1000; // мкА
        const rB_exact = (v.E - v.uBe) / iB0_mA; // кОм
        const rB_approx = v.E / iB0_mA; // кОм
        return { uKe0, iK0, betaAvg, iB0_mA, iB0_uA, rB_exact, rB_approx };
      },
      getGiven(v) {
        return [
          `E = ${fmt(v.E, 1)} В`,
          `Rк = ${fmt(v.rK, 2)} кОм`,
          `β (h21э) = ${v.betaMin}–${v.betaMax}`,
          `Транзистор Si (Uбэ0 ≈ ${fmt(v.uBe, 1)} В)`,
          'Режим работы: класс А'
        ];
      },
      getTaskText() {
        return 'Определить ток коллектора покоя Iк0, ток базы покоя Iб0 и рассчитать сопротивление резистора Rб для обеспечения режима А.';
      },
      renderDiagram(v) {
        return svgFixedIb(v);
      },
      getInputs(v) {
        const s = this.solve(v);
        return [
          {
            id: 'ik0',
            label: 'Ток коллектора покоя Iк0',
            unit: 'мА',
            type: 'number',
            placeholder: 'например, 5',
            expected: [s.iK0],
            tolerancePct: 4,
            displayExpected: `${fmt(s.iK0, 2)} мА`
          },
          {
            id: 'ib0',
            label: 'Ток базы покоя Iб0',
            unit: 'мкА',
            type: 'number',
            placeholder: 'например, 50',
            expected: [s.iB0_uA],
            tolerancePct: 5,
            displayExpected: `${fmt(s.iB0_uA, 1)} мкА (${fmt(s.iB0_mA, 3)} мА)`
          },
          {
            id: 'rb',
            label: 'Сопротивление Rб (точно или приближённо)',
            unit: 'кОм',
            type: 'number',
            placeholder: 'например, 190',
            expected: [s.rB_exact, s.rB_approx, (v.E - 0.6) / s.iB0_mA],
            tolerancePct: 6,
            displayExpected: `${fmt(s.rB_exact, 1)} кОм (прибл. ${fmt(s.rB_approx, 1)} кОм)`
          }
        ];
      },
      getSteps(v) {
        const s = this.solve(v);
        return [
          {
            title: 'Выбор рабочей точки (режим А)',
            formula: `Uкэ0 = E / 2 = ${fmt(v.E, 1)} / 2 = ${fmt(s.uKe0, 2)} В`
          },
          {
            title: 'Ток коллектора покоя Iк0',
            formula: `Iк0 = (E − Uкэ0) / Rк = ${fmt(s.uKe0, 2)} В / ${fmt(v.rK, 2)} кОм = ${fmt(s.iK0, 2)} мА`
          },
          {
            title: 'Ток базы покоя Iб0 (по среднему β)',
            formula: `βср = (${v.betaMin} + ${v.betaMax}) / 2 = ${fmt(s.betaAvg, 0)};  Iб0 = Iк0 / βср = ${fmt(s.iK0, 2)} мА / ${fmt(s.betaAvg, 0)} = ${fmt(s.iB0_mA, 3)} мА = ${fmt(s.iB0_uA, 1)} мкА`
          },
          {
            title: 'Расчёт базового резистора Rб',
            formula: `Точно (с учётом Uбэ0 = ${fmt(v.uBe, 1)} В): Rб = (${fmt(v.E, 1)} − ${fmt(v.uBe, 1)}) / ${fmt(s.iB0_mA, 3)} мА = ${fmt(s.rB_exact, 1)} кОм\nПриближённо (Uбэ0 ≪ E): Rб ≈ E / Iб0 = ${fmt(v.E, 1)} / ${fmt(s.iB0_mA, 3)} мА = ${fmt(s.rB_approx, 1)} кОм`
          }
        ];
      }
    },

    {
      id: 'bjt_fixed_ib_vah',
      number: 3,
      category: 'Биполярные транзисторы (графоаналитика)',
      source: 'Конспект Стаса, stas_11',
      title: 'Схема с фиксированным Iб: «Нет β, но есть ВАХ»',
      shortDesc: 'Построение нагрузочной прямой по E и Rк, снятие Iб0 и Uбэ0 с графиков ВАХ и расчёт Rб.',
      noteSectionId: 'bjt_schemes',
      formulas: [
        'Нагрузочная прямая: E = Iк0 · Rк + Uкэ0',
        'Точка на оси Uкэ (при Iк = 0): Uкэ.макс = E',
        'Точка на оси Iк (при Uкэ = 0): Iк.макс = E / Rк',
        'По выходной ВАХ в середине прямой (точка A) → считываем Iб0',
        'По входной ВАХ для Iб0 → считываем Uбэ0',
        'Rб = (E − Uбэ0) / Iб0'
      ],
      defaultVariant() {
        return {
          E: 10,
          rK: 1,
          iB_uA: 50,
          uBe: 0.6,
          isLecture: true
        };
      },
      generateVariant() {
        const presets = [
          { E: 12, rK: 1.2, iB_uA: 40, uBe: 0.6 },
          { E: 15, rK: 1.5, iB_uA: 50, uBe: 0.7 },
          { E: 8, rK: 1, iB_uA: 40, uBe: 0.6 },
          { E: 12, rK: 2, iB_uA: 30, uBe: 0.6 },
          { E: 10, rK: 0.5, iB_uA: 80, uBe: 0.7 }
        ];
        return Object.assign({}, pick(presets), { isLecture: false });
      },
      solve(v) {
        const ikMax = v.E / v.rK; // мА
        const iB_mA = v.iB_uA / 1000;
        const rB = (v.E - v.uBe) / iB_mA; // кОм
        return { ikMax, iB_mA, rB };
      },
      getGiven(v) {
        return [
          `E = ${fmt(v.E, 1)} В`,
          `Rк = ${fmt(v.rK, 2)} кОм`,
          'β не задан, даны входная и выходная ВАХ',
          `По ВАХ в рабочей точке A: Iб0 = ${fmt(v.iB_uA, 0)} мкА, Uбэ0 = ${fmt(v.uBe, 1)} В`
        ];
      },
      getTaskText() {
        return 'Найти опорные точки нагрузочной прямой (Iк.макс при Uкэ = 0) и рассчитать сопротивление Rб по снятым с ВАХ значениям Iб0 и Uбэ0.';
      },
      renderDiagram(v) {
        return svgVahLoadLine(v, 'фиксированный ток базы');
      },
      getInputs(v) {
        const s = this.solve(v);
        return [
          {
            id: 'ikmax',
            label: 'Точка нагрузочной прямой на оси токов Iк.макс (при Uкэ = 0)',
            unit: 'мА',
            type: 'number',
            placeholder: 'например, 10',
            expected: [s.ikMax],
            tolerancePct: 4,
            displayExpected: `${fmt(s.ikMax, 2)} мА`
          },
          {
            id: 'rb',
            label: 'Сопротивление базового резистора Rб',
            unit: 'кОм',
            type: 'number',
            placeholder: 'например, 188',
            expected: [s.rB, v.E / s.iB_mA],
            tolerancePct: 6,
            displayExpected: `${fmt(s.rB, 1)} кОм`
          }
        ];
      },
      getSteps(v) {
        const s = this.solve(v);
        return [
          {
            title: 'Построение нагрузочной прямой E = Iк · Rк + Uкэ',
            formula: `1) Iк = 0 ⇒ Uкэ.макс = E = ${fmt(v.E, 1)} В\n2) Uкэ = 0 ⇒ Iк.макс = E / Rк = ${fmt(v.E, 1)} / ${fmt(v.rK, 2)} кОм = ${fmt(s.ikMax, 2)} мА`
          },
          {
            title: 'Выбор рабочей точки A на выходной ВАХ',
            formula: `В середине нагрузочной прямой (Uкэ0 = ${fmt(v.E / 2, 1)} В, Iк0 = ${fmt(s.ikMax / 2, 1)} мА) определяем ближайшую кривую тока базы: Iб0 = ${fmt(v.iB_uA, 0)} мкА = ${fmt(s.iB_mA, 3)} мА`
          },
          {
            title: 'Определение Uбэ0 по входной ВАХ',
            formula: `Переносим Iб0 = ${fmt(v.iB_uA, 0)} мкА на входную ВАХ Iб(Uбэ) и опускаем перпендикуляр на ось напряжений → Uбэ0 = ${fmt(v.uBe, 1)} В`
          },
          {
            title: 'Расчёт базового резистора Rб',
            formula: `Rб = (E − Uбэ0) / Iб0 = (${fmt(v.E, 1)} − ${fmt(v.uBe, 1)}) / ${fmt(s.iB_mA, 3)} мА = ${fmt(s.rB, 1)} кОм`
          }
        ];
      }
    },

    {
      id: 'bjt_divider_beta',
      number: 4,
      category: 'Биполярные транзисторы (каскад ОЭ)',
      source: 'Конспект Стаса, stas_11–12',
      title: 'Схема с делителем напряжения (фиксированное Uбэ, по β)',
      shortDesc: 'Расчёт тока делителя Iд = (5–10)·Iб0 и резисторов базового делителя R1, R2.',
      noteSectionId: 'bjt_schemes',
      formulas: [
        'Uкэ0 = E / 2,  Iк0 = (E / 2) / Rк,  Iб0 = Iк0 / βср',
        'Ток делителя выбирают: Iд = (5…10) · Iб0',
        'R1 = (E − Uбэ0) / (Iд + Iб0)   (приближённо R1 ≈ E / Iд)',
        'R2 = Uбэ0 / Iд'
      ],
      defaultVariant() {
        return {
          E: 10,
          rK: 1,
          betaMin: 50,
          betaMax: 150,
          uBe: 0.6,
          kDiv: 10,
          isLecture: true
        };
      },
      generateVariant() {
        const presets = [
          { E: 12, rK: 1.5, betaMin: 60, betaMax: 140, uBe: 0.6, kDiv: 10 },
          { E: 12, rK: 1, betaMin: 80, betaMax: 120, uBe: 0.6, kDiv: 10 },
          { E: 15, rK: 1.5, betaMin: 50, betaMax: 150, uBe: 0.6, kDiv: 10 },
          { E: 9, rK: 1.5, betaMin: 40, betaMax: 80, uBe: 0.6, kDiv: 8 },
          { E: 16, rK: 2, betaMin: 60, betaMax: 100, uBe: 0.6, kDiv: 10 }
        ];
        return Object.assign({}, pick(presets), { isLecture: false });
      },
      solve(v) {
        const uKe0 = v.E / 2;
        const iK0 = uKe0 / v.rK; // мА
        const betaAvg = (v.betaMin + v.betaMax) / 2;
        const iB0 = iK0 / betaAvg; // мА
        const iDiv = v.kDiv * iB0; // мА
        const r1Exact = (v.E - v.uBe) / (iDiv + iB0); // кОм
        const r1Approx = v.E / iDiv; // кОм
        const r2 = v.uBe / iDiv; // кОм
        return { uKe0, iK0, betaAvg, iB0, iDiv, r1Exact, r1Approx, r2 };
      },
      getGiven(v) {
        return [
          `E = ${fmt(v.E, 1)} В`,
          `Rк = ${fmt(v.rK, 2)} кОм`,
          `β (h21э) = ${v.betaMin}–${v.betaMax}`,
          `Транзистор Si (Uбэ0 = ${fmt(v.uBe, 1)} В)`,
          `Принять Iд = ${v.kDiv} · Iб0, режим А`
        ];
      },
      getTaskText() {
        return 'Рассчитать ток делителя Iд и сопротивления резисторов R1 и R2 делителя напряжения в цепи базы.';
      },
      renderDiagram(v) {
        return svgDivider(v);
      },
      getInputs(v) {
        const s = this.solve(v);
        return [
          {
            id: 'idiv',
            label: 'Ток делителя Iд',
            unit: 'мА',
            type: 'number',
            placeholder: 'например, 0.5',
            expected: [s.iDiv],
            tolerancePct: 5,
            displayExpected: `${fmt(s.iDiv, 3)} мА`
          },
          {
            id: 'r1',
            label: 'Верхний резистор R1 (точно или приближённо)',
            unit: 'кОм',
            type: 'number',
            placeholder: 'например, 17.1 или 20',
            expected: [s.r1Exact, s.r1Approx],
            tolerancePct: 7,
            displayExpected: `${fmt(s.r1Exact, 2)} кОм (прибл. ${fmt(s.r1Approx, 1)} кОм)`
          },
          {
            id: 'r2',
            label: 'Нижний резистор R2',
            unit: 'кОм',
            type: 'number',
            placeholder: 'например, 1.2',
            expected: [s.r2],
            tolerancePct: 6,
            displayExpected: `${fmt(s.r2, 2)} кОм`
          }
        ];
      },
      getSteps(v) {
        const s = this.solve(v);
        return [
          {
            title: 'Рабочая точка покоя (режим А)',
            formula: `Uкэ0 = E / 2 = ${fmt(s.uKe0, 2)} В;  Iк0 = ${fmt(s.uKe0, 2)} / ${fmt(v.rK, 2)} кОм = ${fmt(s.iK0, 2)} мА`
          },
          {
            title: 'Ток базы покоя Iб0',
            formula: `βср = ${fmt(s.betaAvg, 0)};  Iб0 = Iк0 / βср = ${fmt(s.iK0, 2)} / ${fmt(s.betaAvg, 0)} = ${fmt(s.iB0, 3)} мА`
          },
          {
            title: 'Выбор тока делителя Iд',
            formula: `Iд = ${v.kDiv} · Iб0 = ${v.kDiv} · ${fmt(s.iB0, 3)} = ${fmt(s.iDiv, 3)} мА`
          },
          {
            title: 'Расчёт верхнего резистора R1',
            formula: `Точно: R1 = (E − Uбэ0) / (Iд + Iб0) = (${fmt(v.E, 1)} − ${fmt(v.uBe, 1)}) / (${fmt(s.iDiv, 3)} + ${fmt(s.iB0, 3)}) = ${fmt(s.r1Exact, 2)} кОм\nПриближённо (в конспекте): R1 ≈ E / Iд = ${fmt(v.E, 1)} / ${fmt(s.iDiv, 3)} = ${fmt(s.r1Approx, 1)} кОм`
          },
          {
            title: 'Расчёт нижнего резистора R2',
            formula: `R2 = Uбэ0 / Iд = ${fmt(v.uBe, 1)} В / ${fmt(s.iDiv, 3)} мА = ${fmt(s.r2, 2)} кОм`
          }
        ];
      }
    },

    {
      id: 'bjt_divider_vah',
      number: 5,
      category: 'Биполярные транзисторы (графоаналитика)',
      source: 'Конспект Стаса, stas_12',
      title: 'Схема с делителем: «Нет β, но есть ВАХ»',
      shortDesc: 'Графоаналитический расчёт делителя R1, R2 по нагрузочной прямой и графикам ВАХ без знания β.',
      noteSectionId: 'bjt_schemes',
      formulas: [
        'Нагрузочная прямая: Uкэ.макс = E,  Iк.макс = E / Rк',
        'По выходной ВАХ → Iб0,  по входной ВАХ → Uбэ0',
        'Iд = (5…10) · Iб0',
        'R1 = (E − Uбэ0) / (Iд + Iб0),   R2 = Uбэ0 / Iд'
      ],
      defaultVariant() {
        return {
          E: 10,
          rK: 1,
          iB_uA: 50,
          uBe: 0.6,
          kDiv: 10,
          isLecture: true
        };
      },
      generateVariant() {
        const presets = [
          { E: 12, rK: 1.2, iB_uA: 40, uBe: 0.6, kDiv: 10 },
          { E: 15, rK: 1.5, iB_uA: 50, uBe: 0.6, kDiv: 10 },
          { E: 10, rK: 2, iB_uA: 25, uBe: 0.6, kDiv: 10 },
          { E: 12, rK: 1, iB_uA: 60, uBe: 0.7, kDiv: 10 }
        ];
        return Object.assign({}, pick(presets), { isLecture: false });
      },
      solve(v) {
        const ikMax = v.E / v.rK; // мА
        const iB = v.iB_uA / 1000; // мА
        const iDiv = v.kDiv * iB; // мА
        const r1 = (v.E - v.uBe) / (iDiv + iB); // кОм
        const r2 = v.uBe / iDiv; // кОм
        return { ikMax, iB, iDiv, r1, r2 };
      },
      getGiven(v) {
        return [
          `E = ${fmt(v.E, 1)} В`,
          `Rк = ${fmt(v.rK, 2)} кОм`,
          `По ВАХ в рабочей точке A: Iб0 = ${fmt(v.iB_uA, 0)} мкА, Uбэ0 = ${fmt(v.uBe, 1)} В`,
          `Принять Iд = ${v.kDiv} · Iб0`
        ];
      },
      getTaskText() {
        return 'Построить нагрузочную прямую (найти Iк.макс), определить Iд и рассчитать резисторы делителя R1 и R2.';
      },
      renderDiagram(v) {
        return svgVahLoadLine(v, 'схема с делителем');
      },
      getInputs(v) {
        const s = this.solve(v);
        return [
          {
            id: 'ikmax',
            label: 'Ток короткого замыкания нагрузочной прямой Iк.макс',
            unit: 'мА',
            type: 'number',
            placeholder: 'например, 10',
            expected: [s.ikMax],
            tolerancePct: 4,
            displayExpected: `${fmt(s.ikMax, 2)} мА`
          },
          {
            id: 'r1',
            label: 'Верхний резистор R1',
            unit: 'кОм',
            type: 'number',
            placeholder: 'например, 17.1',
            expected: [s.r1, v.E / s.iDiv],
            tolerancePct: 7,
            displayExpected: `${fmt(s.r1, 2)} кОм`
          },
          {
            id: 'r2',
            label: 'Нижний резистор R2',
            unit: 'кОм',
            type: 'number',
            placeholder: 'например, 1.2',
            expected: [s.r2],
            tolerancePct: 6,
            displayExpected: `${fmt(s.r2, 2)} кОм`
          }
        ];
      },
      getSteps(v) {
        const s = this.solve(v);
        return [
          {
            title: 'Построение нагрузочной прямой',
            formula: `Uкэ.макс = E = ${fmt(v.E, 1)} В;  Iк.макс = E / Rк = ${fmt(v.E, 1)} / ${fmt(v.rK, 2)} кОм = ${fmt(s.ikMax, 2)} мА`
          },
          {
            title: 'Снятие Iб0 и Uбэ0 с графиков ВАХ',
            formula: `На выходной ВАХ в середине прямой (точка A) → Iб0 = ${fmt(v.iB_uA, 0)} мкА (${fmt(s.iB, 3)} мА); по входной ВАХ → Uбэ0 = ${fmt(v.uBe, 1)} В`
          },
          {
            title: 'Выбор тока делителя Iд',
            formula: `Iд = ${v.kDiv} · Iб0 = ${fmt(s.iDiv, 3)} мА`
          },
          {
            title: 'Расчёт резисторов R1 и R2',
            formula: `R1 = (E − Uбэ0) / (Iд + Iб0) = (${fmt(v.E, 1)} − ${fmt(v.uBe, 1)}) / (${fmt(s.iDiv, 3)} + ${fmt(s.iB, 3)}) = ${fmt(s.r1, 2)} кОм\nR2 = Uбэ0 / Iд = ${fmt(v.uBe, 1)} / ${fmt(s.iDiv, 3)} = ${fmt(s.r2, 2)} кОм`
          }
        ];
      }
    }
  ];
})();

// Extended vector SVG graphs (VAX, input/output, transfer, Bode, capacitance, thyristor)
// + structured critical-points legends rendered under each graph in theory.html
(() => {
  'use strict';

  window.EP_THEORY_DIAGRAMS = window.EP_THEORY_DIAGRAMS || {};

  // Fix label spacing in existing diode_vax_full so nothing clips or overlaps
  window.EP_THEORY_DIAGRAMS.diode_vax_full = `
    <svg viewBox="0 0 600 325" class="ep-svg" role="img" aria-label="Полная вольт-амперная характеристика полупроводникового диода">
      <defs>
        <marker id="tg-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="26" y1="192" x2="574" y2="192" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-d)"/>
      <line x1="310" y1="308" x2="310" y2="18" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-d)"/>
      <text x="568" y="182" text-anchor="end" font-size="12.5" font-weight="700" fill="currentColor">+U_пр (В)</text>
      <text x="26" y="210" font-size="12.5" font-weight="700" fill="currentColor">−U_обр (В)</text>
      <text x="320" y="28" font-size="12.5" font-weight="700" fill="currentColor">+I_пр (мА)</text>
      <text x="320" y="305" font-size="12.5" font-weight="700" fill="currentColor">−I_обр (мкА)</text>
      <text x="298" y="207" font-size="12" fill="currentColor">0</text>

      <!-- Ideal curve (dashed) -->
      <path d="M 310 192 C 345 191, 362 184, 375 135 C 382 98, 388 58, 392 34" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="392" y="26" text-anchor="middle" font-size="10.5" fill="var(--text-soft, #64748b)">Теор. (Шокли)</text>

      <!-- Real forward curve (Si) -->
      <path d="M 310 192 C 360 191, 390 186, 416 154 C 436 128, 452 80, 466 34" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>
      <text x="474" y="54" font-size="12" font-weight="700" fill="var(--primary, #2563eb)">Реальная (Si)</text>
      <text x="474" y="69" font-size="10.5" fill="var(--text-muted, #475569)">сдвиг из-за R_базы</text>

      <!-- Critical point: U_por -->
      <line x1="402" y1="192" x2="402" y2="168" stroke="var(--success, #059669)" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle cx="402" cy="170" r="4.5" fill="var(--success, #059669)"/>
      <text x="402" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--success, #059669)">U_пор</text>
      <text x="402" y="224" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">Ge ~0,3В • Si ~0,7В</text>

      <!-- Critical point: U_nom / I_nom -->
      <circle cx="445" cy="96" r="4.5" fill="var(--primary, #2563eb)"/>
      <line x1="310" y1="96" x2="445" y2="96" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="445" y1="96" x2="445" y2="192" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-dasharray="3 3"/>
      <text x="304" y="100" text-anchor="end" font-size="11" font-weight="700" fill="var(--primary, #2563eb)">I_ном</text>
      <text x="454" y="208" font-size="11" font-weight="700" fill="var(--primary, #2563eb)">U_ном</text>

      <!-- Reverse branch -->
      <path d="M 310 192 C 260 200, 190 205, 134 211 C 118 213, 110 221, 104 248 L 96 302" fill="none" stroke="var(--danger, #dc2626)" stroke-width="2.8"/>
      <!-- Ideal reverse I0 -->
      <line x1="310" y1="200" x2="128" y2="200" stroke="var(--text-soft, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <text x="224" y="182" text-anchor="middle" font-size="11" fill="var(--text-soft, #64748b)">I₀ (ток насыщения)</text>
      <text x="215" y="226" text-anchor="middle" font-size="10.5" fill="var(--danger, #dc2626)">Реальный I_обр &gt; I₀ (утечка)</text>

      <!-- Critical point: U_prob -->
      <line x1="115" y1="192" x2="115" y2="217" stroke="var(--danger, #dc2626)" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle cx="115" cy="217" r="4.5" fill="var(--danger, #dc2626)"/>
      <text x="115" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">U_проб</text>
      <text x="152" y="268" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">Область пробоя</text>
      <text x="152" y="283" font-size="10.5" fill="var(--text-muted, #475569)">(рабочая зона стабилитрона)</text>
    </svg>
  `;

  Object.assign(window.EP_THEORY_DIAGRAMS, {
    // 1. Температурная зависимость ВАХ p-n-перехода
    pn_temp_vax: `
      <svg viewBox="0 0 600 310" class="ep-svg" role="img" aria-label="Влияние температуры на ВАХ p-n перехода">
        <defs>
          <marker id="tg-arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>
        <line x1="28" y1="185" x2="572" y2="185" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-t)"/>
        <line x1="315" y1="296" x2="315" y2="18" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-t)"/>
        <text x="566" y="176" text-anchor="end" font-size="12" font-weight="700" fill="currentColor">+U_пр</text>
        <text x="28" y="176" font-size="12" font-weight="700" fill="currentColor">−U_обр</text>
        <text x="324" y="28" font-size="12" font-weight="700" fill="currentColor">+I_пр</text>
        <text x="324" y="293" font-size="12" font-weight="700" fill="currentColor">−I_обр</text>

        <!-- Cold T1 (blue) -->
        <path d="M 315 185 C 375 184, 412 178, 438 145 C 455 120, 470 72, 482 32" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
        <path d="M 315 185 C 260 191, 180 194, 130 197 C 115 198, 106 206, 100 236 L 94 288" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
        <text x="488" y="44" font-size="12" font-weight="700" fill="var(--primary, #2563eb)">T₁ (25 °C)</text>

        <!-- Hot T2 > T1 (red) -->
        <path d="M 315 185 C 350 184, 378 176, 400 142 C 416 116, 430 70, 442 32" fill="none" stroke="var(--danger, #dc2626)" stroke-width="2.6"/>
        <path d="M 315 185 C 255 206, 175 215, 118 220 C 98 222, 88 232, 82 256 L 76 288" fill="none" stroke="var(--danger, #dc2626)" stroke-width="2.4" stroke-dasharray="6 3"/>
        <text x="386" y="44" font-size="12" font-weight="700" fill="var(--danger, #dc2626)">T₂ &gt; T₁</text>

        <!-- Shift arrow forward -->
        <line x1="454" y1="108" x2="418" y2="108" stroke="var(--danger, #dc2626)" stroke-width="1.8" marker-end="url(#tg-arr-t)"/>
        <text x="498" y="104" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">≈ −2 мВ/К</text>
        <text x="498" y="119" font-size="10" fill="var(--text-soft, #64748b)">сдвиг влево</text>

        <!-- Reverse leakage jump arrow -->
        <line x1="220" y1="196" x2="220" y2="213" stroke="var(--danger, #dc2626)" stroke-width="1.8" marker-end="url(#tg-arr-t)"/>
        <text x="220" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">I_обр растёт ×2 каждые ~10 °C</text>

        <!-- Breakdown shift -->
        <circle cx="110" cy="202" r="4" fill="var(--primary, #2563eb)"/>
        <circle cx="88" cy="230" r="4" fill="var(--danger, #dc2626)"/>
        <text x="132" y="266" font-size="10.5" font-weight="700" fill="var(--warning, #d97706)">Лавинный U_проб ↑ при T ↑</text>
        <text x="132" y="281" font-size="10.5" font-weight="700" fill="var(--success, #059669)">Туннельный U_проб ↓ при T ↑</text>
      </svg>
    `,

    // 2. Барьерная и диффузионная ёмкости p-n-перехода (ВФХ варикапа)
    pn_capacitance: `
      <svg viewBox="0 0 620 270" class="ep-svg" role="img" aria-label="Вольт-фарадная характеристика барьерной и диффузионной ёмкостей p-n перехода">
        <defs>
          <marker id="tg-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>
        <!-- Left: C_bar(U_obr) -->
        <g transform="translate(10,8)">
          <text x="150" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary, #2563eb)">Барьерная ёмкость C_бар (варикап)</text>
          <line x1="42" y1="224" x2="288" y2="224" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-c)"/>
          <line x1="42" y1="224" x2="42" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-c)"/>
          <text x="284" y="242" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">|U_обр| (В)</text>
          <text x="50" y="42" font-size="11.5" font-weight="700" fill="currentColor">C_бар (пФ)</text>
          <text x="32" y="238" font-size="11" fill="currentColor">0</text>

          <!-- Working band highlight -->
          <rect x="92" y="46" width="130" height="178" fill="var(--primary-soft, #eff6ff)" fill-opacity="0.7"/>
          <text x="157" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">Рабочая зона варикапа</text>

          <!-- Curve C ~ 1/sqrt(Uk + U) -->
          <path d="M 42 74 C 66 122, 108 164, 175 186 C 216 198, 250 204, 278 207" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>

          <!-- C0 point -->
          <circle cx="42" cy="74" r="4.5" fill="var(--danger, #dc2626)"/>
          <text x="52" y="78" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">C₀ (макс. при U=0)</text>

          <!-- Cmax / Cmin markers -->
          <circle cx="92" cy="140" r="4" fill="var(--success, #059669)"/>
          <circle cx="222" cy="197" r="4" fill="var(--success, #059669)"/>
          <text x="92" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success, #059669)">U_min</text>
          <text x="222" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success, #059669)">U_max</text>
          <text x="157" y="130" text-anchor="middle" font-size="10.5" fill="var(--text-muted, #475569)">δ ↑ ⇒ C_бар ↓</text>
        </g>

        <!-- Right: C_dif(I_pr) -->
        <g transform="translate(322,8)">
          <text x="145" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warning, #d97706)">Диффузионная ёмкость C_диф</text>
          <line x1="42" y1="224" x2="278" y2="224" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-c)"/>
          <line x1="42" y1="224" x2="42" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-c)"/>
          <text x="274" y="242" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">+I_пр (мА)</text>
          <text x="50" y="42" font-size="11.5" font-weight="700" fill="currentColor">C_диф (пФ…нФ)</text>
          <text x="32" y="238" font-size="11" fill="currentColor">0</text>

          <!-- Linear growth -->
          <line x1="42" y1="224" x2="255" y2="60" stroke="var(--warning, #d97706)" stroke-width="2.8"/>
          <circle cx="170" cy="125" r="4.5" fill="var(--warning, #d97706)"/>
          <text x="178" y="138" font-size="11" font-weight="700" fill="var(--warning, #d97706)">C_диф = (τ / φ_T) · I_пр</text>
          <text x="158" y="166" text-anchor="middle" font-size="10.5" fill="var(--text-muted, #475569)">Прямое смещение:</text>
          <text x="158" y="182" text-anchor="middle" font-size="10.5" fill="var(--text-muted, #475569)">C_диф ≫ C_бар (тормозит ВЧ)</text>
        </g>
      </svg>
    `,

    // 3. Полная ВАХ стабилитрона (III квадрант)
    zener_vax_full: `
      <svg viewBox="0 0 600 320" class="ep-svg" role="img" aria-label="Вольт-амперная характеристика стабилитрона с критическими точками">
        <defs>
          <marker id="tg-arr-z" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>
        <!-- Axes -->
        <line x1="30" y1="115" x2="572" y2="115" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-z)"/>
        <line x1="370" y1="306" x2="370" y2="18" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-z)"/>
        <text x="566" y="106" text-anchor="end" font-size="12" font-weight="700" fill="currentColor">+U_пр (В)</text>
        <text x="30" y="106" font-size="12" font-weight="700" fill="currentColor">−U_обр (В)</text>
        <text x="380" y="28" font-size="12" font-weight="700" fill="currentColor">+I_пр</text>
        <text x="380" y="302" font-size="12" font-weight="700" fill="currentColor">−I_ст (мА)</text>
        <text x="358" y="130" font-size="11.5" fill="currentColor">0</text>

        <!-- Working stabilization zone highlight -->
        <rect x="130" y="158" width="240" height="106" fill="var(--success-soft, #ecfdf5)" fill-opacity="0.75"/>
        <text x="275" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--success, #059669)">Рабочий участок</text>
        <text x="275" y="229" text-anchor="middle" font-size="10.5" fill="var(--text-muted, #475569)">U ≈ U_ст = const</text>

        <!-- Curve: forward + reverse + sharp breakdown -->
        <path d="M 370 115 C 425 114, 455 104, 480 28" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="2.4"/>
        <text x="488" y="48" font-size="11" font-weight="600" fill="var(--text-soft, #64748b)">Прямая ветвь</text>
        <text x="488" y="63" font-size="10.5" fill="var(--text-soft, #64748b)">(U_пр ≈ 0,7 В)</text>

        <path d="M 370 115 C 295 117, 215 120, 185 130 C 170 136, 165 148, 162 162 L 154 294" fill="none" stroke="var(--primary, #2563eb)" stroke-width="3"/>

        <!-- Critical point: U_st -->
        <line x1="160" y1="115" x2="160" y2="162" stroke="var(--primary, #2563eb)" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="160" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--primary, #2563eb)">−U_ст</text>

        <!-- I_st.min -->
        <line x1="162" y1="162" x2="370" y2="162" stroke="var(--success, #059669)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <circle cx="162" cy="162" r="4.5" fill="var(--success, #059669)"/>
        <text x="378" y="166" font-size="11.5" font-weight="700" fill="var(--success, #059669)">I_ст.min</text>

        <!-- Working point A -->
        <circle cx="158" cy="212" r="5" fill="var(--primary, #2563eb)"/>
        <text x="142" y="216" text-anchor="end" font-size="12" font-weight="800" fill="var(--primary, #2563eb)">A</text>

        <!-- I_st.max -->
        <line x1="156" y1="264" x2="370" y2="264" stroke="var(--danger, #dc2626)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <circle cx="156" cy="264" r="4.5" fill="var(--danger, #dc2626)"/>
        <text x="378" y="268" font-size="11.5" font-weight="700" fill="var(--danger, #dc2626)">I_ст.max (предел P_max)</text>

        <!-- r_st annotation -->
        <text x="140" y="252" text-anchor="end" font-size="10.5" fill="var(--text-muted, #475569)">наклон = 1 / r_ст</text>
        <text x="140" y="267" text-anchor="end" font-size="10" fill="var(--text-soft, #64748b)">(r_ст = ΔU / ΔI → min)</text>
      </svg>
    `,

    // 4. N-образная ВАХ туннельного диода
    tunnel_diode_vax: `
      <svg viewBox="0 0 580 300" class="ep-svg" role="img" aria-label="N-образная вольт-амперная характеристика туннельного диода">
        <defs>
          <marker id="tg-arr-td" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>
        <!-- Axes -->
        <line x1="30" y1="230" x2="554" y2="230" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-td)"/>
        <line x1="120" y1="286" x2="120" y2="20" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-td)"/>
        <text x="548" y="220" text-anchor="end" font-size="12" font-weight="700" fill="currentColor">+U_пр (В)</text>
        <text x="30" y="220" font-size="12" font-weight="700" fill="currentColor">−U</text>
        <text x="130" y="30" font-size="12" font-weight="700" fill="currentColor">+I (мА)</text>
        <text x="108" y="246" font-size="11.5" fill="currentColor">0</text>

        <!-- NDR zone highlight -->
        <rect x="210" y="42" width="160" height="188" fill="var(--danger-soft, #fef2f2)" fill-opacity="0.75"/>
        <text x="290" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--danger, #dc2626)">Участок ОДС</text>
        <text x="290" y="75" text-anchor="middle" font-size="10.5" fill="var(--danger, #dc2626)">R_диф = dU / dI &lt; 0</text>

        <!-- Reverse branch (conducts immediately!) -->
        <path d="M 120 230 L 94 282" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="2.4"/>
        <text x="72" y="270" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">Проводит</text>
        <text x="72" y="283" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">сразу (U &lt; 0)</text>

        <!-- N-shaped forward curve -->
        <path d="M 120 230 C 155 150, 185 88, 210 88 C 245 88, 325 196, 370 196 C 415 196, 460 120, 495 36" fill="none" stroke="var(--primary, #2563eb)" stroke-width="3"/>

        <!-- Peak point (Up, Ip) -->
        <line x1="120" y1="88" x2="210" y2="88" stroke="var(--success, #059669)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <line x1="210" y1="88" x2="210" y2="230" stroke="var(--success, #059669)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <circle cx="210" cy="88" r="5" fill="var(--success, #059669)"/>
        <text x="112" y="92" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--success, #059669)">I_п (пик)</text>
        <text x="210" y="248" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--success, #059669)">U_п</text>

        <!-- Valley point (Uv, Iv) -->
        <line x1="120" y1="196" x2="370" y2="196" stroke="var(--warning, #d97706)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <line x1="370" y1="196" x2="370" y2="230" stroke="var(--warning, #d97706)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <circle cx="370" cy="196" r="5" fill="var(--warning, #d97706)"/>
        <text x="112" y="200" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--warning, #d97706)">I_в</text>
        <text x="370" y="248" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--warning, #d97706)">U_в (впадина)</text>

        <!-- Diffusion branch label -->
        <text x="498" y="64" font-size="11" font-weight="700" fill="var(--primary, #2563eb)">Диффузионная</text>
        <text x="498" y="79" font-size="11" fill="var(--text-muted, #475569)">ветвь (как обычный)</text>
      </svg>
    `,

    // 5. Входные и выходные характеристики БТ в схеме с ОЭ
    bjt_ce_input_output: `
      <svg viewBox="0 0 660 305" class="ep-svg" role="img" aria-label="Входные и выходные характеристики биполярного транзистора в схеме с общим эмиттером">
        <defs>
          <marker id="tg-arr-ce" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Input I_b(U_be) -->
        <g transform="translate(8,8)">
          <text x="135" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Входные ОЭ: I_б = f(U_бэ)</text>
          <line x1="40" y1="252" x2="255" y2="252" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-ce)"/>
          <line x1="40" y1="252" x2="40" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-ce)"/>
          <text x="252" y="270" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_бэ (В)</text>
          <text x="48" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_б (мкА)</text>
          <text x="30" y="266" font-size="11" fill="currentColor">0</text>

          <!-- U_ke = 0 curve -->
          <path d="M 40 252 C 95 251, 120 242, 138 190 C 150 152, 160 105, 168 58" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="132" y="64" font-size="10" font-weight="600" fill="var(--text-soft, #64748b)">U_кэ = 0</text>

          <!-- U_ke > 1V curve (shifted right) -->
          <path d="M 40 252 C 115 251, 148 242, 168 190 C 182 152, 194 105, 206 58" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>
          <text x="212" y="72" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">U_кэ &gt; 1 В</text>

          <!-- Shift arrow -->
          <line x1="158" y1="126" x2="184" y2="126" stroke="var(--warning, #d97706)" stroke-width="1.6" marker-end="url(#tg-arr-ce)"/>
          <text x="206" y="138" font-size="9.5" fill="var(--warning, #d97706)">эффект Эрли</text>

          <!-- Threshold U_be.por -->
          <circle cx="145" cy="238" r="4" fill="var(--success, #059669)"/>
          <line x1="145" y1="238" x2="145" y2="252" stroke="var(--success, #059669)" stroke-dasharray="3 2"/>
          <text x="145" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="var(--success, #059669)">U_бэ.пор ≈ 0,6 В</text>

          <!-- Q point -->
          <circle cx="176" cy="166" r="4.5" fill="var(--danger, #dc2626)"/>
          <text x="186" y="170" font-size="11" font-weight="800" fill="var(--danger, #dc2626)">Q (I_б0)</text>
        </g>

        <!-- RIGHT: Output I_k(U_ke) -->
        <g transform="translate(285,8)">
          <text x="185" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Выходные ОЭ: I_к = f(U_кэ) при I_б = const</text>
          <line x1="40" y1="252" x2="358" y2="252" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-ce)"/>
          <line x1="40" y1="252" x2="40" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-ce)"/>
          <text x="354" y="270" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_кэ (В)</text>
          <text x="48" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_к (мА)</text>

          <!-- Saturation zone -->
          <rect x="40" y="46" width="38" height="206" fill="var(--warning-soft, #fffbeb)" fill-opacity="0.85"/>
          <text x="59" y="286" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--warning, #d97706)">Насыщение</text>

          <!-- Cutoff zone -->
          <rect x="40" y="238" width="265" height="14" fill="var(--danger-soft, #fef2f2)" fill-opacity="0.85"/>
          <text x="172" y="249" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--danger, #dc2626)">Отсечка (I_б = 0, I_кэ0)</text>

          <!-- Breakdown zone -->
          <rect x="305" y="46" width="44" height="206" fill="var(--danger-soft, #fef2f2)" fill-opacity="0.7"/>
          <text x="327" y="286" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--danger, #dc2626)">Пробой</text>

          <!-- P_k.max hyperbola -->
          <path d="M 105 46 Q 175 118, 305 152" fill="none" stroke="var(--danger, #dc2626)" stroke-width="1.7" stroke-dasharray="6 4"/>
          <text x="195" y="78" font-size="10.5" font-weight="700" fill="var(--danger, #dc2626)">P_к.max = I_к·U_кэ</text>

          <!-- Family of curves -->
          <path d="M 40 252 Q 56 205, 76 202 L 298 194 Q 312 192, 318 160" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>
          <path d="M 40 252 Q 58 162, 78 158 L 298 148 Q 312 146, 318 110" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>
          <path d="M 40 252 Q 60 118, 80 112 L 298 100 Q 312 98, 318 60" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>
          <path d="M 40 252 Q 62 76, 82 70 L 295 56" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>

          <text x="266" y="191" font-size="9.5" fill="var(--primary, #2563eb)">I_б1</text>
          <text x="266" y="145" font-size="9.5" fill="var(--primary, #2563eb)">I_б2</text>
          <text x="266" y="97" font-size="9.5" fill="var(--primary, #2563eb)">I_б3</text>

          <!-- Load line + Q -->
          <line x1="40" y1="78" x2="290" y2="252" stroke="var(--success, #059669)" stroke-width="2"/>
          <circle cx="152" cy="155" r="5" fill="var(--danger, #dc2626)"/>
          <text x="160" y="146" font-size="11.5" font-weight="800" fill="var(--danger, #dc2626)">Q</text>
          <text x="36" y="82" text-anchor="end" font-size="10" font-weight="700" fill="var(--success, #059669)">E/R_к</text>
          <text x="290" y="268" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success, #059669)">E_к</text>
          <text x="175" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted, #475569)">Активная область</text>
        </g>
      </svg>
    `,

    // 6. Входные и выходные характеристики БТ в схеме с ОБ
    bjt_cb_input_output: `
      <svg viewBox="0 0 650 285" class="ep-svg" role="img" aria-label="Входные и выходные характеристики биполярного транзистора в схеме с общей базой">
        <defs>
          <marker id="tg-arr-cb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Input I_e(U_be) -->
        <g transform="translate(8,8)">
          <text x="135" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Входные ОБ: I_э = f(U_бэ)</text>
          <line x1="42" y1="236" x2="252" y2="236" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cb)"/>
          <line x1="42" y1="236" x2="42" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cb)"/>
          <text x="248" y="254" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_бэ (В)</text>
          <text x="50" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_э (мА)</text>

          <!-- U_kb = 10V (shifted LEFT in CB!) -->
          <path d="M 42 236 C 95 235, 122 224, 140 165 C 150 128, 158 84, 165 48" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
          <text x="115" y="60" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">U_кб &gt; 0</text>
          <!-- U_kb = 0 -->
          <path d="M 42 236 C 115 235, 144 224, 164 165 C 176 128, 185 84, 194 48" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="200" y="64" font-size="10" fill="var(--text-soft, #64748b)">U_кб = 0</text>

          <circle cx="132" cy="222" r="4" fill="var(--success, #059669)"/>
          <text x="148" y="254" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success, #059669)">U_бэ.пор ≈ 0,6 В</text>
          <text x="148" y="270" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">R_вх очень малое (десятки Ом)</text>
        </g>

        <!-- RIGHT: Output I_k(U_kb) -->
        <g transform="translate(285,8)">
          <text x="180" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Выходные ОБ: I_к = f(U_кб) при I_э = const</text>
          <!-- Note: Saturation is in LEFT half (U_kb < 0)! -->
          <line x1="20" y1="236" x2="352" y2="236" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cb)"/>
          <line x1="95" y1="252" x2="95" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cb)"/>
          <text x="348" y="254" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">+U_кб (В)</text>
          <text x="22" y="254" font-size="11" font-weight="700" fill="var(--warning, #d97706)">−U_кб</text>
          <text x="103" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_к (мА)</text>

          <!-- Saturation left of axis -->
          <rect x="35" y="48" width="60" height="188" fill="var(--warning-soft, #fffbeb)" fill-opacity="0.8"/>
          <text x="65" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--warning, #d97706)">Насыщение</text>

          <!-- Nearly horizontal curves -->
          <path d="M 65 236 Q 74 195, 95 192 L 300 190 Q 316 188, 322 155" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>
          <path d="M 60 236 Q 72 152, 95 148 L 300 146 Q 316 144, 322 108" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
          <path d="M 55 236 Q 70 108, 95 104 L 300 102 Q 316 100, 322 62" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>

          <!-- I_kb0 -->
          <line x1="95" y1="229" x2="305" y2="227" stroke="var(--danger, #dc2626)" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="200" y="223" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger, #dc2626)">I_э = 0 (I_кб0 — мин. ток утечки)</text>

          <text x="205" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">I_к = α · I_э ≈ I_э (почти горизонтальны!)</text>
          <text x="322" y="254" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger, #dc2626)">U_кб.проб</text>
          <text x="205" y="270" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">R_вых очень большое (МОм) • U_кб.проб &gt; U_кэ.проб</text>
        </g>
      </svg>
    `,

    // 7. Передаточная и выходная характеристики JFET (ПТ с p-n переходом, n-канал)
    jfet_transfer_output: `
      <svg viewBox="0 0 650 295" class="ep-svg" role="img" aria-label="Стоко-затворная и выходная характеристики полевого транзистора JFET с n-каналом">
        <defs>
          <marker id="tg-arr-jf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Transfer I_d(U_gs) in II quadrant -->
        <g transform="translate(8,8)">
          <text x="140" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Передаточная (стоко-затворная)</text>
          <line x1="25" y1="244" x2="262" y2="244" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-jf)"/>
          <line x1="232" y1="260" x2="232" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-jf)"/>
          <text x="28" y="262" font-size="11.5" font-weight="700" fill="currentColor">−U_зи (В)</text>
          <text x="240" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_с</text>
          <text x="240" y="260" font-size="11" fill="currentColor">0</text>

          <!-- Parabola from U_gs_off to I_dss -->
          <path d="M 70 244 Q 165 240, 232 66" fill="none" stroke="var(--primary, #2563eb)" stroke-width="3"/>

          <!-- U_gs.ots -->
          <circle cx="70" cy="244" r="5" fill="var(--danger, #dc2626)"/>
          <text x="70" y="264" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--danger, #dc2626)">U_зи.отс</text>

          <!-- I_s.nach -->
          <circle cx="232" cy="66" r="5" fill="var(--success, #059669)"/>
          <text x="222" y="64" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--success, #059669)">I_с.нач</text>

          <!-- Slope S -->
          <line x1="158" y1="190" x2="215" y2="96" stroke="var(--warning, #d97706)" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="150" y="136" text-anchor="end" font-size="11" font-weight="700" fill="var(--warning, #d97706)">S = ΔI_с/ΔU_зи</text>
          <text x="132" y="278" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">Только режим обеднения (U_зи ≤ 0)</text>
        </g>

        <!-- RIGHT: Output I_d(U_ds) -->
        <g transform="translate(290,8)">
          <text x="178" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Выходные (стоковые): I_с = f(U_си)</text>
          <line x1="36" y1="244" x2="348" y2="244" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-jf)"/>
          <line x1="36" y1="244" x2="36" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-jf)"/>
          <text x="344" y="262" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">+U_си (В)</text>
          <text x="44" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_с (мА)</text>

          <!-- Pinch-off boundary parabola -->
          <path d="M 36 244 Q 95 210, 146 66" fill="none" stroke="var(--warning, #d97706)" stroke-width="1.8" stroke-dasharray="6 4"/>
          <text x="82" y="56" font-size="10.5" font-weight="700" fill="var(--warning, #d97706)">U_си.нас</text>

          <!-- Curves -->
          <path d="M 36 244 Q 88 94, 146 66 L 298 62 Q 314 60, 322 36" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
          <path d="M 36 244 Q 76 142, 118 124 L 298 120 Q 314 118, 322 86" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>
          <path d="M 36 244 Q 62 188, 90 180 L 298 178 Q 314 176, 322 146" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>

          <text x="242" y="56" font-size="10.5" font-weight="700" fill="var(--success, #059669)">U_зи = 0 (I_с.нач)</text>
          <text x="242" y="114" font-size="10" fill="var(--primary, #2563eb)">U_зи = −1 В</text>
          <text x="242" y="172" font-size="10" fill="var(--primary, #2563eb)">U_зи = −2 В</text>

          <text x="72" y="218" font-size="9.5" font-weight="700" fill="var(--warning, #d97706)">Крутая</text>
          <text x="72" y="230" font-size="9.5" fill="var(--text-soft, #64748b)">(резистор)</text>
          <text x="218" y="218" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">Пологая (насыщения)</text>
          <text x="322" y="262" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger, #dc2626)">U_си.проб</text>
        </g>
      </svg>
    `,

    // 8. Сводное сравнение передаточных характеристик 3 типов полевых транзисторов
    fet_all_transfer_compare: `
      <svg viewBox="0 0 620 265" class="ep-svg" role="img" aria-label="Сравнение передаточных характеристик JFET, МДП со встроенным и МДП с индуцированным каналом">
        <defs>
          <marker id="tg-arr-fc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>
        <!-- 3 mini panels -->
        <!-- 1. JFET -->
        <g transform="translate(10,12)">
          <rect x="0" y="0" width="190" height="238" rx="10" fill="var(--surface-subtle, #f8fafc)" stroke="var(--border, #e2e8f0)"/>
          <text x="95" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="var(--primary, #2563eb)">1. JFET (p–n-переход)</text>
          <line x1="20" y1="186" x2="174" y2="186" stroke="currentColor" stroke-width="1.5" marker-end="url(#tg-arr-fc)"/>
          <line x1="138" y1="196" x2="138" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#tg-arr-fc)"/>
          <text x="146" y="50" font-size="10.5" font-weight="700" fill="currentColor">I_с</text>
          <text x="172" y="201" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">U_зи</text>
          <path d="M 42 186 Q 102 182, 138 70" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>
          <circle cx="42" cy="186" r="4" fill="var(--danger, #dc2626)"/>
          <circle cx="138" cy="70" r="4" fill="var(--success, #059669)"/>
          <text x="42" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger, #dc2626)">U_отс &lt; 0</text>
          <text x="130" y="74" text-anchor="end" font-size="10" font-weight="700" fill="var(--success, #059669)">I_с.нач</text>
          <text x="95" y="225" text-anchor="middle" font-size="10" fill="var(--text-muted, #475569)">Только обеднение (U_зи ≤ 0)</text>
        </g>

        <!-- 2. MOSFET Depletion (встроенный канал) -->
        <g transform="translate(215,12)">
          <rect x="0" y="0" width="190" height="238" rx="10" fill="var(--surface-subtle, #f8fafc)" stroke="var(--border, #e2e8f0)"/>
          <text x="95" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="var(--warning, #d97706)">2. МДП встроенный</text>
          <line x1="18" y1="186" x2="174" y2="186" stroke="currentColor" stroke-width="1.5" marker-end="url(#tg-arr-fc)"/>
          <line x1="100" y1="196" x2="100" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#tg-arr-fc)"/>
          <text x="108" y="50" font-size="10.5" font-weight="700" fill="currentColor">I_с</text>
          <text x="172" y="201" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">U_зи</text>
          <path d="M 32 186 Q 82 180, 100 124 Q 124 78, 152 48" fill="none" stroke="var(--warning, #d97706)" stroke-width="2.8"/>
          <circle cx="32" cy="186" r="4" fill="var(--danger, #dc2626)"/>
          <circle cx="100" cy="124" r="4" fill="var(--success, #059669)"/>
          <text x="36" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger, #dc2626)">U_отс &lt; 0</text>
          <text x="94" y="120" text-anchor="end" font-size="10" font-weight="700" fill="var(--success, #059669)">I_с.нач</text>
          <text x="95" y="225" text-anchor="middle" font-size="10" fill="var(--text-muted, #475569)">Обеднение (−) и обогащение (+)</text>
        </g>

        <!-- 3. MOSFET Enhancement (индуцированный канал) -->
        <g transform="translate(420,12)">
          <rect x="0" y="0" width="190" height="238" rx="10" fill="var(--surface-subtle, #f8fafc)" stroke="var(--border, #e2e8f0)"/>
          <text x="95" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="var(--success, #059669)">3. МДП индуцированный</text>
          <line x1="18" y1="186" x2="174" y2="186" stroke="currentColor" stroke-width="1.5" marker-end="url(#tg-arr-fc)"/>
          <line x1="48" y1="196" x2="48" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#tg-arr-fc)"/>
          <text x="56" y="50" font-size="10.5" font-weight="700" fill="currentColor">I_с</text>
          <text x="172" y="201" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">U_зи</text>
          <path d="M 88 186 Q 128 178, 160 54" fill="none" stroke="var(--success, #059669)" stroke-width="2.8"/>
          <circle cx="88" cy="186" r="4.5" fill="var(--primary, #2563eb)"/>
          <text x="88" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">U_пор &gt; 0</text>
          <text x="95" y="225" text-anchor="middle" font-size="10" fill="var(--text-muted, #475569)">Только обогащение (закрыт при 0)</text>
        </g>
      </svg>
    `,

    // 9. Классы усиления A, B, AB, C на передаточной характеристике
    amp_classes_transfer: `
      <svg viewBox="0 0 640 285" class="ep-svg" role="img" aria-label="Положение рабочей точки покоя Q для классов усиления A, B, AB и C">
        <defs>
          <marker id="tg-arr-cl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>
        <!-- Left: Transfer curve with 4 Q points -->
        <g transform="translate(12,10)">
          <text x="155" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Точки покоя Q на передаточной ВАХ</text>
          <line x1="26" y1="236" x2="310" y2="236" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cl)"/>
          <line x1="110" y1="252" x2="110" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cl)"/>
          <text x="306" y="254" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_вх (U_бэ)</text>
          <text x="118" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_вых (I_к)</text>

          <!-- Transfer curve -->
          <path d="M 148 236 C 172 234, 190 218, 210 164 L 278 46" fill="none" stroke="var(--primary, #2563eb)" stroke-width="3"/>

          <!-- Q_A -->
          <circle cx="238" cy="116" r="5.5" fill="var(--success, #059669)"/>
          <text x="248" y="114" font-size="11.5" font-weight="800" fill="var(--success, #059669)">A (θ = 180°)</text>

          <!-- Q_AB -->
          <circle cx="182" cy="212" r="5.5" fill="var(--primary, #2563eb)"/>
          <text x="192" y="218" font-size="11.5" font-weight="800" fill="var(--primary, #2563eb)">AB (θ &gt; 90°)</text>

          <!-- Q_B -->
          <circle cx="148" cy="236" r="5.5" fill="var(--warning, #d97706)"/>
          <text x="150" y="254" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--warning, #d97706)">B (U_пор, 90°)</text>

          <!-- Q_C -->
          <circle cx="64" cy="236" r="5.5" fill="var(--danger, #dc2626)"/>
          <text x="64" y="254" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--danger, #dc2626)">C (θ &lt; 90°)</text>
        </g>

        <!-- Right: Output current waveforms for A, AB, B, C -->
        <g transform="translate(348,14)">
          <text x="135" y="12" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Форма выходного тока I_к(t)</text>

          <!-- A -->
          <g transform="translate(0,26)">
            <text x="0" y="24" font-size="11.5" font-weight="800" fill="var(--success, #059669)">A:</text>
            <line x1="28" y1="34" x2="265" y2="34" stroke="currentColor" stroke-opacity="0.35"/>
            <path d="M 28 20 Q 56 2, 84 20 T 140 20 T 196 20 T 252 20" fill="none" stroke="var(--success, #059669)" stroke-width="2.4"/>
            <text x="270" y="24" font-size="10" fill="var(--text-soft, #64748b)">весь период</text>
          </g>

          <!-- AB -->
          <g transform="translate(0,82)">
            <text x="0" y="24" font-size="11.5" font-weight="800" fill="var(--primary, #2563eb)">AB:</text>
            <line x1="28" y1="34" x2="265" y2="34" stroke="currentColor" stroke-opacity="0.35"/>
            <path d="M 28 30 Q 62 4, 96 34 L 130 34 Q 164 4, 198 34 L 232 34" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
            <text x="270" y="24" font-size="10" fill="var(--text-soft, #64748b)">&gt; полпериода</text>
          </g>

          <!-- B -->
          <g transform="translate(0,138)">
            <text x="0" y="24" font-size="11.5" font-weight="800" fill="var(--warning, #d97706)">B:</text>
            <line x1="28" y1="34" x2="265" y2="34" stroke="currentColor" stroke-opacity="0.35"/>
            <path d="M 28 34 Q 56 4, 84 34 L 140 34 Q 168 4, 196 34 L 252 34" fill="none" stroke="var(--warning, #d97706)" stroke-width="2.4"/>
            <text x="270" y="24" font-size="10" fill="var(--text-soft, #64748b)">ровно 1/2</text>
          </g>

          <!-- C -->
          <g transform="translate(0,194)">
            <text x="0" y="24" font-size="11.5" font-weight="800" fill="var(--danger, #dc2626)">C:</text>
            <line x1="28" y1="34" x2="265" y2="34" stroke="currentColor" stroke-opacity="0.35"/>
            <path d="M 28 34 L 46 34 Q 58 4, 70 34 L 158 34 Q 170 4, 182 34 L 252 34" fill="none" stroke="var(--danger, #dc2626)" stroke-width="2.4"/>
            <text x="270" y="24" font-size="10" fill="var(--text-soft, #64748b)">импульсы</text>
          </g>
        </g>
      </svg>
    `,

    // 10. Передаточная характеристика и АЧХ операционного усилителя (ОУ)
    opamp_transfer_bode: `
      <svg viewBox="0 0 650 280" class="ep-svg" role="img" aria-label="Передаточная характеристика и АЧХ операционного усилителя">
        <defs>
          <marker id="tg-arr-oa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Transfer U_out(U_in) -->
        <g transform="translate(10,10)">
          <text x="145" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Передаточная ОУ: U_вых(U_д)</text>
          <line x1="22" y1="145" x2="275" y2="145" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-oa)"/>
          <line x1="148" y1="252" x2="148" y2="32" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-oa)"/>
          <text x="272" y="136" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">U_д = U₊ − U₋</text>
          <text x="156" y="42" font-size="11" font-weight="700" fill="currentColor">U_вых</text>

          <!-- Saturation lines -->
          <line x1="30" y1="68" x2="268" y2="68" stroke="var(--danger, #dc2626)" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="30" y1="222" x2="268" y2="222" stroke="var(--danger, #dc2626)" stroke-width="1.2" stroke-dasharray="4 3"/>

          <!-- Curve -->
          <path d="M 30 222 L 130 222 L 166 68 L 266 68" fill="none" stroke="var(--primary, #2563eb)" stroke-width="3"/>

          <circle cx="166" cy="68" r="4.5" fill="var(--danger, #dc2626)"/>
          <circle cx="130" cy="222" r="4.5" fill="var(--danger, #dc2626)"/>
          <text x="140" y="64" text-anchor="end" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">+U_нас</text>
          <text x="156" y="236" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">−U_нас</text>
          <text x="218" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">Линейная зона</text>
          <text x="218" y="121" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">наклон K_u0 ~ 10⁵</text>
        </g>

        <!-- RIGHT: Bode plot (АЧХ) -->
        <g transform="translate(318,10)">
          <text x="160" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">АЧХ ОУ (диаграмма Боде)</text>
          <line x1="40" y1="234" x2="312" y2="234" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-oa)"/>
          <line x1="40" y1="246" x2="40" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-oa)"/>
          <text x="308" y="252" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">lg f (Гц)</text>
          <text x="48" y="44" font-size="11" font-weight="700" fill="currentColor">K_u (дБ)</text>

          <!-- Open-loop curve -->
          <path d="M 40 66 L 106 66 L 274 234" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.8"/>
          <!-- Closed-loop with OOC -->
          <path d="M 40 132 L 172 132 L 274 234" fill="none" stroke="var(--success, #059669)" stroke-width="2.4" stroke-dasharray="6 3"/>

          <!-- f_sr -->
          <circle cx="106" cy="66" r="4.5" fill="var(--warning, #d97706)"/>
          <line x1="106" y1="66" x2="106" y2="234" stroke="var(--warning, #d97706)" stroke-dasharray="3 3"/>
          <text x="106" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warning, #d97706)">f_ср</text>

          <!-- f_1 (GBW) -->
          <circle cx="274" cy="234" r="5" fill="var(--danger, #dc2626)"/>
          <text x="274" y="252" text-anchor="middle" font-size="11" font-weight="800" fill="var(--danger, #dc2626)">f₁ (0 дБ)</text>

          <text x="36" y="70" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">K_u0</text>
          <text x="36" y="136" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--success, #059669)">K_оос</text>
          <text x="218" y="138" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">−20 дБ/дек</text>
          <text x="108" y="124" font-size="10" font-weight="700" fill="var(--success, #059669)">С ООС: полоса шире!</text>
        </g>
      </svg>
    `,

    // 11. Полная S-образная ВАХ тиристора (тринистора)
    thyristor_vax_full: `
      <svg viewBox="0 0 600 320" class="ep-svg" role="img" aria-label="Полная S-образная вольт-амперная характеристика тиристора">
        <defs>
          <marker id="tg-arr-th" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>
        <!-- Axes -->
        <line x1="28" y1="204" x2="572" y2="204" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-th)"/>
        <line x1="265" y1="306" x2="265" y2="18" stroke="currentColor" stroke-width="1.8" marker-end="url(#tg-arr-th)"/>
        <text x="566" y="195" text-anchor="end" font-size="12" font-weight="700" fill="currentColor">+U_ак (В)</text>
        <text x="28" y="195" font-size="12" font-weight="700" fill="currentColor">−U_обр</text>
        <text x="275" y="28" font-size="12" font-weight="700" fill="currentColor">+I_а (А)</text>
        <text x="275" y="302" font-size="12" font-weight="700" fill="currentColor">−I_обр</text>

        <!-- Forward closed branch (I_y = 0) -->
        <path d="M 265 204 C 360 202, 460 198, 505 186 C 514 182, 514 176, 500 172" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
        <!-- S-shaped NDR jump (dashed) -->
        <path d="M 500 172 C 440 160, 355 154, 312 146" fill="none" stroke="var(--danger, #dc2626)" stroke-width="2.4" stroke-dasharray="6 4"/>
        <!-- Open-state branch (nearly vertical!) -->
        <path d="M 312 146 L 326 32" fill="none" stroke="var(--success, #059669)" stroke-width="3.2"/>

        <!-- With gate current I_y > 0 (switches earlier!) -->
        <path d="M 265 204 C 330 202, 382 198, 408 186 C 414 182, 370 164, 312 146" fill="none" stroke="var(--warning, #d97706)" stroke-width="2" stroke-dasharray="5 3"/>
        <line x1="408" y1="186" x2="408" y2="232" stroke="var(--warning, #d97706)" stroke-width="1.2" stroke-dasharray="3 2"/>
        <text x="412" y="246" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--warning, #d97706)">I_у &gt; 0 (U_вкл ↓)</text>

        <!-- Critical point: U_vkl -->
        <circle cx="508" cy="182" r="5" fill="var(--primary, #2563eb)"/>
        <line x1="508" y1="182" x2="508" y2="204" stroke="var(--primary, #2563eb)" stroke-dasharray="3 3"/>
        <text x="508" y="222" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--primary, #2563eb)">U_вкл (I_у=0)</text>

        <!-- Critical point: I_ud (holding current) -->
        <circle cx="312" cy="146" r="5.5" fill="var(--danger, #dc2626)"/>
        <line x1="265" y1="146" x2="312" y2="146" stroke="var(--danger, #dc2626)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="258" y="150" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--danger, #dc2626)">I_уд (удержания)</text>

        <!-- Open voltage -->
        <line x1="318" y1="146" x2="318" y2="204" stroke="var(--success, #059669)" stroke-dasharray="3 3"/>
        <text x="328" y="222" font-size="11" font-weight="700" fill="var(--success, #059669)">U_откр ≈ 1 В</text>
        <text x="336" y="64" font-size="11.5" font-weight="800" fill="var(--success, #059669)">Открытое состояние</text>
        <text x="418" y="148" font-size="10.5" font-weight="700" fill="var(--danger, #dc2626)">ОДС (скачок)</text>

        <!-- Reverse branch -->
        <path d="M 265 204 C 210 208, 130 212, 92 218 C 78 221, 72 232, 66 294" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="2.6"/>
        <circle cx="84" cy="222" r="4.5" fill="var(--danger, #dc2626)"/>
        <text x="96" y="242" font-size="11" font-weight="700" fill="var(--danger, #dc2626)">U_обр.проб</text>
      </svg>
    `,

    // 12. Графическое определение всех четырёх h-параметров (Задание №17 из билета!)
    h_params_graphical_17: `
      <svg viewBox="0 0 660 300" class="ep-svg" role="img" aria-label="Построения на входных и выходных ВАХ для расчёта h11, h12, h21, h22">
        <defs>
          <marker id="tg-arr-h17" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Input VAX -> h11 & h12 -->
        <g transform="translate(8,8)">
          <text x="148" y="16" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">Входные ВАХ → h₁₁ и h₁₂</text>
          <line x1="42" y1="248" x2="278" y2="248" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-h17)"/>
          <line x1="42" y1="248" x2="42" y2="32" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-h17)"/>
          <text x="274" y="266" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_бэ (В)</text>
          <text x="50" y="42" font-size="11.5" font-weight="700" fill="currentColor">I_б (мкА)</text>

          <!-- Curve U_ke = 0 -->
          <path d="M 42 248 C 96 247, 118 232, 134 150 L 148 48" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="2.2"/>
          <text x="128" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-soft, #64748b)">U_кэ = 0</text>

          <!-- Curve U_ke = 10 B -->
          <path d="M 42 248 C 145 247, 178 234, 198 150 L 216 48" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
          <text x="228" y="44" font-size="10.5" font-weight="700" fill="var(--primary, #2563eb)">U_кэ = 10 В</text>

          <!-- h12 construction: horizontal cut I_b = const -->
          <line x1="42" y1="126" x2="203" y2="126" stroke="var(--warning, #d97706)" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle cx="138" cy="126" r="4" fill="var(--warning, #d97706)"/>
          <circle cx="203" cy="126" r="4" fill="var(--warning, #d97706)"/>
          <line x1="138" y1="118" x2="203" y2="118" stroke="var(--warning, #d97706)" stroke-width="2.2"/>
          <text x="170" y="111" text-anchor="middle" font-size="11" font-weight="800" fill="var(--warning, #d97706)">ΔU_бэ (h₁₂)</text>
          <text x="48" y="121" font-size="9.5" font-weight="700" fill="var(--warning, #d97706)">I_б=const</text>

          <!-- h11 construction: slope triangle on U_ke = 10V -->
          <polygon points="184,198 210,198 210,82" fill="var(--success-soft, #ecfdf5)" fill-opacity="0.7" stroke="var(--success, #059669)" stroke-width="1.8"/>
          <text x="218" y="162" font-size="11" font-weight="800" fill="var(--success, #059669)">ΔI_б</text>
          <text x="205" y="213" text-anchor="middle" font-size="11" font-weight="800" fill="var(--success, #059669)">ΔU_бэ (h₁₁)</text>
        </g>

        <!-- RIGHT: Output VAX -> h21 & h22 -->
        <g transform="translate(302,8)">
          <text x="175" y="16" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">Выходные ВАХ → h₂₁ и h₂₂</text>
          <line x1="40" y1="248" x2="342" y2="248" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-h17)"/>
          <line x1="40" y1="248" x2="40" y2="32" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-h17)"/>
          <text x="338" y="266" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_кэ (В)</text>
          <text x="48" y="42" font-size="11.5" font-weight="700" fill="currentColor">I_к (мА)</text>

          <!-- Output curves (like ticket: 60, 75, 90 uA) -->
          <path d="M 40 248 Q 52 198, 68 194 L 315 170" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>
          <path d="M 40 248 Q 52 152, 68 148 L 315 118" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
          <path d="M 40 248 Q 52 104, 68 98 L 315 62" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>

          <text x="320" y="174" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">60 мкА</text>
          <text x="320" y="122" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">75 мкА</text>
          <text x="320" y="66" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">90 мкА</text>

          <!-- h21 construction: vertical cut U_ke = const -->
          <line x1="156" y1="74" x2="156" y2="248" stroke="var(--danger, #dc2626)" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle cx="156" cy="86" r="4.5" fill="var(--danger, #dc2626)"/>
          <circle cx="156" cy="138" r="4.5" fill="var(--danger, #dc2626)"/>
          <line x1="156" y1="86" x2="156" y2="138" stroke="var(--danger, #dc2626)" stroke-width="3"/>
          <text x="148" y="116" text-anchor="end" font-size="11" font-weight="800" fill="var(--danger, #dc2626)">ΔI_к (h₂₁)</text>
          <text x="156" y="264" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger, #dc2626)">U_кэ = const</text>

          <!-- h22 construction: slope triangle on single curve I_b = 60 uA -->
          <polygon points="186,183 292,183 292,172" fill="var(--warning-soft, #fffbeb)" fill-opacity="0.85" stroke="var(--warning, #d97706)" stroke-width="1.8"/>
          <text x="239" y="198" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--warning, #d97706)">ΔU_кэ (h₂₂)</text>
          <text x="298" y="182" font-size="10.5" font-weight="800" fill="var(--warning, #d97706)">ΔI_к</text>
          <text x="239" y="212" text-anchor="middle" font-size="9.5" fill="var(--text-soft, #64748b)">по одной кривой I_б = const</text>
        </g>
      </svg>
    `,

    // 13. Характеристика прямой передачи тока I_к(I_б) и обратной связи U_бэ(U_кэ) для ОЭ
    bjt_transfer_feedback: `
      <svg viewBox="0 0 660 295" class="ep-svg" role="img" aria-label="Характеристика прямой передачи тока и характеристика обратной связи по напряжению биполярного транзистора в схеме ОЭ">
        <defs>
          <marker id="tg-arr-tf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Forward current transfer I_k = f(I_b) -->
        <g transform="translate(8,8)">
          <text x="150" y="16" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">Прямой передачи тока: I_к = f(I_б)</text>
          <line x1="44" y1="242" x2="286" y2="242" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-tf)"/>
          <line x1="44" y1="242" x2="44" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-tf)"/>
          <text x="282" y="260" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">I_б (мкА)</text>
          <text x="52" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_к (мА)</text>
          <text x="34" y="256" font-size="11" fill="currentColor">0</text>

          <!-- Curve U_ke2 > U_ke1 (higher) -->
          <path d="M 44 231 L 198 86 Q 232 58, 272 52" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
          <text x="228" y="46" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">U_кэ2 &gt; U_кэ1</text>

          <!-- Curve U_ke1 (lower) -->
          <path d="M 44 234 L 204 114 Q 238 92, 272 86" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="242" y="103" font-size="10" fill="var(--text-soft, #64748b)">U_кэ1</text>

          <!-- I_ke0 point -->
          <circle cx="44" cy="231" r="4" fill="var(--danger, #dc2626)"/>
          <text x="52" y="226" font-size="10.5" font-weight="700" fill="var(--danger, #dc2626)">I_кэ0</text>

          <!-- Slope triangle -> h21 -->
          <polygon points="104,174 172,174 172,110" fill="var(--success-soft, #ecfdf5)" fill-opacity="0.75" stroke="var(--success, #059669)" stroke-width="1.8"/>
          <text x="178" y="146" font-size="10.5" font-weight="800" fill="var(--success, #059669)">ΔI_к</text>
          <text x="138" y="189" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--success, #059669)">ΔI_б</text>
          <text x="148" y="206" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--success, #059669)">наклон = h₂₁Э (β)</text>

          <!-- Saturation bend note -->
          <text x="266" y="72" text-anchor="end" font-size="9.5" fill="var(--warning, #d97706)">загиб (насыщ.)</text>
        </g>

        <!-- RIGHT: Reverse voltage feedback U_be = f(U_ke) -->
        <g transform="translate(322,8)">
          <text x="162" y="16" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">Обратной связи: U_бэ = f(U_кэ)</text>
          <line x1="44" y1="242" x2="318" y2="242" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-tf)"/>
          <line x1="44" y1="242" x2="44" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-tf)"/>
          <text x="314" y="260" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_кэ (В)</text>
          <text x="52" y="44" font-size="11.5" font-weight="700" fill="currentColor">U_бэ (В)</text>
          <text x="34" y="256" font-size="11" fill="currentColor">0</text>

          <!-- Saturation zone left -->
          <rect x="44" y="48" width="38" height="194" fill="var(--warning-soft, #fffbeb)" fill-opacity="0.8"/>
          <text x="63" y="274" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--warning, #d97706)">Насыщение</text>

          <!-- Curves for I_b1 < I_b2 < I_b3 (steep rise in sat, nearly flat in active!) -->
          <path d="M 44 210 Q 54 176, 82 172 L 296 158" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>
          <path d="M 44 196 Q 54 140, 82 134 L 296 118" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
          <path d="M 44 180 Q 54 102, 82 94 L 296 78" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>

          <text x="298" y="162" font-size="9.5" fill="var(--primary, #2563eb)">I_б1</text>
          <text x="298" y="122" font-size="9.5" fill="var(--primary, #2563eb)">I_б2</text>
          <text x="298" y="82" font-size="9.5" fill="var(--primary, #2563eb)">I_б3</text>

          <!-- Slope triangle -> h12 -->
          <polygon points="134,130 256,130 256,121" fill="var(--danger-soft, #fef2f2)" fill-opacity="0.85" stroke="var(--danger, #dc2626)" stroke-width="1.6"/>
          <text x="195" y="145" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--danger, #dc2626)">ΔU_кэ</text>
          <text x="262" y="128" font-size="10.5" font-weight="800" fill="var(--danger, #dc2626)">ΔU_бэ</text>
          <text x="195" y="198" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--danger, #dc2626)">наклон = h₁₂Э (10⁻⁴…10⁻³)</text>
          <text x="195" y="213" text-anchor="middle" font-size="9.5" fill="var(--text-soft, #64748b)">почти горизонтальны (слабый эффект Эрли)</text>
        </g>
      </svg>
    `,

    // 14. Входные и выходные характеристики БТ в схеме с общим коллектором (ОК)
    bjt_cc_input_output: `
      <svg viewBox="0 0 660 295" class="ep-svg" role="img" aria-label="Входные и выходные характеристики биполярного транзистора в схеме с общим коллектором">
        <defs>
          <marker id="tg-arr-cc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
          </marker>
        </defs>

        <!-- LEFT: Input I_b(U_bk) for U_ek = const (strongly shifted right!) -->
        <g transform="translate(8,8)">
          <text x="148" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Входные ОК: I_б = f(U_бк)</text>
          <line x1="40" y1="242" x2="282" y2="242" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cc)"/>
          <line x1="40" y1="242" x2="40" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cc)"/>
          <text x="278" y="260" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_бк (В)</text>
          <text x="48" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_б (мкА)</text>
          <text x="30" y="256" font-size="11" fill="currentColor">0</text>

          <!-- U_ek = 2V -->
          <path d="M 40 242 L 88 241 Q 100 236, 108 186 L 118 60" fill="none" stroke="var(--text-soft, #64748b)" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="108" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-soft, #64748b)">U_эк=2 В</text>

          <!-- U_ek = 5V -->
          <path d="M 40 242 L 154 241 Q 166 236, 174 186 L 184 60" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
          <text x="180" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">5 В</text>

          <!-- U_ek = 8V -->
          <path d="M 40 242 L 220 241 Q 232 236, 240 186 L 250 60" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.6"/>
          <text x="248" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="var(--primary, #2563eb)">8 В</text>

          <!-- Shift arrow showing h12k ~ 1 -->
          <line x1="115" y1="138" x2="176" y2="138" stroke="var(--warning, #d97706)" stroke-width="1.8" marker-end="url(#tg-arr-cc)"/>
          <text x="148" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--warning, #d97706)">ΔU_бк ≈ ΔU_эк</text>
          <text x="160" y="275" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warning, #d97706)">Сильный сдвиг вправо: h₁₂К ≈ 1!</text>
        </g>

        <!-- RIGHT: Output I_e(U_ek) for I_b = const -->
        <g transform="translate(300,8)">
          <text x="176" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Выходные ОК: I_э = f(U_эк) при I_б = const</text>
          <line x1="40" y1="242" x2="346" y2="242" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cc)"/>
          <line x1="40" y1="242" x2="40" y2="34" stroke="currentColor" stroke-width="1.7" marker-end="url(#tg-arr-cc)"/>
          <text x="342" y="260" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">U_эк (В)</text>
          <text x="48" y="44" font-size="11.5" font-weight="700" fill="currentColor">I_э (мА)</text>

          <!-- Saturation zone -->
          <rect x="40" y="46" width="34" height="196" fill="var(--warning-soft, #fffbeb)" fill-opacity="0.85"/>
          <text x="57" y="275" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--warning, #d97706)">Насыщение</text>

          <!-- Cutoff zone -->
          <rect x="40" y="229" width="258" height="13" fill="var(--danger-soft, #fef2f2)" fill-opacity="0.85"/>
          <text x="168" y="239" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--danger, #dc2626)">Отсечка (I_б = 0, I_эк0)</text>

          <!-- Family of curves -->
          <path d="M 40 242 Q 54 196, 74 192 L 292 184 Q 308 182, 314 150" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2"/>
          <path d="M 40 242 Q 56 150, 76 146 L 292 136 Q 308 134, 314 98" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.4"/>
          <path d="M 40 242 Q 58 104, 78 98 L 292 86 Q 308 84, 314 48" fill="none" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>

          <text x="262" y="180" font-size="9.5" fill="var(--primary, #2563eb)">I_б1</text>
          <text x="262" y="132" font-size="9.5" fill="var(--primary, #2563eb)">I_б2</text>
          <text x="262" y="82" font-size="9.5" fill="var(--primary, #2563eb)">I_б3</text>

          <text x="178" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success, #059669)">I_э = (β + 1)·I_б ≈ I_к</text>
          <text x="178" y="210" text-anchor="middle" font-size="10" fill="var(--text-soft, #64748b)">По форме почти как выходные ОЭ</text>
          <text x="314" y="275" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger, #dc2626)">U_эк.проб</text>
        </g>
      </svg>
    `
  });

  // Critical points legends rendered automatically under each graph
  window.EP_THEORY_GRAPH_POINTS = {
    diode_vax_full: [
      { sym: 'U_пор', tone: 'success', text: 'Пороговое напряжение (отсечки): начало резкого роста прямого тока (~0,3 В для Ge; ~0,7 В для Si).' },
      { sym: 'U_ном / I_ном', tone: 'primary', text: 'Номинальная рабочая точка на прямой ветви (реальная кривая сдвинута вправо от идеальной из-за сопротивления базы R_базы).' },
      { sym: 'I₀', tone: 'neutral', text: 'Тепловой ток насыщения при обратном смещении (создаётся неосновными носителями; реальный I_обр > I₀ из-за утечек).' },
      { sym: 'U_проб', tone: 'danger', text: 'Напряжение обратного пробоя: резкий уход ветви вниз (для обычных диодов авария, для стабилитрона — рабочая зона).' }
    ],
    diode_vax_3: [
      { sym: '№1 (~0,25–0,3 В)', tone: 'success', text: 'Диод Шоттки или германиевый диод (минимальный порог открытия).' },
      { sym: '№2 (~0,6–0,7 В)', tone: 'primary', text: 'Кремниевый (Si) p–n диод — стандартный порог.' },
      { sym: '№3 (> 1,5–2 В)', tone: 'warning', text: 'Светодиод (LED) или GaAs-диод — широкая запрещённая зона даёт высокий порог.' }
    ],
    pn_temp_vax: [
      { sym: '≈ −2 мВ/К', tone: 'danger', text: 'При нагреве прямая ветвь сдвигается влево (U_пр падает примерно на 2 мВ на каждый градус).' },
      { sym: 'I_обр ×2 / 10 °C', tone: 'danger', text: 'Обратный ток утечки экспоненциально растёт — примерно удваивается каждые 10 °C нагрева (риск теплового пробоя).' },
      { sym: 'U_проб (тунн.) ↓', tone: 'success', text: 'У туннельного пробоя ТКН < 0: при нагреве напряжение пробоя уменьшается.' },
      { sym: 'U_проб (лав.) ↑', tone: 'warning', text: 'У лавинного пробоя ТКН > 0: при нагреве напряжение пробоя увеличивается.' }
    ],
    pn_capacitance: [
      { sym: 'C₀', tone: 'danger', text: 'Максимальная барьерная ёмкость при U = 0.' },
      { sym: 'U_min … U_max', tone: 'primary', text: 'Рабочий диапазон варикапа (обратное смещение): чем больше |U_обр|, тем шире слой δ и тем меньше C_бар.' },
      { sym: 'C_диф ∝ I_пр', tone: 'warning', text: 'Диффузионная ёмкость растёт линейно с прямым током и во много раз больше C_бар — именно она ограничивает быстродействие диода.' }
    ],
    zener_vax_full: [
      { sym: '−U_ст', tone: 'primary', text: 'Напряжение стабилизации в III квадранте (на пробое): почти не меняется при изменении тока.' },
      { sym: 'I_ст.min', tone: 'success', text: 'Нижняя граница стабилизации — ниже неё стабилитрон выходит из режима пробоя и перестаёт держать напряжение.' },
      { sym: 'I_ст.max', tone: 'danger', text: 'Максимально допустимый ток (ограничен рассеиваемой мощностью P_max = U_ст · I_ст.max).' },
      { sym: 'r_ст = ΔU / ΔI', tone: 'neutral', text: 'Дифференциальное сопротивление: чем круче (вертикальнее) ветвь и меньше r_ст, тем точнее стабилизация.' }
    ],
    tunnel_diode_vax: [
      { sym: '(U_п, I_п)', tone: 'success', text: 'Точка максимума (пиковый ток) — максимум туннельного тока при малом прямом напряжении.' },
      { sym: '(U_в, I_в)', tone: 'warning', text: 'Точка минимума (ток впадины) — конец участка ОДС, дальше начинается обычная диффузионная ветвь.' },
      { sym: 'ОДС (U_п…U_в)', tone: 'danger', text: 'Падающий участок с отрицательным дифференциальным сопротивлением (R_диф < 0): используется в СВЧ-генераторах и быстрых ключах.' }
    ],
    rectifiers_waveforms: [
      { sym: 'U_max / U_min', tone: 'primary', text: 'Пик заряда конденсатора (диод открыт) и минимум разряда на нагрузку (диод закрыт).' },
      { sym: 'U₀', tone: 'success', text: 'Среднее выпрямленное (постоянное) напряжение на нагрузке.' },
      { sym: 'K_п = U_m1 / U₀', tone: 'warning', text: 'Коэффициент пульсаций: у мостовой схемы частота пульсаций 2·f_вх, поэтому сглаживать их вдвое проще.' }
    ],
    bjt_ce_input_output: [
      { sym: 'U_бэ.пор ≈ 0,6 В', tone: 'success', text: 'Порог открытия эмиттерного перехода на входной ВАХ; рост U_кэ сдвигает входную кривую ОЭ вправо (эффект Эрли).' },
      { sym: 'Насыщение', tone: 'warning', text: 'Крутая левая область (U_кэ.нас ≈ 0,2 В): оба перехода открыты, ключ «замкнут».' },
      { sym: 'Активная область', tone: 'primary', text: 'Пологий участок (I_к ≈ β·I_б): режим линейного усиления, здесь ставят рабочую точку Q.' },
      { sym: 'Отсечка (I_б = 0)', tone: 'danger', text: 'Оба перехода закрыты, течёт лишь ток утечки I_кэ0; ключ «разомкнут».' },
      { sym: 'P_к.max и U_кэ.проб', tone: 'danger', text: 'Гипербола предельной мощности и правая граница пробоя — выходить за них нельзя.' }
    ],
    bjt_cb_input_output: [
      { sym: 'I_к = α · I_э', tone: 'primary', text: 'Выходные кривые ОБ почти идеально горизонтальны (α ≈ 0,98–0,995), выходное сопротивление огромно.' },
      { sym: 'I_кб0 (при I_э = 0)', tone: 'danger', text: 'Минимальный обратный ток коллектора (в β+1 раз меньше, чем I_кэ0 в схеме ОЭ).' },
      { sym: 'Насыщение (U_кб < 0)', tone: 'warning', text: 'Находится слева от оси I_к, когда коллекторный переход становится прямосмещённым.' },
      { sym: 'U_кб.проб > U_кэ.проб', tone: 'success', text: 'Схема ОБ держит более высокое напряжение пробоя и лучше работает на высоких частотах.' }
    ],
    bjt_loadline_classes: [
      { sym: 'I_к.max = E_к / R_к', tone: 'primary', text: 'Верхняя точка нагрузочной прямой (ток короткого замыкания при U_кэ = 0).' },
      { sym: 'U_кэ.max = E_к', tone: 'primary', text: 'Правая точка нагрузочной прямой (напряжение питания при закрытом транзисторе I_к = 0).' },
      { sym: 'Точка покоя Q', tone: 'danger', text: 'Пересечение нагрузочной прямой с кривой I_б0: для класса A её ставят ровно в середину (U_кэ0 ≈ E_к / 2).' }
    ],
    jfet_transfer_output: [
      { sym: 'U_зи.отс (< 0)', tone: 'danger', text: 'Напряжение отсечки: канал полностью перекрыт обеднённым слоем, ток стока I_с = 0.' },
      { sym: 'I_с.нач', tone: 'success', text: 'Начальный (максимальный) ток стока при U_зи = 0.' },
      { sym: 'S = ΔI_с / ΔU_зи', tone: 'warning', text: 'Крутизна характеристики (мА/В) — главный усилительный параметр полевого транзистора.' },
      { sym: 'U_си.нас', tone: 'warning', text: 'Граница между крутой (омической, где ПТ как управляемый резистор) и пологой областью насыщения (усилитель).' }
    ],
    fet_all_transfer_compare: [
      { sym: 'JFET (U_отс < 0)', tone: 'primary', text: 'Работает только в режиме обеднения (U_зи ≤ 0); при U_зи = 0 канал уже открыт (I_с.нач > 0).' },
      { sym: 'МДП встроенный', tone: 'warning', text: 'Универсальный: при U_зи < 0 — обеднение, при U_зи > 0 — обогащение, при U_зи = 0 ток I_с.нач ≠ 0.' },
      { sym: 'МДП индуцированный', tone: 'success', text: 'Нормально закрыт (I_с = 0 при U_зи = 0); открывается только при U_зи > U_пор (режим обогащения).' }
    ],
    mosfet_regions: [
      { sym: 'U_зи.пор', tone: 'success', text: 'Пороговое напряжение формирования инверсного канала (ниже него — область отсечки).' },
      { sym: 'U_си = U_зи − U_пор', tone: 'warning', text: 'Парабола границы насыщения: слева — линейная (омическая) область, справа — пологая область насыщения.' }
    ],
    amp_classes_transfer: [
      { sym: 'Класс A (θ = 180°)', tone: 'success', text: 'Точка Q в центре линейного участка: минимальные искажения, ток течёт весь период, но низкий КПД (≤ 25–50%).' },
      { sym: 'Класс B (θ = 90°)', tone: 'warning', text: 'Точка Q ровно в отсечке (U_пор): высокий КПД (~78,5%), но есть искажения «ступенька» возле нуля.' },
      { sym: 'Класс AB (θ > 90°)', tone: 'primary', text: 'Небольшое смещение выше U_пор: убирает «ступеньку» при сохранении высокого КПД (стандарт для аудиоусилителей).' },
      { sym: 'Класс C (θ < 90°)', tone: 'danger', text: 'Точка Q ниже порога отсечки: ток течёт короткими импульсами, КПД до 85–90%, применяется в ВЧ-передатчиках с контуром.' }
    ],
    opamp_transfer_bode: [
      { sym: '±U_нас', tone: 'danger', text: 'Уровни насыщения выхода ОУ (чуть ниже напряжения питания): за ними ОУ работает как компаратор.' },
      { sym: 'K_u0 ~ 10⁵', tone: 'primary', text: 'Коэффициент усиления без ООС на постоянном токе — линейная зона шириной всего десятки микровольт.' },
      { sym: 'f_ср', tone: 'warning', text: 'Частота среза (спад на −3 дБ): без ООС она очень низкая (единицы Гц), а с ООС полоса резко расширяется.' },
      { sym: 'f₁ (GBW)', tone: 'danger', text: 'Частота единичного усиления (0 дБ, K_u = 1): произведение усиления на полосу K_u · f = const (спад −20 дБ/дек).' }
    ],
    thyristor_vax_full: [
      { sym: 'U_вкл', tone: 'primary', text: 'Напряжение переключения (включения): при подаче тока управления I_у > 0 значение U_вкл резко снижается.' },
      { sym: 'ОДС (скачок)', tone: 'danger', text: 'Участок отрицательного дифференциального сопротивления — лавинообразный переброс в открытое состояние.' },
      { sym: 'I_уд', tone: 'danger', text: 'Ток удержания — критически важно! После открытия тиристор не закрывается по управляющему электроду: он закроется, только если анодный ток упадёт ниже I_уд.' },
      { sym: 'U_откр ≈ 1 В', tone: 'success', text: 'Малое прямое падение напряжения в открытом состоянии (тиристор проводит большие токи с малыми потерями).' }
    ],
    h_params_graphical_17: [
      { sym: 'h₁₁ = ΔU_бэ / ΔI_б', tone: 'success', text: 'При U_кэ = const [Ом]: треугольник на одной кривой входной ВАХ (не забудьте перевести мкА → А: ×10⁻⁶).' },
      { sym: 'h₁₂ = ΔU_бэ / ΔU_кэ', tone: 'warning', text: 'При I_б = const [безразм.]: горизонтальный срез между двумя входными кривыми (напр., U_кэ = 0 и 10 В).' },
      { sym: 'h₂₁ = ΔI_к / ΔI_б', tone: 'danger', text: 'При U_кэ = const [безразм.]: вертикальный срез через две соседние выходные кривые (перевести мА → мкА: ×1000).' },
      { sym: 'h₂₂ = ΔI_к / ΔU_кэ', tone: 'warning', text: 'При I_б = const [См / Ом⁻¹]: треугольник наклона на одной выходной кривой (перевести мА → А: ×10⁻³).' }
    ],
    bjt_transfer_feedback: [
      { sym: 'I_кэ0 (I_б = 0)', tone: 'danger', text: 'Начальный ток утечки коллектора при разомкнутой базе — график прямой передачи начинается чуть выше нуля.' },
      { sym: 'Наклон = h₂₁Э (β)', tone: 'success', text: 'На линейном участке I_к = β·I_б + I_кэ0; при больших токах кривая загибается из-за насыщения и падения β.' },
      { sym: 'Насыщение (U_кэ < 1 В)', tone: 'warning', text: 'На графике обратной связи резкий подъём слева соответствует насыщению; в активной зоне кривые почти горизонтальны.' },
      { sym: 'Наклон = h₁₂Э', tone: 'danger', text: 'Очень малый наклон (10⁻⁴…10⁻³) показывает слабое влияние выходного напряжения U_кэ на вход U_бэ (эффект Эрли; в идеале h₁₂ = 0).' }
    ],
    bjt_cc_input_output: [
      { sym: 'h₁₂К ≈ 1 (сдвиг)', tone: 'warning', text: 'Главное отличие входных ВАХ ОК: при росте U_эк кривые сильно сдвигаются вправо (ΔU_бк ≈ ΔU_эк), т. к. U_бк = U_эк + U_бэ (100% ООС по напряжению).' },
      { sym: 'I_э = (β + 1)·I_б', tone: 'success', text: 'Выходные ВАХ ОК по форме почти совпадают с ОЭ, но по вертикали отложен ток эмиттера (h₂₁К = β + 1 — максимальный из всех 3 схем).' },
      { sym: 'Насыщение (U_эк ≈ 0,2 В)', tone: 'warning', text: 'Крутая левая область — оба перехода открыты.' },
      { sym: 'Отсечка (I_б = 0)', tone: 'danger', text: 'Нижняя граница: транзистор закрыт, течёт лишь ток утечки I_эк0.' }
    ]
  };
})();

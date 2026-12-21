// Часть V–VIII: Биполярные транзисторы (BJT), Полевые транзисторы (FET/MOSFET), Классы усиления и ОУ, Тиристоры и IGBT
window.EP_THEORY_PARTS = window.EP_THEORY_PARTS || [];

window.EP_THEORY_PARTS.push(
  // =========================================================================
  // ЧАСТЬ V. БИПОЛЯРНЫЕ ТРАНЗИСТОРЫ (BJT)
  // =========================================================================
  {
    id: 'part-5',
    num: 'Часть V',
    title: 'Биполярные транзисторы (BJT)',
    subtitle: 'Структура NPN/PNP, 4 режима, схемы ОБ/ОЭ/ОК, все ВАХ, h-параметры, нагрузочная прямая и эффект Эрли',
    topicId: 'bjt',
    sections: [
      {
        id: 'p5-structure-physics',
        title: '5.1. Устройство, электроды (E, B, C) и физика работы',
        html: `
          <p><strong>Биполярный транзистор (БТ)</strong> — прибор с <strong>двумя p–n-переходами</strong> (<code>n–p–n</code> или <code>p–n–p</code>) и тремя электродами: <strong>эмиттер (Э, E)</strong>, <strong>база (Б, B)</strong> и <strong>коллектор (К, C)</strong>. Называется <em>биполярным</em>, так как ток переносят и электроны, и дырки.</p>
          <p>На УГО стрелка всегда стоит на <strong>эмиттере</strong> (показывает направление <code>p → n</code>): у <strong>NPN</strong> — <em>наружу</em> (от базы), у <strong>PNP</strong> — <em>внутрь</em> (к базе).</p>

          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="struct_bjt_pnp" data-caption="Структура p–n–p транзистора: три области и два p–n-перехода"></div>
            <div class="th-diagram-card" data-diagram="opt_sym_npn" data-caption="УГО n–p–n (стрелка наружу)"></div>
            <div class="th-diagram-card" data-diagram="opt_sym_pnp" data-caption="УГО p–n–p (стрелка внутрь)"></div>
          </div>

          <h4>Почему три области сделаны разными?</h4>
          <ul>
            <li><strong>Эмиттер (E):</strong> <strong>сильно легирован</strong> — массово инжектирует носители в базу.</li>
            <li><strong>База (B):</strong> <strong>очень тонкая и слабо легированная</strong> — 98–99% носителей пролетают её насквозь к коллектору, не успев рекомбинировать (поэтому <code>I_б ≪ I_к</code>).</li>
            <li><strong>Коллектор (C):</strong> умеренно легирован, но <strong>наибольшая площадь</strong> — собирает носители (экстракция) и рассеивает основное тепло <code>P_к = U_кэ · I_к</code>.</li>
          </ul>

          <div class="th-formula">
            <div class="th-formula-eq">I_э = I_б + I_к &nbsp;|&nbsp; α = I_к / I_э (&lt; 1) &nbsp;|&nbsp; β = I_к / I_б = α / (1 − α) &nbsp;|&nbsp; h₂₁К = β + 1</div>
            <div class="th-formula-desc">
              В активном режиме малый ток базы <code>I_б</code> линейно управляет большим током коллектора <code>I_к = β · I_б</code> (обычно <code>β = 20…500</code>, <code>α = 0,95…0,998</code>).
            </div>
          </div>
        `
      },
      {
        id: 'p5-modes',
        title: '5.2. Четыре режима работы биполярного транзистора',
        html: `
          <p>Режим однозначно задаётся полярностью смещения <strong>эмиттерного (Б–Э)</strong> и <strong>коллекторного (Б–К)</strong> переходов:</p>
          <table class="th-table">
            <thead>
              <tr><th>Режим</th><th>Переход Б–Э</th><th>Переход Б–К</th><th>Что происходит и где применяется</th></tr>
            </thead>
            <tbody>
              <tr class="th-row-accent">
                <td><strong>Активный</strong></td><td><strong>Прямое</strong></td><td><strong>Обратное</strong></td><td>Идёт инжекция в базу + экстракция в коллектор: <code>I_к = β · I_б</code>. <strong>Усилитель</strong>.</td>
              </tr>
              <tr>
                <td><strong>Отсечка</strong></td><td><strong>Обратное</strong> (или 0)</td><td><strong>Обратное</strong></td><td>Инжекции нет, оба перехода закрыты, <code>I_к ≈ I_кэ0 ≈ 0</code>, <code>U_кэ ≈ E_к</code>. <strong>Ключ OFF</strong>.</td>
              </tr>
              <tr>
                <td><strong>Насыщение</strong></td><td><strong>Прямое</strong></td><td><strong>Прямое</strong></td><td>Оба перехода открыты, <code>U_кэ.нас ≈ 0,2 В</code>, <code>I_к &lt; β·I_б</code> (ограничен цепью). <strong>Ключ ON</strong>.</td>
              </tr>
              <tr>
                <td><strong>Инверсный</strong></td><td><strong>Обратное</strong></td><td><strong>Прямое</strong></td><td>Эмиттер и коллектор поменялись ролями; <code>β_инв ≈ 0,5–5</code> (слабое усиление).</td>
              </tr>
            </tbody>
          </table>

          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="bjt_mode_sat" data-caption="Насыщение: оба перехода открыты (прямое смещение)"></div>
            <div class="th-diagram-card" data-diagram="bjt_mode_inv" data-caption="Инверсный режим: Б–К открыт, Б–Э закрыт"></div>
          </div>
        `
      },
      {
        id: 'p5-schemes',
        title: '5.3. Схемы включения ОБ, ОЭ, ОК и все их ВАХ',
        html: `
          <p><strong>Правило «Электрод–Общий» (как за 2 секунды назвать вход, выход и оси ВАХ):</strong> общий электрод указан в названии схемы и стоит <em>второй буквой</em> в обоих напряжениях. Из оставшихся двух электродов <strong>База</strong> всегда вход, <strong>Коллектор</strong> — выход, а <strong>Эмиттер</strong> занимает оставшуюся роль.</p>

          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="bjt_ce" data-caption="Схема ОЭ: вход Б–Э, выход К–Э"></div>
            <div class="th-diagram-card" data-diagram="bjt_cc" data-caption="Схема ОК (эмиттерный повторитель): вход Б–К, выход Э–К"></div>
          </div>

          <table class="th-table">
            <thead>
              <tr><th>Параметр</th><th>Общая база (ОБ)</th><th>Общий эмиттер (ОЭ)</th><th>Общий коллектор (ОК)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Вход / Выход</strong></td><td>Э–Б / К–Б</td><td>Б–Э / К–Э</td><td>Б–К / Э–К</td></tr>
              <tr class="th-row-accent"><td><strong>Ток <code>h₂₁</code> (<code>K_I</code>)</strong></td><td><code>α ≈ 0,95…0,99</code> (&lt; 1)</td><td><code>β ≈ 20…500</code></td><td><strong><code>β + 1</code> (максимум!)</strong></td></tr>
              <tr><td><strong>Напряжение <code>K_U</code></strong></td><td>Большое</td><td>Большое</td><td><strong>≈ 1</strong> (повторитель!)</td></tr>
              <tr><td><strong>Мощность <code>K_P</code></strong></td><td>Среднее</td><td><strong>Наибольшее</strong> (I и U)</td><td>Среднее</td></tr>
              <tr class="th-row-accent"><td><strong>Входное <code>R_вх</code> (<code>h₁₁</code>)</strong></td><td><strong>Очень малое</strong> (десятки Ом)</td><td>Среднее (сотни Ом–кОм)</td><td><strong>Большое</strong> (десятки–сотни кОм)</td></tr>
              <tr><td><strong>Выходное <code>R_вых</code></strong></td><td><strong>Очень большое</strong> (МОм)</td><td>Большое (десятки кОм)</td><td><strong>Очень малое</strong> (десятки Ом)</td></tr>
              <tr><td><strong>Сдвиг фазы</strong></td><td>0°</td><td><strong>180° (инверсия!)</strong></td><td>0°</td></tr>
              <tr><td><strong>Применение</strong></td><td>ВЧ/СВЧ (без эффекта Миллера)</td><td>Универсальный усилитель</td><td>Буфер, согласование нагрузки</td></tr>
            </tbody>
          </table>

          <h4>Интуиция без зубрёжки (на примере <code>I_б = 1 мА</code>, <code>I_к = 100 мА</code>, <code>I_э = 101 мА</code>)</h4>
          <div class="th-diagram-single" data-diagram="bjt_configs_intuition" data-caption="Один транзистор (β = 100), но разные вход и выход → сразу видно порядок h₂₁: ОБ < ОЭ < ОК"></div>
          <ul>
            <li><strong>Порядок <code>h₂₁</code> и <code>h₁₁</code> (билет Q8, Q13, Q16):</strong> оба растут строго в порядке <strong>ОБ &lt; ОЭ &lt; ОК</strong>! В ОБ вход качает огромный ток <code>I_э</code> → <code>R_вх</code> минимально и <code>h₂₁ = 100/101 &lt; 1</code>. В ОК выход снимается с эмиттера → <code>h₂₁ = 101/1 = β+1</code> (50–350, но НЕ 1!), а резистор <code>R_э</code> со стороны базы кажется в <code>(β+1)</code> раз больше → огромное <code>R_вх</code>.</li>
            <li><strong>Почему <code>R_вых</code> малое только в ОК:</strong> в ОБ и ОЭ выход на закрытом коллекторе (источник тока → огромное <code>R_вых</code>). В ОК выход на эмиттере: просадка <code>U_э</code> тут же увеличивает <code>U_бэ</code> и приоткрывает транзистор (100% ООС по напряжению → жёсткий источник напряжения с малым <code>R_вых</code> и <code>K_U ≈ 1</code>).</li>
            <li><strong>Почему фазу переворачивает только ОЭ:</strong> <code>U_вх ↑ → I_б ↑ → I_к ↑ → U_к = E_к − I_к·R_к ↓</code>. В ОК и ОБ рост входа тянет выход вверх (0°).</li>
          </ul>

          <h4>Входные и выходные ВАХ БТ для всех трёх схем (ОЭ, ОБ и ОК)</h4>
          <div class="th-diagram-single" data-diagram="bjt_ce_input_output" data-caption="Схема ОЭ: входные I_б(U_бэ) и выходные I_к(U_кэ) с областями работы, нагрузочной прямой и гиперболой P_к.max"></div>
          <div class="th-diagram-single" data-diagram="bjt_cb_input_output" data-caption="Схема ОБ: входные I_э(U_бэ) и выходные I_к(U_кб) (область насыщения при U_кб < 0)"></div>
          <div class="th-diagram-single" data-diagram="bjt_cc_input_output" data-caption="Схема ОК: входные I_б(U_бк) с сильным сдвигом по U_эк (h₁₂К ≈ 1) и выходные I_э(U_эк)"></div>
        `
      },
      {
        id: 'p5-hparams-loadline',
        title: '5.4. h-параметры, прямая передача / ОС, нагрузочная прямая и эффекты',
        html: `
          <div class="th-formula">
            <div class="th-formula-eq">Δu₁ = h₁₁·Δi₁ + h₁₂·Δu₂ &nbsp;&nbsp;|&nbsp;&nbsp; Δi₂ = h₂₁·Δi₁ + h₂₂·Δu₂</div>
            <div class="th-formula-desc">
              Малосигнальная система для малых приращений около рабочей точки <code>Q</code>. <strong>Правило константы:</strong> вторая цифра индекса <strong>1</strong> (<code>h₁₁, h₂₁</code>) → <strong><code>U_вых = const</code></strong>; вторая цифра <strong>2</strong> (<code>h₁₂, h₂₂</code>) → <strong><code>I_вх = const</code></strong>!
            </div>
          </div>

          <table class="th-table">
            <thead><tr><th>Параметр</th><th>Общая формула</th><th>Для ОЭ (с константой)</th><th>Смысл</th><th>Единица</th></tr></thead>
            <tbody>
              <tr><td><strong>h₁₁</strong></td><td><code>ΔU_вх / ΔI_вх</code></td><td><code>ΔU_бэ / ΔI_б</code> (<code>U_кэ = const</code>)</td><td>Входное сопротивление</td><td><strong>Ом (кОм)</strong></td></tr>
              <tr><td><strong>h₁₂</strong></td><td><code>ΔU_вх / ΔU_вых</code></td><td><code>ΔU_бэ / ΔU_кэ</code> (<code>I_б = const</code>)</td><td>Обратная связь по U (Эрли)</td><td><strong>Безразм.</strong></td></tr>
              <tr class="th-row-accent"><td><strong>h₂₁ (β)</strong></td><td><code>ΔI_вых / ΔI_вх</code></td><td><code>ΔI_к / ΔI_б</code> (<code>U_кэ = const</code>)</td><td>Усиление тока</td><td><strong>Безразм.</strong></td></tr>
              <tr><td><strong>h₂₂</strong></td><td><code>ΔI_вых / ΔU_вых</code></td><td><code>ΔI_к / ΔU_кэ</code> (<code>I_б = const</code>)</td><td>Выходная проводимость</td><td><strong>См (мкСм)</strong></td></tr>
            </tbody>
          </table>

          <h4>Графики прямой передачи тока и обратной связи по напряжению (ОЭ)</h4>
          <div class="th-diagram-single" data-diagram="bjt_transfer_feedback" data-caption="Слева: прямая передача тока I_к(I_б) при U_кэ = const (наклон = h₂₁Э). Справа: обратная связь U_бэ(U_кэ) при I_б = const (наклон = h₁₂Э)"></div>

          <div class="th-diagram-single" data-diagram="bjt_loadline_classes" data-caption="Слева: нагрузочная прямая и точки классов A, AB, B, C. Справа: графический расчёт h₂₁Э по выходным ВАХ (билет Q9)"></div>

          <h4>Ключевые эффекты и неидеальности БТ</h4>
          <ul>
            <li><strong>Нагрузочная прямая:</strong> <code>I_к = (E_к − U_кэ) / R_к</code>. Опорные точки: <code>(E_к; 0)</code> и <code>(0; E_к / R_к)</code>.</li>
            <li><strong>Тепловой разбег и стабилизация:</strong> при нагреве <code>I_кбо</code> и <code>β</code> растут → растёт <code>I_к</code> → ещё сильнее нагрев. Стабилизируют делителем на базе + резистором <code>R_э</code> в эмиттере (ООС по току).</li>
            <li><strong>Эффект Эрли:</strong> рост <code>U_кэ</code> расширяет коллекторный слой в базу → база сужается → <code>I_к</code> слегка растёт (наклон выходных ВАХ, конечное <code>r_о = 1 / h₂₂Э</code>).</li>
            <li><strong>Эффект Миллера:</strong> в схеме ОЭ из-за инверсии фазы проходная ёмкость <code>C_кб</code> со стороны входа «увеличивается» в <code>(1 + |K_U|)</code> раз — ограничивает работу на ВЧ (в ОБ этого эффекта нет).</li>
            <li><strong>Ускорение ключа:</strong> глубокое насыщение тормозит выключение из-за рассасывания заряда в базе → ставят диод Шоттки между Б и К или ускоряющий RC-конденсатор.</li>
            <li><strong>SOA (безопасная область):</strong> ограничена <code>I_к.max</code>, <code>U_кэ.max</code> и гиперболой <code>P_к.max = I_к · U_кэ</code>.</li>
          </ul>

          <div class="th-callout th-callout-exam">
            <strong>Главное к зачёту (Часть V):</strong>
            <ul>
              <li>У БТ <strong>2 p–n-перехода</strong>; электроды — <strong>E, B, C</strong>. Стрелка на эмиттере: наружу = NPN, внутрь = PNP.</li>
              <li>Порядок возрастания <strong>и <code>h₂₁</code>, и <code>h₁₁</code></strong> одинаков: <strong>ОБ &lt; ОЭ &lt; ОК</strong>.</li>
              <li>При графическом расчёте <code>h₂₁</code> обязательно переводите <code>I_к</code> (мА) и <code>I_б</code> (мкА) в <strong>одинаковые единицы</strong>!</li>
            </ul>
          </div>
        `
      }
    ]
  },

  // =========================================================================
  // ЧАСТЬ VI. ПОЛЕВЫЕ ТРАНЗИСТОРЫ (FET / JFET / MOSFET)
  // =========================================================================
  {
    id: 'part-6',
    num: 'Часть VI',
    title: 'Полевые транзисторы (JFET и MOSFET)',
    subtitle: 'Униполярный принцип, УГО и стрелки, JFET vs МДП, режимы работы, y-параметры и схемы ОИ/ОС/ОЗ',
    topicId: 'fet_thyristors',
    sections: [
      {
        id: 'p6-intro-jfet',
        title: '6.1. Принцип работы, стрелки УГО и JFET (с управляющим p–n-переходом)',
        html: `
          <p><strong>Полевой транзистор (ПТ, FET)</strong> — <strong>униполярный</strong> прибор: ток в канале создают только <strong>основные носители</strong>, а управляет им <strong>электрическое поле</strong> (напряжение на затворе), а не ток.</p>
          <ul>
            <li><strong>Электроды (аналогия 1-в-1 с БТ):</strong> <strong>Затвор (З, G) ↔ База</strong>; <strong>Сток (С, D) ↔ Коллектор</strong>; <strong>Исток (И, S) ↔ Эмиттер</strong>.</li>
            <li><strong>Главный плюс перед БТ:</strong> огромное входное сопротивление — <code>10⁶–10⁹ Ом</code> у JFET и <code>10¹²–10¹⁵ Ом</code> у MOSFET (почти нулевой ток управления!).</li>
            <li><strong>Правило стрелки для ВСЕХ ПТ (и JFET, и MOSFET):</strong> стрелка <strong>ВНУТРЬ (к каналу) = n-канал</strong>; <strong>НАРУЖУ (от канала) = p-канал</strong> <em>(наоборот по сравнению с БТ!)</em>.</li>
            <li><strong>Сколько p–n-переходов:</strong> у <strong>JFET — 1</strong> управляющий p–n-переход; у <strong>MOSFET — 0</strong> на затворе (там диэлектрик SiO₂) и 2 конструктивных перехода «исток/сток — подложка».</li>
          </ul>

          <h4>JFET (ПТ с управляющим p–n-переходом)</h4>
          <p>При <code>U_зи = 0</code> обеднённый слой минимален → <strong>канал максимально широк</strong>, течёт максимальный ток <code>I_с.нач</code>. При подаче запирающего напряжения (минус для n-канала) переход расширяется и при <code>U_зи = U_зи.отс</code> полностью перекрывает канал (<code>I_с = 0</code>). Работает <strong>только в режиме обеднения</strong> (<code>U_зи ≤ 0</code>)!</p>

          <div class="th-formula">
            <div class="th-formula-eq">I_с = I_с.нач · ( 1 − U_зи / U_зи.отс )² &nbsp;&nbsp;(уравнение Шокли для JFET)</div>
            <div class="th-formula-desc">
              Справедливо в пологой области насыщения (<code>|U_си| ≥ |U_зи − U_зи.отс|</code>). Ток стока JFET определяется <strong>основными носителями</strong>!
            </div>
          </div>

          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="struct_jfet" data-caption="Структура JFET (1 управляющий p–n-переход)"></div>
            <div class="th-diagram-card" data-diagram="opt_sym_jfet_n" data-caption="УГО n-канального JFET (стрелка ВНУТРЬ к каналу)"></div>
          </div>

          <div class="th-diagram-single" data-diagram="jfet_transfer_output" data-caption="Передаточная I_с(U_зи) и выходная I_с(U_си) характеристики JFET (n-канал) с точками U_зи.отс и I_с.нач"></div>
        `
      },
      {
        id: 'p6-mosfet',
        title: '6.2. МДП-транзисторы (MOSFET): индуцированный и встроенный канал',
        html: `
          <p>В <strong>MOSFET (МДП)</strong> затвор изолирован от канала тонким диэлектриком <code>SiO₂</code>, поэтому ему не страшно напряжение любой полярности:</p>
          <ul>
            <li><strong>С индуцированным каналом (обогащённый):</strong> при <code>U_зи = 0</code> канала <strong>нет</strong> (<code>I_с = 0</code>, УГО — <strong>пунктир</strong> из 3 штрихов). Канал появляется и проводимость растёт только при <code>U_зи &gt; U_пор</code> (для n-канала).</li>
            <li><strong>Со встроенным каналом (обеднённый):</strong> канал есть уже при <code>U_зи = 0</code> (<code>I_с = I_с.нач &gt; 0</code>, УГО — <strong>сплошная</strong> линия). В отличие от JFET, его график <strong>пересекает ось <code>I_с</code> и уходит вправо</strong> (<code>U_зи &gt; 0</code>) → работает <strong>и в обеднении, и в обогащении</strong>!</li>
          </ul>

          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="struct_mos_ind" data-caption="Структура MOSFET с индуцированным каналом (закрыт при U_зи = 0)"></div>
            <div class="th-diagram-card" data-diagram="struct_mos_dep" data-caption="Структура MOSFET со встроенным каналом (открыт при U_зи = 0)"></div>
          </div>

          <div class="th-diagram-single" data-diagram="fet_all_transfer_compare" data-caption="Как за 1 секунду отличить 3 типа ПТ по передаточному графику I_с(U_зи)"></div>
          <div class="th-diagram-single" data-diagram="mosfet_regions" data-caption="Области работы MOSFET: отсечка, крутая (омическая = ключ ON) и пологая (насыщение = усилитель)"></div>

          <div class="th-callout th-callout-warn">
            <strong>Две главные ловушки по MOSFET:</strong>
            <ol>
              <li><strong>Насыщение MOSFET ≠ насыщение BJT!</strong> У MOSFET <strong>ключ ON</strong> работает в <strong>крутой (омической/линейной) области</strong> (<code>R_DS(on)</code>), а <strong>пологая область (насыщения)</strong> — это режим <strong>усилителя</strong>.</li>
              <li><strong><code>U_пор</code> (<code>V_TH</code>) — это только начало приоткрытия</strong> (микроамперы); полное открытие с минимальным <code>R_DS(on)</code> достигается при <code>U_зи = 4,5–10 В</code>.</li>
            </ol>
          </div>
        `
      },
      {
        id: 'p6-yparams-switch',
        title: '6.3. y-параметры, схемы ОИ/ОС/ОЗ и MOSFET как ключ',
        html: `
          <p>Из-за нулевого тока затвора для ПТ используют <strong>систему y-параметров (проводимостей)</strong> — все измеряются в <strong>сименсах (См = А/В)</strong>:</p>
          <table class="th-table">
            <thead><tr><th>Параметр</th><th>Общий вид</th><th>Для ОИ (с константой)</th><th>Смысл</th></tr></thead>
            <tbody>
              <tr><td><strong>y₁₁</strong></td><td><code>ΔI_вх / ΔU_вх</code> (<code>U_вых = const</code>)</td><td><code>ΔI_з / ΔU_зи</code> (<code>U_си = const</code>)</td><td>Входная проводимость (у ПТ ≈ 0)</td></tr>
              <tr><td><strong>y₁₂</strong></td><td><code>ΔI_вх / ΔU_вых</code> (<code>U_вх = const</code>)</td><td><code>ΔI_з / ΔU_си</code> (<code>U_зи = const</code>)</td><td>Обратная связь (у ПТ на НЧ ≈ 0)</td></tr>
              <tr class="th-row-accent"><td><strong>y₂₁ (S)</strong></td><td><code>ΔI_вых / ΔU_вх</code> (<code>U_вых = const</code>)</td><td><code>ΔI_с / ΔU_зи</code> (<code>U_си = const</code>)</td><td><strong>Крутизна S</strong> (мА/В = мСм) — главный параметр!</td></tr>
              <tr class="th-row-accent"><td><strong>y₂₂</strong></td><td><code>ΔI_вых / ΔU_вых</code> (<code>U_вх = const</code>)</td><td><code>ΔI_с / ΔU_си</code> (<code>U_зи = const</code>)</td><td><strong>Выходная проводимость</strong> (<code>1/R_i</code>) — НЕ входная!</td></tr>
            </tbody>
          </table>

          <h4>Схемы включения ПТ (полная аналогия с ОЭ, ОК, ОБ)</h4>
          <table class="th-table">
            <thead><tr><th>Схема ПТ</th><th>Аналог БТ</th><th>Вход → Выход</th><th>K_U и фаза</th><th>R_вх / R_вых и роль</th></tr></thead>
            <tbody>
              <tr class="th-row-accent"><td><strong>ОИ</strong> (общий исток)</td><td>ОЭ</td><td>Затвор → Сток</td><td>Большое, <strong>180°</strong></td><td>Огромное / Большое → основной усилитель</td></tr>
              <tr><td><strong>ОС</strong> (общий сток)</td><td>ОК</td><td>Затвор → Исток</td><td><strong>≈ 1</strong>, 0°</td><td>Макс. / <strong>Малое (≈1/S)</strong> → буфер-повторитель</td></tr>
              <tr><td><strong>ОЗ</strong> (общий затвор)</td><td>ОБ</td><td><strong>Исток</strong> → Сток</td><td>Большое, 0°</td><td><strong>Малое (≈1/S)</strong> / Очень большое → ВЧ/СВЧ</td></tr>
            </tbody>
          </table>

          <p><strong>Силовой MOSFET в ключе (ШИМ):</strong> статические потери <code>P_cond = I_D² · R_DS(on)</code>; динамические зависят от частоты и заряда затвора <code>Q_g</code>. Встроенный <strong>body-диод</strong> (исток → сток в n-канальном) проводит обратный ток.</p>

          <div class="th-callout th-callout-exam">
            <strong>Главное к зачёту (Часть VI):</strong>
            <ul>
              <li>Стрелка ПТ <strong>внутрь = n-канал</strong>, наружу = p-канал; пунктир = индуцированный, сплошная = встроенный.</li>
              <li>Кривая JFET <strong>обрывается на <code>U_зи = 0</code></strong> (только обеднение); МДП со встроенным каналом <strong>уходит вправо</strong> (обеднение + обогащение).</li>
              <li><code>y₂₂</code> — строго <strong>выходная проводимость</strong>; вход схемы ОЗ — <strong>исток</strong>; ток стока JFET создают <strong>основные</strong> носители.</li>
            </ul>
          </div>
        `
      }
    ]
  },

  // =========================================================================
  // ЧАСТЬ VII. УСИЛИТЕЛИ, КЛАССЫ УСИЛЕНИЯ И ОУ
  // =========================================================================
  {
    id: 'part-7',
    num: 'Часть VII',
    title: 'Усилители, классы усиления (A, AB, B, C, D) и ОУ',
    subtitle: 'Угол отсечки, точки Q на нагрузочной прямой, классы A/AB/B/C/D и идеальный/реальный ОУ',
    topicId: 'bjt_circuits',
    sections: [
      {
        id: 'p7-classes',
        title: '7.1. Классы усиления A, AB, B, C, D: режим, КПД и искажения',
        html: `
          <p><strong>Класс усиления</strong> задаётся положением <strong>точки покоя Q</strong> на нагрузочной прямой и <strong>углом отсечки <code>θ</code></strong> (половиной угла проводимости). Чем меньше транзистор проводит в линейном режиме, тем <strong>выше КПД</strong>, но сильнее искажения формы тока.</p>

          <div class="th-diagram-single" data-diagram="amp_classes_waveforms" data-caption="Форма тока i_к(t) в линейных классах A, AB, B, C и ключевого ШИМ-сигнала в классе D"></div>

          <table class="th-table">
            <thead>
              <tr><th>Класс</th><th>Угол θ</th><th>Точка Q на нагрузочной прямой</th><th>Макс. КПД</th><th>Плюсы, минусы и применение</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>A</strong></td><td><code>180°</code> (весь период)</td><td><strong>Середина</strong> активного участка (точка 2–3)</td><td>25% (R_к) / 50% (тр-р)</td><td>Минимум искажений, но постоянный ток покоя и сильный нагрев. Малосигнальные каскады, Hi-Fi.</td>
              </tr>
              <tr>
                <td><strong>AB</strong></td><td><code>90° &lt; θ &lt; 180°</code></td><td><strong>Чуть выше отсечки</strong> (между 1 и 2)</td><td>~50–70%</td><td>Малый ток покоя <strong>убирает «ступеньку»</strong> → стандарт для аналоговых УМЗЧ.</td>
              </tr>
              <tr class="th-row-accent">
                <td><strong>B</strong></td><td><code>90°</code> (полпериода)</td><td><strong>Ровно на отсечке</strong> (<code>I_б = 0</code>, <strong>точка 1</strong>!)</td><td><strong>78,5%</strong> (π/4)</td><td>Двухтактный (NPN+PNP), нулевой ток покоя, но есть <strong>искажения «ступенька»</strong> из-за порога ±0,7 В.</td>
              </tr>
              <tr>
                <td><strong>C</strong></td><td><code>&lt; 90°</code> (импульсы)</td><td><strong>Глубокая отсечка</strong> (ниже точки 1)</td><td>85–90%</td><td>Сильные искажения → работает только с <strong>резонансным LC-контуром</strong> в ВЧ-передатчиках.</td>
              </tr>
              <tr class="th-row-accent">
                <td><strong>D</strong></td><td>Ключевой (ШИМ)</td><td>Мгновенные переключения <strong>OFF ↔ ON</strong></td><td><strong>90–95%+</strong></td><td>Почти не греется (MOSFET-ключи + выходной <strong>LC-ФНЧ</strong>). Смартфоны, сабвуферы, современные УМЗЧ.</td>
              </tr>
            </tbody>
          </table>

          <div class="th-diagram-single" data-diagram="amp_classes_transfer" data-caption="Положение точки покоя Q для классов A, AB, B, C на передаточной характеристике и форма тока I_к(t)"></div>

          <div class="th-callout th-callout-tip">
            <strong>Шпаргалка по вопросу №10 билета (точки 1–5 на нагрузочной прямой):</strong> <strong>точка 1</strong> (на линии <code>I_б = 0</code>) = <strong>класс B</strong>; чуть выше 1 = <strong>AB</strong>; центр прямой (2–3) = <strong>класс A</strong>; ниже 1 = <strong>класс C</strong>; точки 4–5 у оси <code>I_к</code> = <strong>насыщение</strong>.
          </div>
        `
      },
      {
        id: 'p7-opamp',
        title: '7.2. Операционный усилитель (ОУ): идеальный vs реальный (билет Q7)',
        html: `
          <p><strong>Операционный усилитель (ОУ)</strong> — интегральный дифференциальный усилитель постоянного тока с огромным усилением <code>U_вых = K_U · (U₊ − U₋)</code>, работающий в схемах с отрицательной обратной связью (ООС).</p>

          <div class="th-diagram-single" data-diagram="opamp_transfer_bode" data-caption="Передаточная характеристика ОУ U_вых(U_д) с уровнями насыщения ±U_нас и АЧХ ОУ (диаграмма Боде с ООС и без ООС)"></div>

          <table class="th-table">
            <thead><tr><th>Параметр ОУ</th><th>Идеальный ОУ (наизусть!)</th><th>Реальный ОУ (LM358, TL071)</th></tr></thead>
            <tbody>
              <tr class="th-row-accent"><td><strong>Собственное усиление <code>K_U</code></strong></td><td><strong><code>K_U → ∞</code></strong></td><td>10⁴ … 10⁶ (80–120 дБ)</td></tr>
              <tr class="th-row-accent"><td><strong>Входное сопротивление <code>R_вх</code></strong></td><td><strong><code>R_вх → ∞</code></strong> (входные токи = 0)</td><td>10⁵ … 10¹² Ом</td></tr>
              <tr class="th-row-accent"><td><strong>Выходное сопротивление <code>R_вых</code></strong></td><td><strong><code>R_вых → 0</code></strong></td><td>10 … 100 Ом</td></tr>
              <tr><td><strong>Полоса пропускания <code>Δf</code></strong></td><td><strong><code>0 … ∞</code></strong></td><td>Единицы–десятки МГц (GBW)</td></tr>
              <tr><td><strong>Смещение нуля <code>U_см</code></strong></td><td><strong><code>U_см = 0</code></strong></td><td>0,1 … 5 мВ</td></tr>
            </tbody>
          </table>

          <div class="th-callout th-callout-exam">
            <strong>Главное к зачёту (Часть VII):</strong>
            <ul>
              <li>В билете Q7 для идеального ОУ выбирай <strong><code>K_U → ∞</code></strong> и <strong><code>R_вых → 0</code></strong> (ловушки: <code>R_вх → 0</code>, полоса «0…100 МГц» и ненулевое <code>U_см</code> — неверны!).</li>
              <li>ООС снижает усиление до заданного резисторами, но резко <strong>расширяет полосу пропускания</strong> (<code>K_U · f = f₁ = const</code>).</li>
            </ul>
          </div>
        `
      }
    ]
  },

  // =========================================================================
  // ЧАСТЬ VIII. ТИРИСТОРЫ, IGBT И ОПТОЭЛЕКТРОНИКА
  // =========================================================================
  {
    id: 'part-8',
    num: 'Часть VIII',
    title: 'Тиристоры, IGBT и оптоэлектроника',
    subtitle: 'PNPN-структура, динистор, тринистор (SCR), ток удержания, симистор (Triac), IGBT и светодиоды',
    topicId: 'fet_thyristors',
    sections: [
      {
        id: 'p8-thyristors',
        title: '8.1. Тиристоры (SCR / Triac), IGBT и оптоэлектроника',
        html: `
          <p><strong>Тиристор</strong> — четырёхслойный прибор <strong>p–n–p–n</strong> (<strong>3 p–n-перехода</strong>), эквивалентный паре транзисторов с положительной обратной связью. Имеет два устойчивых состояния: закрытое и открытое (S-образная ВАХ).</p>
          <ul>
            <li><strong>Динистор (2 вывода: А, К):</strong> открывается при достижении напряжения переключения <code>U_вкл</code>.</li>
            <li><strong>Тринистор / SCR (3 вывода: А, К, УЭ):</strong> короткий импульс тока на управляющий электрод (УЭ) резко снижает <code>U_вкл</code> и «защёлкивает» прибор открытым.</li>
            <li><strong>Как выключить тиристор:</strong> снятие сигнала с УЭ его <strong>НЕ закрывает!</strong> Он закроется, только когда анодный ток упадёт ниже <strong>тока удержания <code>I_уд</code></strong> (в сети переменного тока — сам при переходе через ноль).</li>
            <li><strong>Симистор (Triac):</strong> симметричный тиристор (проводит ток в обоих направлениях → диммеры, регуляторы переменного тока).</li>
          </ul>

          <div class="th-diagram-single" data-diagram="thyristor_vax_full" data-caption="Полная S-образная ВАХ тиристора: напряжение включения U_вкл, влияние тока управления I_у и ток удержания I_уд"></div>

          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="opt_sym_thyristor" data-caption="УГО тринистора (SCR)"></div>
            <div class="th-diagram-card" data-diagram="opt_sym_triac" data-caption="УГО симистора (Triac)"></div>
            <div class="th-diagram-card" data-diagram="sym_led" data-caption="УГО светодиода (стрелки наружу = излучает свет)"></div>
          </div>

          <h4>IGBT (биполярный транзистор с изолированным затвором)</h4>
          <p>Гибрид MOSFET и BJT: на входе — <strong>изолированный затвор MOSFET</strong> (управление напряжением, <code>I_з ≈ 0</code>), на выходе — <strong>силовой биполярный канал</strong> (малые потери при огромных токах и напряжениях 600–6500 В). Медленнее MOSFET (до 20–50 кГц), но незаменим в инверторах и электроприводах.</p>

          <div class="th-callout th-callout-exam">
            <strong>Главное к зачёту (Часть VIII):</strong>
            <ul>
              <li>Тиристор имеет <strong>4 слоя (p–n–p–n)</strong> и <strong>3 p–n-перехода</strong>; закрывается только при <strong><code>I_а &lt; I_уд</code></strong>.</li>
              <li>Стрелочки рядом с элементом: <strong>наружу</strong> = излучает (светодиод), <strong>внутрь</strong> = принимает свет (фотодиод).</li>
            </ul>
          </div>
        `
      }
    ]
  }
);

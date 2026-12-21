// Часть I–IV: Физика полупроводников, p–n-переход, диоды и ГОСТ-маркировка, выпрямители
window.EP_THEORY_PARTS = window.EP_THEORY_PARTS || [];

window.EP_THEORY_PARTS.push(
  // =========================================================================
  // ЧАСТЬ I. ОСНОВЫ ФИЗИКИ ПОЛУПРОВОДНИКОВ И ИСТОРИЯ ЭП
  // =========================================================================
  {
    id: 'part-1',
    num: 'Часть I',
    title: 'Основы физики полупроводников',
    subtitle: 'Материалы, зонная теория, уровень Ферми, легирование, дрейф/диффузия, сравнение Ge/Si/GaAs и хронология ЭП',
    topicId: 'semiconductors',
    sections: [
      {
        id: 'p1-base',
        title: '1.1. Классификация материалов, база и история ЭП',
        html: `
          <p><strong>Полупроводники</strong> — кристаллические вещества (в электронике — <strong>монокристаллы</strong> с ковалентными связями), занимающие промежуточное место между металлами и диэлектриками по удельному сопротивлению <code>ρ</code> и проводимости <code>σ = 1/ρ</code>.</p>
          <p>Их главное свойство — <strong>сильная управляемость проводимости</strong>: она резко меняется от примесей (легирования), температуры, света и электрического поля. Однородные полупроводники (без p–n-переходов) используют как <strong>резисторы</strong> (термо-, фото-, тензорезисторы, варисторы).</p>

          <div class="th-formula">
            <div class="th-formula-eq">I = U / R &nbsp;|&nbsp; R = ρ · (l / S) &nbsp;|&nbsp; σ = 1 / ρ &nbsp;|&nbsp; P = U · I = I² · R</div>
            <div class="th-formula-desc">
              <strong>I</strong> [А] — ток; <strong>U</strong> [В] — напряжение; <strong>R</strong> [Ом] — сопротивление; <strong>ρ</strong> [Ом·см] — удельное сопротивление; <strong>σ</strong> [См/см] — удельная проводимость; <strong>P</strong> [Вт] — мощность.
            </div>
          </div>

          <table class="th-table">
            <thead>
              <tr><th>Класс материала</th><th>ρ, Ом·см</th><th>σ, См/см</th><th>Запрещённая зона ΔW</th><th>Примеры</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Проводники</strong></td><td>&lt; 10⁻⁴</td><td>&gt; 10⁴</td><td>0 эВ (зоны перекрыты)</td><td>Cu, Al, Ag, Au</td></tr>
              <tr class="th-row-accent"><td><strong>Полупроводники</strong></td><td><strong>10⁻⁴ … 10¹⁰</strong></td><td><strong>10⁴ … 10⁻¹⁰</strong></td><td><strong>0,1 … 3 эВ</strong> (Ge: 0,72; Si: 1,12; GaAs: 1,42)</td><td>Si, Ge, GaAs, Se, Te</td></tr>
              <tr><td><strong>Диэлектрики</strong></td><td>&gt; 10¹⁰</td><td>&lt; 10⁻¹⁰</td><td>&gt; 3–5 эВ</td><td>SiO₂, стекло, фарфор</td></tr>
            </tbody>
          </table>

          <div class="th-callout th-callout-warn">
            <strong>Частая ошибка в старых шпаргалках:</strong> <code>ρ &gt; 10¹⁰ Ом·см</code> — это <strong>диэлектрики</strong>, а не полупроводники! Верный диапазон полупроводников по учебнику Хандогина: <strong>10⁻⁴ … 10¹⁰ Ом·см</strong>.
          </div>

          <h4>Ключевые даты истории ЭП (встречаются в билетах)</h4>
          <table class="th-table">
            <thead><tr><th>Год</th><th>Событие</th><th>Изобретатель</th></tr></thead>
            <tbody>
              <tr class="th-row-accent"><td><strong>1904</strong></td><td><strong>Электровакуумный диод</strong> (кенотрон)</td><td>Дж. Флеминг</td></tr>
              <tr><td><strong>1906</strong></td><td>Электровакуумный триод (аудион)</td><td>Ли де Форест</td></tr>
              <tr><td><strong>1947 (объявл. 1948)</strong></td><td>Первый биполярный транзистор (Ge)</td><td>Бардин, Браттейн, Шокли</td></tr>
              <tr><td><strong>1958–1959</strong></td><td>Первые ИС и первый MOSFET</td><td>Килби, Нойс; Аталла, Кан</td></tr>
            </tbody>
          </table>
        `
      },
      {
        id: 'p1-bands',
        title: '1.2. Энергетические зоны и уровень Ферми',
        html: `
          <p>Энергетические зоны — это не места в пространстве, а <strong>разрешённые диапазоны энергий электрона</strong> в кристалле. Когда атомы сближаются в решётку, по принципу Паули их внешние (валентные) уровни расщепляются сильнее всего и образуют <strong>2 разрешённые зоны</strong>:</p>
          <ul>
            <li><strong>Валентная зона</strong> (нижняя, потолок <code>W_в</code>) — электроны связаны в ковалентных связях.</li>
            <li><strong>Зона проводимости</strong> (верхняя, дно <code>W_п</code>) — свободные электроны, создающие ток.</li>
            <li><strong>Запрещённая зона</strong> (ширина <code>ΔW = W_п − W_в</code>) — диапазон энергий, в котором в чистом кристалле электронов быть не может.</li>
          </ul>

          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="bands_compare" data-caption="Зонные диаграммы проводника, полупроводника и диэлектрика"></div>
            <div class="th-diagram-card" data-diagram="band_numbered" data-caption="Экзаменационная схема: 1 — валентная зона, 2 — зона проводимости, 3 — запрещённая зона ΔW"></div>
          </div>

          <div class="th-formula">
            <div class="th-formula-eq">F(W) = 1 / [ exp((W − W_F) / (k · T)) + 1 ] &nbsp;&nbsp;(Ферми–Дирак)</div>
            <div class="th-formula-desc">
              Вероятность заполнения уровня <code>W</code> электроном. <strong>W_F</strong> — <strong>уровень Ферми</strong> (условная энергия, где <code>F(W_F) = 0,5 = 50%</code>); <code>k = 8,62·10⁻⁵ эВ/К</code>; при <code>T = 300 К</code> тепловая энергия <code>kT ≈ 0,026 эВ</code>.
            </div>
          </div>

          <ul>
            <li><strong>Собственный ПП:</strong> <code>W_F</code> лежит <strong>ровно посередине</strong> запрещённой зоны.</li>
            <li><strong>n-тип (доноры):</strong> <code>W_Fn</code> смещён <strong>вверх</strong>, к зоне проводимости.</li>
            <li><strong>p-тип (акцепторы):</strong> <code>W_Fp</code> смещён <strong>вниз</strong>, к валентной зоне.</li>
            <li><strong>При сильном нагреве:</strong> тепловая генерация пар забивает примеси → <code>W_F</code> у любого ПП <strong>ползёт к середине ΔW</strong>.</li>
            <li><strong>Вырожденные vs невырожденные ПП:</strong> при сверхсильном легировании <code>W_F</code> заходит внутрь разрешённой зоны (<em>вырожденный</em> ПП — ведёт себя как металл, нужен для туннельного диода); в обычных (<em>невырожденных</em>) ПП <code>W_F</code> лежит внутри ΔW.</li>
          </ul>
        `
      },
      {
        id: 'p1-intrinsic-extrinsic',
        title: '1.3. Собственная и примесная проводимость, генерация и рекомбинация',
        html: `
          <p><strong>Собственный (чистый, i-тип) полупроводник:</strong> при <code>T = 0 К</code> свободных носителей нет (идеальный диэлектрик). При <code>T &gt; 0 К</code> тепло рвёт ковалентные связи:</p>
          <ul>
            <li><strong>Генерация</strong> — рождение пары <em>«свободный электрон e⁻ + дырка h⁺»</em> (электрон перепрыгивает через ΔW в зону проводимости).</li>
            <li><strong>Рекомбинация</strong> — исчезновение пары (электрон возвращается на место дырки, выделяя тепло или свет — принцип LED).</li>
            <li>В чистом ПП всегда <code>n_i = p_i</code>. При нагреве число пар растёт по экспоненте → <strong>сопротивление падает</strong> (отрицательный ТКС).</li>
          </ul>

          <h4>Примесная проводимость (легирование)</h4>
          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="bands_donor_acceptor" data-caption="Зонные диаграммы n-типа (доноры) и p-типа (акцепторы)"></div>
            <div class="th-diagram-card" data-diagram="band_acceptor" data-caption="Экзаменационная схема акцепторного полупроводника (W_а и W_Fp у валентной зоны)"></div>
          </div>

          <table class="th-table">
            <thead><tr><th>Свойство</th><th>n-тип (донорный)</th><th>p-тип (акцепторный)</th></tr></thead>
            <tbody>
              <tr><td><strong>Примесь к Si/Ge (IV гр.)</strong></td><td><strong>V группа (доноры):</strong> P, As, Sb</td><td><strong>III группа (акцепторы):</strong> B, Al, Ga, In</td></tr>
              <tr><td><strong>Что делает атом примеси</strong></td><td>Отдаёт 5-й электрон в зону проводимости → сам становится неподвижным ионом <strong>(+)</strong></td><td>Забирает электрон из валентной зоны (создаёт дырку) → становится ионом <strong>(−)</strong></td></tr>
              <tr><td><strong>Основные носители</strong></td><td>Электроны (<code>n_n ≈ N_D</code>)</td><td>Дырки (<code>p_p ≈ N_A</code>)</td></tr>
              <tr><td><strong>Неосновные носители</strong></td><td>Дырки (<code>p_n = n_i² / N_D</code>)</td><td>Электроны (<code>n_p = n_i² / N_A</code>)</td></tr>
              <tr class="th-row-accent"><td><strong>Откуда главные носители?</strong></td><td>Электроны переходят <strong>в основном с донорного уровня W_д</strong> (ΔW_д ≈ 0,01–0,05 эВ ≪ ΔW)</td><td>Дырки рождаются при захвате e⁻ на <strong>акцепторный уровень W_а</strong></td></tr>
            </tbody>
          </table>

          <div class="th-formula">
            <div class="th-formula-eq">n · p = n_i² &nbsp;&nbsp;(закон действующих масс)</div>
            <div class="th-formula-desc">
              В равновесии произведение концентраций электронов и дырок зависит только от материала и температуры (но не от примесей). Добавляя доноры, мы во столько же раз подавляем концентрацию дырок за счёт рекомбинации.
            </div>
          </div>
        `
      },
      {
        id: 'p1-drift-materials',
        title: '1.4. Дрейф, диффузия и сравнение Ge, Si, GaAs',
        html: `
          <ul>
            <li><strong>Дрейф (<code>I_др</code>)</strong> — направленное движение носителей под действием <strong>электрического поля <code>E</code></strong> (<code>v_др = μ · E</code>).</li>
            <li><strong>Диффузия (<code>I_диф</code>)</strong> — суммарный перенос носителей из зоны высокой концентрации в зону низкой из-за хаотического теплового движения.</li>
          </ul>
          <div class="th-formula">
            <div class="th-formula-eq">σ = q · (n·μ_n + p·μ_p) &nbsp;|&nbsp; D / μ = kT / q = φ_T ≈ 25,8 мВ (300 К)</div>
            <div class="th-formula-desc">
              Подвижность электронов почти всегда выше, чем у дырок (<code>μ_n &gt; μ_p</code>), поэтому n-канальные и NPN-приборы быстрее.
            </div>
          </div>

          <h4>Сравнение Ge, Si и GaAs (ключевая таблица для ВАХ и тестов)</h4>
          <table class="th-table">
            <thead><tr><th>Параметр</th><th>Германий (Ge)</th><th>Кремний (Si)</th><th>Арсенид галлия (GaAs)</th></tr></thead>
            <tbody>
              <tr class="th-row-accent"><td><strong>Запрещённая зона ΔW</strong></td><td>0,67–0,72 эВ</td><td>1,12 эВ</td><td>1,42–1,43 эВ</td></tr>
              <tr><td><strong>Порог ВАХ U_пор</strong></td><td><strong>~0,2–0,3 В</strong> (кривая левее!)</td><td><strong>~0,6–0,7 В</strong> (правее)</td><td>~1,0–1,4 В (LED &gt;1,5 В)</td></tr>
              <tr><td><strong>Обратный ток I₀</strong></td><td>Большой (мкА–мА)</td><td>Очень малый (нА)</td><td>Сверхмалый</td></tr>
              <tr><td><strong>Макс. темп. T_j max</strong></td><td><strong>70–75 °C</strong> (раб. −60…+85 °C)</td><td><strong>125–150 °C</strong></td><td>175–200 °C</td></tr>
              <tr><td><strong>Подвижность e⁻ (μ_n)</strong></td><td>3900 см²/(В·с)</td><td>1350–1500 см²/(В·с)</td><td>8500 см²/(В·с) — СВЧ/опто</td></tr>
            </tbody>
          </table>

          <div class="th-callout th-callout-exam">
            <strong>Главное к зачёту (Часть I):</strong>
            <ul>
              <li><code>ρ</code> полупроводников = <code>10⁻⁴…10¹⁰ Ом·см</code>; ширина ΔW для Ge, Si, GaAs лежит в диапазоне <strong>0,5–1,5 эВ</strong> (не путать с Вольтами!).</li>
              <li>Зонная диаграмма: <strong>2 разрешённые зоны</strong> (1 — валентная, 2 — проводимости, 3 — запрещённая). При нагреве сопротивление ПП <strong>падает</strong>, а <code>W_F</code> смещается к середине ΔW.</li>
              <li>У <strong>Ge</strong> главный плюс — малое <code>U_пор</code> (~0,3 В), главный минус — большой <code>I_обр</code> и низкая <code>T_j max ≈ 75 °C</code>. У <strong>Si</strong> — малый <code>I_обр</code>, высокое <code>U_проб</code> и <code>T_j max ≈ 150 °C</code>.</li>
            </ul>
          </div>
        `
      }
    ]
  },

  // =========================================================================
  // ЧАСТЬ II. p–n-ПЕРЕХОД И ВИДЫ ПРОБОЯ
  // =========================================================================
  {
    id: 'part-2',
    num: 'Часть II',
    title: 'p–n-переход и виды пробоя',
    subtitle: 'Обеднённый слой, прямое/обратное смещение, реальная ВАХ, температура, 3 вида пробоя и ёмкости перехода',
    topicId: 'pn_junction',
    sections: [
      {
        id: 'p2-formation',
        title: '2.1. Типы переходов и образование обеднённого слоя',
        html: `
          <ul>
            <li><strong>Гомопереход</strong> — контакт областей из одного материала (<strong>одинаковая ΔW</strong>, напр. Si–Si).</li>
            <li><strong>Гетеропереход</strong> — контакт материалов с <strong>разной ΔW</strong> (напр. GaAs–AlGaAs).</li>
            <li><strong>Омический переход</strong> — невыпрямляющий контакт (сопротивление не зависит от направления тока).</li>
          </ul>

          <p><strong>Образование обеднённого (запирающего) слоя за 4 шага:</strong></p>
          <ol>
            <li><strong>Диффузия:</strong> из-за перепада концентраций e⁻ уходят из n в p, а дырки h⁺ — из p в n.</li>
            <li><strong>Рекомбинация:</strong> на границе носители взаимно уничтожаются → свободных зарядов там почти не остаётся.</li>
            <li><strong>Неподвижные ионы:</strong> в n-области обнажаются <strong>(+) ионы доноров</strong>, в p-области — <strong>(−) ионы акцепторов</strong>.</li>
            <li><strong>Потенциальный барьер <code>φ_k</code>:</strong> возникает внутреннее поле <code>E_диф</code> (от n к p), которое тормозит диффузию основных, но подхватывает дрейф неосновных. В равновесии <strong><code>I_диф = I_др</code></strong>, суммарный ток равен 0.</li>
          </ol>

          <div class="th-formula">
            <div class="th-formula-eq">φ_k = (k·T / q) · ln( N_A · N_D / n_i² )</div>
            <div class="th-formula-desc">
              Контактная разность потенциалов: ~0,3 В (Ge), ~0,7 В (Si). В <strong>несимметричном переходе</strong> обеднённый слой δ почти целиком уходит в <strong>слаболегированную область (базу)</strong>, а сильнолегированная область называется <strong>эмиттером</strong>.
            </div>
          </div>

          <div class="th-diagram-single" data-diagram="pn_junction_physics" data-caption="Физика p–n-перехода: равновесие (U=0), прямое смещение (I_диф ≫ I_др) и обратное смещение (I_др ≫ I_диф)"></div>
        `
      },
      {
        id: 'p2-bias-vax',
        title: '2.2. Прямое и обратное смещение, реальная ВАХ и температура',
        html: `
          <table class="th-table">
            <thead>
              <tr><th>Режим</th><th>Подключение</th><th>Барьер и слой δ</th><th>Сопротивление</th><th>Токи</th><th>Процесс</th></tr>
            </thead>
            <tbody>
              <tr class="th-row-accent">
                <td><strong>Прямое</strong></td><td>«+» на p, «−» на n</td><td><code>φ_k − U</code>, слой <strong>δ ↓</strong></td><td><strong>Малое</strong></td><td><strong>I_диф ≫ I_др</strong></td><td><strong>Инжекция</strong> основных</td>
              </tr>
              <tr>
                <td><strong>Равновесие</strong></td><td>U = 0</td><td><code>φ_k</code>, слой <code>δ₀</code></td><td>—</td><td><strong>I_диф = I_др</strong></td><td>Суммарный ток = 0</td>
              </tr>
              <tr>
                <td><strong>Обратное</strong></td><td>«+» на n, «−» на p</td><td><code>φ_k + |U|</code>, слой <strong>δ ↑</strong></td><td><strong>Большое</strong></td><td><strong>I_др ≫ I_диф</strong></td><td><strong>Экстракция</strong> неосновных (I₀)</td>
              </tr>
            </tbody>
          </table>

          <div class="th-formula">
            <div class="th-formula-eq">I = I₀ · [ exp( q·U / (m·k·T) ) − 1 ] &nbsp;|&nbsp; U_реал = U_перех + I · r_б</div>
            <div class="th-formula-desc">
              Уравнение Шокли (идеальная ВАХ). <strong>I₀</strong> — тепловой ток насыщения (удваивается каждые +8…10 °C); <code>m ∈ [1; 2]</code>.
            </div>
          </div>

          <h4>Почему реальная ВАХ отличается от идеальной (3 причины)?</h4>
          <ol>
            <li><strong>Прямая ветвь сдвинута вправо</strong> — часть напряжения падает на омическом сопротивлении базы и контактов (<code>I · r_б</code>).</li>
            <li><strong>Обратный ток больше <code>I₀</code> и растёт с <code>U_обр</code></strong> — из-за термогенерации в расширяющемся обеднённом слое и поверхностных утечек.</li>
            <li><strong>Наступает пробой</strong> при большом <code>U_обр</code> (в формуле Шокли его нет).</li>
          </ol>

          <div class="th-diagram-single" data-diagram="pn_temp_vax" data-caption="Влияние температуры на ВАХ p–n-перехода: сдвиг прямой ветви влево, рост обратного тока и смещение пробоя"></div>
        `
      },
      {
        id: 'p2-breakdown-cap',
        title: '2.3. Виды пробоя и ёмкости p–n-перехода',
        html: `
          <p><strong>Электрический пробой</strong> (туннельный и лавинный) — <strong>обратимый</strong>, если ограничить ток резистором. <strong>Тепловой пробой</strong> — <strong>необратимый</strong> (кристалл перегревается и разрушается).</p>
          <table class="th-table">
            <thead><tr><th>Вид пробоя</th><th>Механизм</th><th>Какой переход?</th><th>При нагреве (ТКН)</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Туннельный (зенеровский)</strong></td>
                <td>Квантовое просачивание e⁻ сквозь тонкий барьер</td>
                <td><strong>Сильнолегированный, узкий</strong> (<code>U_проб &lt; 5 В</code>)</td>
                <td><strong>ТКН &lt; 0</strong> (<code>U_проб</code> падает)</td>
              </tr>
              <tr>
                <td><strong>Лавинный</strong></td>
                <td><strong>Ударная ионизация</strong> решётки разогнанными носителями</td>
                <td><strong>Слаболегированный, широкий</strong> (<code>U_проб &gt; 6 В</code>)</td>
                <td><strong>ТКН &gt; 0</strong> (<code>U_проб</code> растёт)</td>
              </tr>
              <tr>
                <td><strong>Тепловой</strong></td>
                <td>Перегрев <code>P = U·I</code> → лавинный рост <code>I_обр</code> → расплавление</td>
                <td>Плохой теплоотвод, нет ограничения тока</td>
                <td>Необратимое разрушение</td>
              </tr>
            </tbody>
          </table>

          <h4>Барьерная и диффузионная ёмкости</h4>
          <ul>
            <li><strong>Барьерная <code>C_б</code></strong> — заряд <strong>неподвижных ионов</strong> в обеднённом слое (преобладает при <strong>обратном смещении</strong>). Работает как конденсатор <code>C_б = εε₀S / δ</code>: чем больше <code>U_обр</code>, тем шире δ и тем <strong>меньше <code>C_б</code></strong> (принцип <strong>варикапа</strong>).</li>
            <li><strong>Диффузионная <code>C_диф</code></strong> — накопление <strong>инжектированных неосновных носителей</strong> в базе (при <strong>прямом смещении</strong>). Растёт линейно с током <code>I_пр</code> и ограничивает быстродействие диода (<code>t_вос</code>).</li>
          </ul>

          <div class="th-diagram-single" data-diagram="pn_capacitance" data-caption="Вольт-фарадная характеристика барьерной ёмкости C_бар(U_обр) (варикап) и зависимость диффузионной ёмкости C_диф(I_пр)"></div>

          <div class="th-callout th-callout-exam">
            <strong>Шпаргалка по обеднённому слою δ (Часть II):</strong>
            <ul>
              <li><strong>Широкий δ</strong> = обратное смещение / слабое легирование / малая <code>C_б</code> / высокое <code>U_проб</code> / <strong>лавинный</strong> пробой / высокое сопротивление.</li>
              <li><strong>Узкий δ</strong> = прямое смещение / сильное легирование / большая <code>C_б</code> / низкое <code>U_проб</code> / <strong>туннельный</strong> пробой.</li>
              <li>Запомни связку: <strong>обратное включение → I_др ≫ I_диф</strong> (билет Q3); <strong>прямое → I_диф ≫ I_др</strong>.</li>
            </ul>
          </div>
        `
      }
    ]
  },

  // =========================================================================
  // ЧАСТЬ III. ПОЛУПРОВОДНИКОВЫЕ ДИОДЫ И ГОСТ-МАРКИРОВКА
  // =========================================================================
  {
    id: 'part-3',
    num: 'Часть III',
    title: 'Полупроводниковые диоды и ГОСТ-маркировка',
    subtitle: 'Устройство, ВАХ, все 8 типов диодов, тепловой расчёт мощности и интерактивный декодер ГОСТ',
    topicId: 'diodes',
    sections: [
      {
        id: 'p3-basics-vax',
        title: '3.1. Устройство диода, ВАХ и приближённые модели',
        html: `
          <p><strong>Полупроводниковый диод</strong> — прибор с одним электрическим переходом и двумя выводами: <strong>анодом (А, p-область)</strong> и <strong>катодом (К, n-область)</strong>. Стрелка на УГО показывает направление прямого тока (от А к К). В несимметричном переходе диода сильнолегированная область — <strong>эмиттер</strong>, а слаболегированная — <strong>база диода</strong>.</p>

          <div class="th-diagram-grid">
            <div class="th-diagram-card" data-diagram="diode_vax_full" data-caption="Полная ВАХ диода: прямое и обратное включение, сдвиг реальной ветви и область пробоя"></div>
            <div class="th-diagram-card" data-diagram="diode_vax_3" data-caption="График 3-х диодов: №1 (~0,25 В) — Шоттки/Ge; №2 (~0,6 В) — Si; №3 (>1,5 В) — LED/GaAs"></div>
          </div>

          <h4>Три приближённые модели диода для расчёта схем</h4>
          <ol>
            <li><strong>Идеальный ключ:</strong> открыт → <code>U_пр = 0</code> (провод); закрыт → <code>I_обр = 0</code> (разрыв).</li>
            <li><strong>С пороговым напряжением:</strong> открытый диод = встречная ЭДС <code>U_пор</code> (0,7 В для Si; 0,3 В для Ge); закрыт = разрыв.</li>
            <li><strong>Кусочно-линейная:</strong> источник <code>U_пор</code> последовательно с дифференциальным сопротивлением <code>r_диф = dU / dI</code>.</li>
          </ol>
        `
      },
      {
        id: 'p3-types',
        title: '3.2. Все типы полупроводниковых диодов и их ВАХ',
        html: `
          <table class="th-table">
            <thead>
              <tr><th>Тип диода</th><th>Физика и конструкция</th><th>Главная хар-ка / параметры</th><th>Применение</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Выпрямительный</strong></td>
                <td>Односторонняя проводимость p–n-перехода (Ge — малое <code>U_пр</code>; Si — выше <code>T_j max</code> и меньше <code>I_обр</code>).</td>
                <td>Хар-ка: <strong>ВАХ</strong>. Параметр: <strong>коэфф. выпрямления</strong> <code>K_в = I_пр / I_обр</code>.</td>
                <td>Выпрямители, защита от переполюсовки.</td>
              </tr>
              <tr class="th-row-accent">
                <td><strong>Стабилитрон</strong> (КС133А, КС156А)</td>
                <td>Работает на <strong>обратной ветви</strong> в области обратимого электрического пробоя (&lt;5 В туннельный, &gt;6 В лавинный).</td>
                <td><strong>U_ст</strong>, <strong>I_ст.min</strong>, <strong>I_ст.max</strong>, <code>r_ст = ΔU_ст / ΔI_ст</code>, ТКН.</td>
                <td>Стабилизаторы напряжения, источники опорного U.</td>
              </tr>
              <tr>
                <td><strong>Диод Шоттки</strong></td>
                <td>Контакт <strong>металл–полупроводник</strong>, только <strong>основные носители</strong> → нет <code>C_диф</code>!</td>
                <td>Малое <code>U_пр</code> (~0,2–0,4 В), сверхбыстрый, но выше <code>I_обр</code> и ниже <code>U_обр.max</code>.</td>
                <td>Импульсные БП, ВЧ-детекторы, быстрые ключи.</td>
              </tr>
              <tr class="th-row-accent">
                <td><strong>Варикап</strong></td>
                <td>Управляемая <strong>барьерная ёмкость C_б</strong> при обратном смещении (рост <code>U_обр</code> → спад <code>C_б</code>).</td>
                <td>Хар-ка: <strong>ВФХ C(U_обр)</strong>. Макс. ёмкость в диапазоне <strong>десятков–сотен пФ</strong> (напр. 10–40 пФ!), добротность Q.</td>
                <td>Электронная настройка частоты контуров.</td>
              </tr>
              <tr>
                <td><strong>Туннельный</strong></td>
                <td>Вырожденные ПП, сверхтонкий переход (~0,01 мкм) → <strong>N-образная ВАХ</strong> с участком <strong>ОДС</strong>.</td>
                <td>Резонансная частота, <code>R_диф &lt; 0</code>, отношение <code>I_п / I_в</code>.</td>
                <td>СВЧ-генераторы, быстрые переключатели.</td>
              </tr>
              <tr>
                <td><strong>Импульсный</strong></td>
                <td>Малая площадь перехода + малое время жизни носителей → минимальные <code>C_б</code> и <code>C_диф</code>.</td>
                <td>Малое время обратного восстановления <code>t_вос</code> и установления <code>t_уст</code>.</td>
                <td>Цифровые и импульсные схемы.</td>
              </tr>
              <tr>
                <td><strong>Светодиод (LED)</strong> (АЛ102А)</td>
                <td>Прямозонные ПП (GaAs, GaP, GaN): прямая рекомбинация рождает фотоны света.</td>
                <td><code>U_пр ≈ 1,5–3,5 В</code>, длина волны λ. Обязателен токоограничивающий резистор!</td>
                <td>Индикация, освещение, оптопары.</td>
              </tr>
              <tr>
                <td><strong>Фотодиод</strong></td>
                <td>Свет генерирует пары e⁻–h⁺. Режимы: <strong>фотодиодный</strong> (обратное смещение) и <strong>вентильный</strong> (солнечная батарея).</td>
                <td>Темновой ток, чувствительность, быстродействие.</td>
                <td>Датчики света, приёмники оптопар, солнечные панели.</td>
              </tr>
            </tbody>
          </table>

          <h4>ВАХ специальных диодов: стабилитрон и туннельный диод</h4>
          <div class="th-diagram-single" data-diagram="zener_vax_full" data-caption="Полная ВАХ стабилитрона: рабочий участок стабилизации в III квадранте, токи I_ст.min и I_ст.max"></div>
          <div class="th-diagram-single" data-diagram="tunnel_diode_vax" data-caption="N-образная ВАХ туннельного диода с пиком (U_п, I_п), впадиной (U_в, I_в) и участком ОДС"></div>
        `
      },
      {
        id: 'p3-thermal-gost',
        title: '3.3. Тепловая модель и расшифровка ГОСТ-маркировки',
        html: `
          <h4>Как увеличить рассеиваемую мощность диода? (Билет, вопрос 5)</h4>
          <div class="th-formula">
            <div class="th-formula-eq">P_max = (T_j max − T_окр) / R_th &nbsp;&nbsp;(тепловой закон Ома)</div>
            <div class="th-formula-desc">
              <strong>T_j max</strong> — предельная температура перехода [°C]; <strong>T_окр</strong> — температура среды; <strong>R_th</strong> — тепловое сопротивление [°C/Вт].
            </div>
          </div>
          <p>Увеличить <code>P_max</code> можно ровно <strong>тремя способами</strong>: 1) увеличить <strong>площадь p–n-перехода</strong>; 2) уменьшить <strong><code>T_окр</code></strong>; 3) уменьшить <strong><code>R_th</code></strong> (радиатор, термопаста, обдув). <em>Ловушка:</em> уменьшение ёмкостей и рост примесей мощность НЕ увеличивают.</p>

          <h4>Шпаргалка по ГОСТ-маркировке (ОСТ 11 336.919-81)</h4>
          <table class="th-table">
            <thead><tr><th>1-й знак (Материал)</th><th>2-й знак (Класс)</th><th>1-я цифра для БТ (Т)</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Г / 1</strong> — Ge<br><strong>К / 2</strong> — Si<br><strong>А / 3</strong> — GaAs<br><strong>И / 4</strong> — In<br><em>(Цифра = спец. исполнение)</em></td>
                <td><strong>Д</strong> — диод<br><strong>С</strong> — стабилитрон<br><strong>В</strong> — варикап<br><strong>Л</strong> — светодиод (LED)<br><strong>Т</strong> — биполярный (БТ)<br><strong>П</strong> — полевой (ПТ)<br><strong>У</strong> — тиристор<br><strong>И</strong> — туннельный</td>
                <td><strong>1xx–3xx</strong> — маломощный (&lt;0,3 Вт): 1 НЧ, 2 СЧ, <strong>3 ВЧ</strong><br><strong>4xx–6xx</strong> — ср. мощности (0,3–1,5 Вт): <strong>6 ВЧ</strong><br><strong>7xx–9xx</strong> — мощный (&gt;1,5 Вт): 7/8 НЧ–СЧ, <strong>9 ВЧ/СВЧ!</strong></td>
              </tr>
            </tbody>
          </table>

          <div class="th-widget" id="gostDecoderWidget">
            <div class="th-widget-head">
              <strong>Интерактивный декодер ГОСТ-маркировки</strong>
              <span>Нажмите на пример из билетов или введите свой код (КТ908А, АЛ102А, КС133А)</span>
            </div>
            <div class="th-widget-controls">
              <input type="text" id="gostInput" class="th-widget-input" placeholder="Например: КТ908А" value="КТ908А" />
              <div class="th-chip-row">
                <button type="button" class="th-chip" data-gost="АЛ102А">АЛ102А</button>
                <button type="button" class="th-chip" data-gost="КС133А">КС133А</button>
                <button type="button" class="th-chip" data-gost="КС156А">КС156А</button>
                <button type="button" class="th-chip" data-gost="2Т342Б">2Т342Б</button>
                <button type="button" class="th-chip" data-gost="КТ315А">КТ315А</button>
                <button type="button" class="th-chip" data-gost="КТ630В">КТ630В</button>
                <button type="button" class="th-chip" data-gost="КТ908А">КТ908А</button>
                <button type="button" class="th-chip" data-gost="КТ972А">КТ972А</button>
                <button type="button" class="th-chip" data-gost="КП303А">КП303А</button>
              </div>
            </div>
            <div id="gostOutput" class="th-widget-out"></div>
          </div>

          <div class="th-callout th-callout-exam">
            <strong>Главное к зачёту (Часть III):</strong>
            <ul>
              <li>В диоде <strong>база = слаболегированная</strong> область, эмиттер = сильнолегированная.</li>
              <li><strong>АЛ102А</strong> = арсенид-галлиевый светодиод; <strong>КТ908А / КТ972А</strong> = мощные ВЧ-транзисторы (цифра 9!); <strong>КС133А</strong> = стабилитрон на 3,3 В.</li>
              <li>Макс. ёмкость варикапа — в <strong>пикофарадах (10–40 пФ)</strong>, не в мкФ и не в нФ!</li>
            </ul>
          </div>
        `
      }
    ]
  },

  // =========================================================================
  // ЧАСТЬ IV. ВЫПРЯМИТЕЛИ И ДИОДНЫЕ СХЕМЫ
  // =========================================================================
  {
    id: 'part-4',
    num: 'Часть IV',
    title: 'Выпрямители, фильтры и диодные схемы',
    subtitle: 'Как отличить 3 схемы выпрямителей, формы сигналов U₁/U₂, сглаживающий конденсатор и коэффициент пульсаций',
    topicId: 'diodes',
    sections: [
      {
        id: 'p4-rectifiers',
        title: '4.1. Три базовые схемы выпрямления и их сравнение',
        html: `
          <p><strong>Выпрямитель</strong> преобразует переменное напряжение <code>~U_вх</code> в пульсирующее однополярное. От усилителя он отличается с первого взгляда: внутри только <strong>диоды и трансформатор</strong> (нет транзисторов и нет внешнего питания <code>+E_к</code>).</p>
          <p><strong>Как отличить 3 вида выпрямителей за 1 секунду — просто посчитай диоды:</strong> <strong>1 диод</strong> → однополупериодный (<code>U₁</code>); <strong>2 диода + средняя точка трансформатора</strong> → двухполупериодный со средней точкой (<code>U₂</code>); <strong>4 диода ромбом</strong> → мостовой (<code>U₂</code>).</p>

          <div class="th-diagram-single" data-diagram="rectifiers_waveforms" data-caption="Формы сигналов U_вх, U₁ (однополупериодный), U₂ (двухполупериодный) и сглаживание конденсатором с коэффициентом пульсаций K_п"></div>

          <table class="th-table">
            <thead>
              <tr><th>Параметр</th><th>Однополупериодный</th><th>Со средней точкой (2-п/п)</th><th>Мостовой Гретца (2-п/п)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Число диодов</strong></td><td>1</td><td>2 (+ отвод из середины обмотки)</td><td>4 (ромбом, без ср. точки)</td></tr>
              <tr class="th-row-accent"><td><strong>Форма и частота f_пульс</strong></td><td><code>U₁</code> (с паузами), <strong>f_вх</strong></td><td><code>U₂</code> (подряд), <strong>2·f_вх</strong></td><td><code>U₂</code> (подряд), <strong>2·f_вх</strong></td></tr>
              <tr><td><strong>Среднее U₀ (без C)</strong></td><td><code>U_m / π ≈ 0,32·U_m</code></td><td><code>2·U_m / π ≈ 0,64·U_m</code></td><td><code>2·U_m / π ≈ 0,64·U_m</code></td></tr>
              <tr><td><strong>Потери на диодах</strong></td><td><code>1 · U_пор</code> (~0,7 В)</td><td><code>1 · U_пор</code> (~0,7 В)</td><td><code>2 · U_пор</code> (~1,4 В)</td></tr>
              <tr><td><strong>Макс. U_обр на диоде</strong></td><td><code>U_m</code> (с C: <strong>2·U_m</strong>)</td><td><strong>2·U_m</strong> (главный минус)</td><td><strong>U_m</strong> (даже с C!)</td></tr>
              <tr><td><strong>Пульсации K_п (без C)</strong></td><td>1,57 (157%)</td><td>0,67 (67%)</td><td>0,67 (67%)</td></tr>
            </tbody>
          </table>
        `
      },
      {
        id: 'p4-filter-ripple',
        title: '4.2. Сглаживающий конденсатор, коэффициент пульсаций и диодные схемы',
        html: `
          <p>Чтобы сгладить пульсации, параллельно нагрузке <code>R_н</code> ставят <strong>конденсатор <code>C</code></strong>: на пиках диоды быстро заряжают его до <code>U_max</code>, а на спадах диоды закрываются и <code>C</code> медленно разряжается на <code>R_н</code> (<code>τ = R_н · C</code>).</p>
          <div class="th-formula">
            <div class="th-formula-eq">K_п = U_m1 / U₀ &nbsp;|&nbsp; C_ф ≈ I_н / (2 · f_пульс · ΔU_пульс)</div>
            <div class="th-formula-desc">
              <strong>K_п</strong> — коэффициент пульсаций: отношение <strong>амплитуды пульсаций</strong> (отрезок 3 в билете Q4) к <strong>среднему напряжению U₀</strong> (отрезок 2). Чем больше ёмкость <code>C</code> и частота пульсаций <code>f_пульс</code>, тем ровнее напряжение на выходе.
            </div>
          </div>

          <ul>
            <li><strong>Ограничители напряжения</strong> — срезают сигнал выше/ниже порога (защита входов).</li>
            <li><strong>Фиксаторы уровня (кламперы)</strong> — сдвигают постоянную составляющую сигнала, сохраняя форму.</li>
            <li><strong>Диодная логика И / ИЛИ</strong> — простейшие логические элементы без усиления.</li>
          </ul>

          <div class="th-callout th-callout-exam">
            <strong>Главное к зачёту (Часть IV):</strong>
            <ul>
              <li>Схема с <strong>2 диодами и средней точкой</strong> (билет Q12) даёт <strong>двухполупериодное напряжение <code>U₂</code></strong> (без пауз, <code>f_пульс = 2·f_вх</code>).</li>
              <li><strong>Коэффициент пульсаций</strong> (билет Q4) — всегда <em>амплитуда пульсаций / среднее значение</em> (<code>K_п = U_m1 / U₀</code>).</li>
            </ul>
          </div>
        `
      }
    ]
  }
);

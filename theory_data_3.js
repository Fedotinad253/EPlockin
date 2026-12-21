// Часть IX–XII: Систематизация, Справочник формул, Разбор реального билета (Q1–Q17) и аудит PDF, Задачи и чек-лист
window.EP_THEORY_PARTS = window.EP_THEORY_PARTS || [];

window.EP_THEORY_PARTS.push(
  // =========================================================================
  // ЧАСТЬ IX. СИСТЕМАТИЗАЦИЯ И ЧТЕНИЕ СХЕМ
  // =========================================================================
  {
    id: 'part-9',
    num: 'Часть IX',
    title: 'Систематизация и чтение схем',
    subtitle: 'Сводное сравнение всех приборов курса и пошаговый алгоритм распознавания УГО и схем за 3 секунды',
    topicId: 'bjt_circuits',
    sections: [
      {
        id: 'p9-compare-all',
        title: '9.1. Сводное сравнение BJT, JFET, MOSFET, тиристоров и IGBT',
        html: `
          <table class="th-table">
            <thead>
              <tr><th>Критерий</th><th>BJT (БТ)</th><th>JFET (ПТ p–n)</th><th>MOSFET (МДП)</th><th>Тиристор (SCR)</th><th>IGBT</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Управление</strong></td><td>Током <code>I_б</code></td><td>Напряжением <code>U_зи</code></td><td>Напряжением <code>U_зи</code></td><td>Импульсом тока УЭ</td><td>Напряжением затвора</td></tr>
              <tr><td><strong>Носители</strong></td><td>Оба знака</td><td>Основные</td><td>Основные</td><td>Оба знака</td><td>Оба знака</td></tr>
              <tr><td><strong>p–n-переходов</strong></td><td><strong>2</strong></td><td><strong>1</strong> (управляющий)</td><td><strong>0</strong> на затворе (SiO₂)</td><td><strong>3</strong> (4 слоя)</td><td>Изолир. затвор + БТ</td></tr>
              <tr><td><strong>Входное R_вх</strong></td><td>Низкое / среднее</td><td><code>10⁶–10⁹ Ом</code></td><td><code>10¹²–10¹⁵ Ом</code></td><td>Низкое (УЭ–К)</td><td>Огромное</td></tr>
              <tr><td><strong>Тепловой разбег</strong></td><td>Да (<code>I_к ↑</code> при <code>T ↑</code>)</td><td>Нет</td><td>Нет (<code>R_DS(on) ↑</code>)</td><td>Риск самопробоя</td><td>Слабый</td></tr>
              <tr><td><strong>Ниша</strong></td><td>Усилители, ключи</td><td>Малошумящие входы</td><td>ШИМ-ключи, КМОП, БП</td><td>Мощные регуляторы 50 Гц</td><td>Инверторы, приводы</td></tr>
            </tbody>
          </table>

          <h4>Алгоритм: как за 3 секунды опознать схему и прибор</h4>
          <ol>
            <li><strong>Выпрямитель или усилитель?</strong> Видишь <strong>диоды + трансформатор</strong> без отдельного <code>+E_к</code> → <strong>выпрямитель</strong> (1 диод = 1-п/п; 2 диода + ср. точка или 4 ромбом = 2-п/п). Видишь <strong>транзистор / ОУ + питание <code>+E_к</code> + резисторы смещения</strong> → <strong>усилитель</strong>.</li>
            <li><strong>Сколько выводов у прибора?</strong> 2 вывода → диод / стабилитрон / варикап / LED / динистор. 3 вывода → транзистор или тринистор.</li>
            <li><strong>Наклонная «ножка со стрелкой» от вертикальной черты?</strong> → <strong>БТ</strong> (стрелка <em>наружу</em> = NPN, <em>внутрь</em> = PNP).</li>
            <li><strong>Затвор сбоку?</strong> → <strong>ПТ</strong> (стрелка <em>внутрь к каналу</em> = n-канал, <em>наружу</em> = p-канал):
              <ul>
                <li>затвор со стрелкой упирается в канал без зазора → <strong>JFET</strong>;</li>
                <li>затвор отделён зазором (диэлектрик) → <strong>MOSFET</strong> (<strong>пунктир</strong> = индуцированный, <strong>сплошная</strong> = встроенный).</li>
              </ul>
            </li>
            <li><strong>Диод с боковым выводом (УЭ)?</strong> → <strong>Тринистор (SCR)</strong>. Два встречных диода с УЭ → <strong>Симистор (Triac)</strong>.</li>
            <li><strong>Стрелочки рядом с корпусом:</strong> наружу → <strong>светодиод</strong>; внутрь → <strong>фотодиод</strong>.</li>
          </ol>
        `
      }
    ]
  },

  // =========================================================================
  // ЧАСТЬ X. СПРАВОЧНИК ФОРМУЛ
  // =========================================================================
  {
    id: 'part-10',
    num: 'Часть X',
    title: 'Справочник формул и единиц измерения',
    subtitle: 'Все ключевые формулы курса «Электронные приборы» в одной сводной таблице',
    topicId: 'semiconductors',
    sections: [
      {
        id: 'p10-formulas',
        title: '10.1. Главные формулы курса «Электронные приборы»',
        html: `
          <table class="th-table">
            <thead><tr><th>Название</th><th>Формула</th><th>Единицы</th><th>Где применяется</th></tr></thead>
            <tbody>
              <tr><td>Закон действующих масс</td><td><code>n · p = n_i²</code></td><td>см⁻³</td><td>Равновесие в любом ПП</td></tr>
              <tr><td>Ферми–Дирак</td><td><code>F(W) = 1 / (exp((W−W_F)/kT) + 1)</code></td><td><code>W, W_F</code> [эВ], <code>T</code> [К]</td><td>Вероятность заполнения уровня</td></tr>
              <tr><td>Барьер p–n-перехода</td><td><code>φ_k = (kT/q)·ln(N_A·N_D / n_i²)</code></td><td>В (<code>φ_T ≈ 25,8 мВ</code>)</td><td>Равновесный p–n-переход</td></tr>
              <tr><td>ВАХ p–n (Шокли) и реальная</td><td><code>I = I₀·(e^(qU/mkT) − 1)</code>; <code>U = U_перех + I·r_б</code></td><td>А, В</td><td>Сдвиг реальной ВАХ вправо</td></tr>
              <tr><td>Барьерная ёмкость</td><td><code>C_б = εε₀S / δ ∝ 1 / √(φ_k + U_обр)</code></td><td>пФ</td><td>Обратное смещение (варикап)</td></tr>
              <tr><td>Тепловая мощность</td><td><code>P_max = (T_j max − T_окр) / R_th</code></td><td>Вт, °C, °C/Вт</td><td>Диоды, БТ, MOSFET (билет Q5)</td></tr>
              <tr><td>Пульсации выпрямителя</td><td><code>K_п = U_m1 / U₀</code>; <code>f_пульс = f_вх</code> или <code>2·f_вх</code></td><td>б/р, Гц</td><td>Выпрямители и фильтры (Q4, Q12)</td></tr>
              <tr><td>Токи и усиление БТ</td><td><code>I_э = I_б + I_к</code>; <code>β = α/(1−α)</code>; <code>h₂₁К = β+1</code></td><td>А, б/р</td><td>Активный режим БТ (Q8, Q13)</td></tr>
              <tr><td>Нагрузочная прямая ОЭ</td><td><code>I_к = (E_к − U_кэ) / R_к</code></td><td>А, В, Ом</td><td>Точка покоя Q (Q10)</td></tr>
              <tr><td>h-параметры (общий вид)</td><td><code>h₁₁=ΔU_вх/ΔI_вх</code>, <code>h₁₂=ΔU_вх/ΔU_вых</code>, <code>h₂₁=ΔI_вых/ΔI_вх</code>, <code>h₂₂=ΔI_вых/ΔU_вых</code></td><td>Ом, б/р, б/р, См</td><td><code>h₁₁,h₂₁</code>: <code>U_вых=const</code>; <code>h₁₂,h₂₂</code>: <code>I_вх=const</code></td></tr>
              <tr><td>Уравнение Шокли (JFET)</td><td><code>I_с = I_с.нач·(1 − U_зи/U_зи.отс)²</code></td><td>А, В</td><td>Пологая область JFET</td></tr>
              <tr><td>Ток MOSFET (насыщение)</td><td><code>I_с = k·(U_зи − U_пор)²</code></td><td>А, В</td><td><code>U_зи &gt; U_пор</code>, <code>U_си ≥ U_зи − U_пор</code></td></tr>
              <tr><td>y-параметры (общий вид)</td><td><code>y₁₁=ΔI_вх/ΔU_вх</code>, <code>y₁₂=ΔI_вх/ΔU_вых</code>, <code>y₂₁=ΔI_вых/ΔU_вх</code>, <code>y₂₂=ΔI_вых/ΔU_вых</code></td><td>См (мА/В)</td><td><code>y₁₁,y₂₁</code>: <code>U_вых=const</code>; <code>y₁₂,y₂₂</code>: <code>U_вх=const</code></td></tr>
              <tr><td>Потери MOSFET-ключа</td><td><code>P_cond = I_D² · R_DS(on)</code></td><td>Вт, А, Ом</td><td>Крутая (омическая) область</td></tr>
            </tbody>
          </table>
        `
      }
    ]
  },

  // =========================================================================
  // ЧАСТЬ XI. РАЗБОР РЕАЛЬНЫХ БИЛЕТОВ, ПОХОЖИЕ ВОПРОСЫ И ТЕОРИЯ (theory_tickets.js)
  // =========================================================================
  ...(window.EP_THEORY_PART_11 ? [window.EP_THEORY_PART_11] : []),

  // =========================================================================
  // ЧАСТЬ XII. ЗАДАЧИ С РЕШЕНИЯМИ И ЧЕК-ЛИСТ
  // =========================================================================
  {
    id: 'part-12',
    num: 'Часть XII',
    title: 'Расчётные задачи и чек-лист к зачёту',
    subtitle: '3 типовые расчётные задачи с пошаговыми решениями и интерактивный чек-лист готовности',
    topicId: 'bjt_circuits',
    sections: [
      {
        id: 'p12-examples',
        title: '12.1. Типовые расчётные задачи (пошагово)',
        html: `
          <div class="th-example">
            <h4>Задача 1. Балластный резистор стабилитрона</h4>
            <p><strong>Дано:</strong> <code>U_вх = 15 В</code>, <code>U_ст = 5,1 В</code>, <code>I_ст = 5…50 мА</code>, <code>I_н = 20 мА</code>. Найти <code>R_б</code> и мощность.</p>
            <ol>
              <li>Берём рабочий ток в середине диапазона: <code>I_ст = 25 мА</code>.</li>
              <li>Ток через резистор: <code>I_б = I_ст + I_н = 25 + 20 = 45 мА = 0,045 А</code>.</li>
              <li>Падение на резисторе: <code>U_R = 15 − 5,1 = 9,9 В</code> → <code>R_б = 9,9 / 0,045 = 220 Ом</code>.</li>
              <li>Мощность: <code>P_R = 9,9 · 0,045 = 0,446 Вт</code> → ставим резистор на <strong>0,5–1 Вт</strong>.</li>
            </ol>
          </div>

          <div class="th-example">
            <h4>Задача 2. Транзисторный ключ на NPN BJT</h4>
            <p><strong>Дано:</strong> <code>E_к = 12 В</code>, <code>R_к = 600 Ом</code>, <code>β = 100</code>, <code>U_вх = 5 В</code>, <code>U_бэ = 0,7 В</code>, <code>U_кэ.нас = 0,2 В</code>, запас <code>k_нас = 2</code>. Найти <code>R_б</code>.</p>
            <ol>
              <li>Ток насыщения: <code>I_к.нас = (12 − 0,2) / 600 = 19,7 мА</code>.</li>
              <li>Ток базы на границе: <code>I_б.мин = 19,7 / 100 = 0,197 мА</code>; с запасом ×2 → <code>I_б ≈ 0,4 мА</code>.</li>
              <li>Резистор базы: <code>R_б = (5 − 0,7) / 0,0004 = 10,75 кОм</code> → берём стандартный <strong>10 кОм</strong>.</li>
            </ol>
          </div>

          <div class="th-example">
            <h4>Задача 3. Тепловой расчёт силового MOSFET</h4>
            <p><strong>Дано:</strong> <code>I_D = 8 А</code>, <code>R_DS(on) = 0,025 Ом</code>, <code>R_th(j-a) = 60 °C/Вт</code>, <code>T_окр = 25 °C</code>. Нужен ли радиатор?</p>
            <ol>
              <li>Потери проводимости: <code>P = I_D² · R_DS(on) = 64 · 0,025 = 1,6 Вт</code>.</li>
              <li>Нагрев кристалла: <code>T_j = 25 + 1,6 · 60 = 121 °C</code>.</li>
              <li>Ниже предела 150 °C, но запас небольшой — при повышенной <code>T_окр</code> или ШИМ нужен небольшой радиатор.</li>
            </ol>
          </div>

          <div class="th-callout th-callout-tip">
            <strong>Потренировать задачи интерактивно:</strong> открой вкладку <a href="index.html#problems">«Задачи»</a> — там 5 пошаговых расчётных задач со схемами и генератором вариантов.
          </div>
        `
      },
      {
        id: 'p12-checklist',
        title: '12.2. Интерактивный чек-лист готовности к зачёту',
        html: `
          <p>Отмечай темы, которые уже можешь уверенно объяснить без подглядывания (прогресс сохраняется):</p>
          <div class="th-checklist" id="examChecklist">
            <label class="th-check-item"><input type="checkbox" data-chk="c1" /><span>Знаю ρ полупроводников (10⁻⁴…10¹⁰ Ом·см), ΔW для Ge/Si/GaAs (0,5–1,5 эВ), зоны 1–2–3 и сдвиг уровня Ферми W_F</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c2" /><span>Понимаю широкий/узкий обеднённый слой δ, соотношение I_др и I_диф, причины сдвига реальной ВАХ и 3 вида пробоя</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c3" /><span>Различаю все 8 типов диодов (вкл. варикап 10–40 пФ, стабилитрон, туннельный, Шоттки) и формулу P_max = (T_j − T_окр)/R_th</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c4" /><span>Умею расшифровать ГОСТ-маркировку (АЛ102А, КС133А, КТ315А, КТ630В, КТ908А, КТ972А, 2Т342Б)</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c5" /><span>Отличаю 3 схемы выпрямителей по числу диодов, формы U₁/U₂, частоту пульсаций (f и 2f) и формулу K_п = U_m1 / U₀</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c6" /><span>Знаю 4 режима БТ, разницу ОБ/ОЭ/ОК, порядок возрастания h₂₁ и h₁₁ (ОБ &lt; ОЭ &lt; ОК) и все ВАХ БТ</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c7" /><span>Умею графически рассчитать все 4 h-параметра (h₁₁, h₁₂, h₂₁, h₂₂) с правильными константами и единицами (задание №17)</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c8" /><span>Знаю классы усиления A, AB, B, C, D на нагрузочной прямой (точка 1 = B) и 5 свойств идеального ОУ</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c9" /><span>Отличаю JFET от МДП (встроенный vs индуцированный), правило стрелки, y-параметры (y₂₂ — выходная!) и схемы ОИ/ОС/ОЗ</span></label>
            <label class="th-check-item"><input type="checkbox" data-chk="c10" /><span>Знаю тиристор (3 перехода, I_уд, защёлкивание), симистор, IGBT и оптоэлектронику</span></label>
          </div>
          <div class="th-checklist-bar" id="checklistStatus">Готовность: 0 / 10</div>
        `
      }
    ]
  }
);

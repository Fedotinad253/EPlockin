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
  // ЧАСТЬ XI. РАЗБОР РЕАЛЬНОГО БИЛЕТА (Q1–Q17) И АУДИТ PDF
  // =========================================================================
  {
    id: 'part-11',
    num: 'Часть XI',
    title: 'Разбор реального билета (17 вопросов) и аудит PDF',
    subtitle: 'Пошаговый разбор всех 17 вопросов реального зачётного билета БГУИР + прогноз вариаций + 5 ошибок старых шпаргалок',
    topicId: 'bjt_circuits',
    sections: [
      {
        id: 'p11-real-ticket',
        title: '11.1. Полный разбор реального билета (вопросы 1–17)',
        html: `
          <p>Ниже разобраны все 17 заданий реального зачётного билета с верными ответами, ловушками и возможными вариациями:</p>
          <table class="th-table">
            <thead><tr><th>№</th><th>Вопрос из билета</th><th>Верный ответ и объяснение</th><th>Возможные вариации</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>1</strong></td>
                <td>В каком году изобретён электровакуумный диод?</td>
                <td><strong>1904</strong> (Дж. Флеминг). <em>Ловушка:</em> 1948 — объявление о транзисторе.</td>
                <td>Триод — <strong>1906</strong>; транзистор — <strong>1947/1948</strong>.</td>
              </tr>
              <tr>
                <td><strong>2</strong></td>
                <td>Диод АЛ102А является...</td>
                <td><strong>Арсенид-галлиевым (1)</strong> и <strong>светодиодом (5)</strong> («А» = GaAs/GaP, «Л» = светодиод). <em>Импульсный — ошибка!</em></td>
                <td>КС133А (Si стабилитрон), КД521 (Si импульсный), ГД507 (Ge).</td>
              </tr>
              <tr>
                <td><strong>3</strong></td>
                <td>При обратном включении p–n-перехода как соотносятся <code>I_др</code> и <code>I_диф</code>?</td>
                <td><strong>I_др &gt; I_диф</strong> (<code>I_др ≫ I_диф</code>). Барьер вырос → диффузия подавлена, течёт дрейф неосновных.</td>
                <td>Прямое → <strong>I_диф ≫ I_др</strong>; равновесие → <strong>I_др = I_диф</strong>.</td>
              </tr>
              <tr>
                <td><strong>4</strong></td>
                <td>Коэффициент пульсаций выпрямительных схем по рисунку — это...</td>
                <td><strong>Отношение отрезка 3 к отрезку 2</strong> (<code>K_п = U_m1 / U₀</code>: амплитуда пульсаций / среднее значение).</td>
                <td>Цифры 1–3 могут переставить — всегда берите <em>пульсации / среднее</em>.</td>
              </tr>
              <tr>
                <td><strong>5</strong></td>
                <td>Увеличить рассеиваемую выпрямительным диодом мощность можно за счёт...</td>
                <td><strong>1) увеличения площади p–n-перехода; 2) уменьшения T_окр; 4) уменьшения R_th</strong> (<code>P_max = (T_j max − T_окр)/R_th</code>).</td>
                <td>Могут спросить про уменьшение мощности или про транзистор.</td>
              </tr>
              <tr>
                <td><strong>6</strong></td>
                <td>В донорных ПП количество электронов в зоне проводимости определяется в основном...</td>
                <td><strong>2) количеством электронов, переходящих с донорного уровня</strong> (<code>ΔW_д ≈ 0,01–0,05 эВ ≪ ΔW</code>).</td>
                <td>В акцепторном ПП — захватом электронов на <strong>акцепторный уровень</strong>.</td>
              </tr>
              <tr>
                <td><strong>7</strong></td>
                <td>Идеальный операционный усилитель должен иметь...</td>
                <td><strong>1) K_U → ∞</strong> и <strong>4) R_вых → 0</strong> (а также <code>R_вх → ∞</code>, <code>Δf → ∞</code>, <code>U_см = 0</code>).</td>
                <td>Могут добавить верные <code>R_вх → ∞</code> или <code>U_см = 0</code>.</td>
              </tr>
              <tr>
                <td><strong>8</strong></td>
                <td>Коэффициент передачи тока в схеме с ОК может соответствовать...</td>
                <td><strong>4) 50–350</strong> (и <strong>3) 20–40</strong>), т. к. <code>h₂₁К = β + 1 ≫ 1</code>. Точно НЕ 0,95–0,99 (ОБ) и НЕ 1,0 (это <code>K_U</code>!).</td>
                <td>ОБ → <strong>0,95–0,99</strong>; ОЭ → <strong>20–350</strong> (<code>β</code>).</td>
              </tr>
              <tr>
                <td><strong>9</strong></td>
                <td>Расчёт <code>h₂₁</code> по выходной ВАХ (<code>U_кэ = 11 В</code>, шаг <code>I_б = 2 мкА</code>)...</td>
                <td><strong>4) 500–750</strong>: <code>ΔI_к ≈ 1,2 мА = 1200 мкА</code> при <code>ΔI_б = 2 мкА</code> → <code>1200 / 2 = 600</code>.</td>
                <td>Другой шаг <code>I_б</code> или расчёт <code>h₂₂ = ΔI_к / ΔU_кэ</code> (в См).</td>
              </tr>
              <tr>
                <td><strong>10</strong></td>
                <td>Какой рабочей точке (1–5) на нагрузочной прямой соответствует режим B?</td>
                <td><strong>4) точке 1</strong> (лежит ровно на нижней кривой <code>I_б = 0</code> — граница отсечки!).</td>
                <td>A → центр (2–3); AB → между 1 и 2; насыщение → 4–5.</td>
              </tr>
              <tr>
                <td><strong>11</strong></td>
                <td>Какой из приборов (2Т342Б; КТ908А; КТ630В; КТ315А; КС156А; КТ972А) — мощный ВЧ БТ?</td>
                <td><strong>2) КТ908А</strong> и <strong>6) КТ972А</strong> (первая цифра <strong>9</strong> = мощный ВЧ/СВЧ транзистор!).</td>
                <td>Маломощный ВЧ (3xx), ср. мощности ВЧ (6xx), мощный НЧ (8xx).</td>
              </tr>
              <tr>
                <td><strong>12</strong></td>
                <td>Схеме выпрямителя (средняя точка + 2 диода) соответствует напряжение...</td>
                <td><strong>1) U₂</strong> (двухполупериодное напряжение без пауз, <code>f_пульс = 2·f_вх</code>).</td>
                <td>1 диод → <strong>U₁</strong>; мост (4 диода) → <strong>U₂</strong>.</td>
              </tr>
              <tr>
                <td><strong>13</strong></td>
                <td>Правильный порядок возрастания <code>h₂₁</code> для трёх схем включения:</td>
                <td><strong>3) ОБ; ОЭ; ОК</strong> (так как <code>α &lt; β &lt; β+1</code>).</td>
                <td>Порядок убывания → ОК; ОЭ; ОБ.</td>
              </tr>
              <tr class="th-row-accent">
                <td><strong>14</strong></td>
                <td>Ширина запрещённой зоны Ge, Si, GaAs находится в диапазоне...</td>
                <td><strong>3) 0,5 – 1,5 эВ</strong> (Ge ≈ 0,72; Si ≈ 1,12; GaAs ≈ 1,42 эВ). <em>Ловушка в варианте 4:</em> там <code>0,70–2,0 В</code> (<strong>вольты</strong> вместо <strong>эВ</strong>!).</td>
                <td>Диэлектрики (&gt; 3–5 эВ) или конкретный материал (Si = 1,12 эВ).</td>
              </tr>
              <tr class="th-row-accent">
                <td><strong>15</strong></td>
                <td>Максимальная ёмкость варикапа может находиться в диапазоне...</td>
                <td><strong>4) 10 – 40 пФ</strong> (барьерная ёмкость варикапа всегда в <strong>пикофарадах</strong>; мкФ/нФ на порядки больше, а &lt;0,1 пФ меньше паразитной).</td>
                <td>Другой диапазон в пФ (напр. 10–100 пФ) или ВФХ <code>C(U_обр)</code>.</td>
              </tr>
              <tr class="th-row-accent">
                <td><strong>16</strong></td>
                <td>Правильный порядок возрастания параметра <code>h₁₁</code> для трёх схем включения:</td>
                <td><strong>3) ОБ; ОЭ; ОК</strong> (<code>h₁₁ = R_вх</code>: у ОБ десятки Ом, у ОЭ сотни Ом–кОм, у ОК десятки–сотни кОм).</td>
                <td>Убывание <code>h₁₁</code> → ОК; ОЭ; ОБ. Возрастание <code>R_вых</code> → ОК; ОЭ; ОБ.</td>
              </tr>
              <tr class="th-row-accent">
                <td><strong>17</strong></td>
                <td><strong>Расчётное задание:</strong> по входным и выходным ВАХ БТ рассчитать <code>h₁₁, h₁₂, h₂₁, h₂₂</code>, выполнить построения, указать единицы и формулы с константой.</td>
                <td>Смотри готовый образец оформления, все 4 формулы с константами и схему построений сразу ниже!</td>
                <td>Другой масштаб осей (всегда проверяй мА/мкА!) или расчёт <code>y</code>-параметров ПТ.</td>
              </tr>
            </tbody>
          </table>

          <h4>Образец оформления задания №17 (расчёт h₁₁, h₁₂, h₂₁, h₂₂ по ВАХ)</h4>
          <table class="th-table">
            <thead>
              <tr><th>Параметр</th><th>Формула и константа (писать обязательно!)</th><th>Единица</th><th>Построение на ВАХ из билета</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>h₁₁Э</strong></td>
                <td><code>h₁₁Э = ΔU_бэ / ΔI_б</code><br>при <strong><code>U_кэ = const</code></strong></td>
                <td><strong>Ом</strong> (кОм)</td>
                <td><strong>Входная ВАХ:</strong> треугольник на одной кривой (<code>U_кэ = 10 В</code>). Перевести мкА → А (<code>×10⁻⁶</code>). Ориентир: 0,5–5 кОм.</td>
              </tr>
              <tr>
                <td><strong>h₁₂Э</strong></td>
                <td><code>h₁₂Э = ΔU_бэ / ΔU_кэ</code><br>при <strong><code>I_б = const</code></strong></td>
                <td><strong>Безразм.</strong></td>
                <td><strong>Входная ВАХ:</strong> горизонталь <code>I_б = const</code> между <code>U_кэ = 0</code> и <code>10 В</code> (<code>ΔU_кэ = 10 В</code>). Ориентир: 10⁻⁴…10⁻².</td>
              </tr>
              <tr>
                <td><strong>h₂₁Э</strong></td>
                <td><code>h₂₁Э = ΔI_к / ΔI_б</code><br>при <strong><code>U_кэ = const</code></strong></td>
                <td><strong>Безразм.</strong></td>
                <td><strong>Выходная ВАХ:</strong> вертикаль через 2 кривые (шаг <code>ΔI_б = 15 мкА</code>). Перевести мА → мкА (<code>×1000</code>). На фото ≈ 87.</td>
              </tr>
              <tr>
                <td><strong>h₂₂Э</strong></td>
                <td><code>h₂₂Э = ΔI_к / ΔU_кэ</code><br>при <strong><code>I_б = const</code></strong></td>
                <td><strong>См</strong> (Ом⁻¹)</td>
                <td><strong>Выходная ВАХ:</strong> треугольник наклона на пологом участке одной кривой (мА → А: <code>×10⁻³</code>). Ориентир: 10⁻⁵…10⁻⁴ См.</td>
              </tr>
            </tbody>
          </table>

          <div class="th-diagram-single" data-diagram="h_params_graphical_17" data-caption="Схема всех 4 построений для задания №17: треугольник h₁₁ и горизонталь h₁₂ на входной ВАХ; вертикаль h₂₁ и треугольник h₂₂ на выходной ВАХ"></div>
        `
      },
      {
        id: 'p11-audit',
        title: '11.2. Аудит 5 ошибок старых PDF-шпаргалок',
        html: `
          <ul>
            <li><strong>Ошибка №1 (ρ полупроводников):</strong> верно <strong>10⁻⁴ … 10¹⁰ Ом·см</strong> (а <code>&gt; 10¹⁰</code> — это диэлектрики!).</li>
            <li><strong>Ошибка №2 (база диода):</strong> база несимметричного диода — <strong>слаболегированная область</strong> (сильнолегированная — эмиттер).</li>
            <li><strong>Ошибка №3 (электроды БТ):</strong> <strong>эмиттер (E), база (B), коллектор (C)</strong>.</li>
            <li><strong>Ошибка №4 (<code>y₂₂</code>):</strong> индекс <code>2</code> = выход → <code>y₂₂ = ΔI_вых / ΔU_вых</code> — строго <strong>выходная проводимость</strong> (в старой шпаргалке было ошибочно «входная»).</li>
            <li><strong>Ошибка №5 (носители в JFET):</strong> ток стока ПТ создают <strong>основные носители заряда</strong> (прибор униполярный!).</li>
          </ul>
        `
      }
    ]
  },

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

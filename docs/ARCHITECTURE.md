# Архитектура, схемы данных и состояние

Приложение построено как классический multi-page static site на Vanilla JS (IIFE без модулей ES, данные передаются через `window.*`).

---

## 1. Порядок загрузки скриптов

### `index.html` (Тренажёр)
```html
<script src="diagrams.js"></script>
<script src="questions.js"></script>
<script src="generated_questions.js"></script>
<script src="notes.js"></script>
<script src="problems.js"></script>
<script src="app.js"></script>
```
`app.js` ожидает, что все data-файлы уже положили свои глобалы в `window`.

### `theory.html` (Учебник)
```html
<script src="diagrams.js"></script>
<script src="theory_diagrams.js?v=..."></script>
<script src="theory_graphs.js?v=..."></script>
<script src="theory_data_1.js?v=..."></script>
<script src="theory_data_2.js?v=..."></script>
<script src="theory_data_3.js?v=..."></script>
<script src="theory.js?v=..."></script>
```
> При обновлении файлов учебника инкрементируйте `?v=N` в `theory.html` — это сбрасывает кэш Safari и GitHub Pages (`max-age=600`).

---

## 2. Глобальные структуры `window.*`

| Глобал | Файл | Тип / объём |
| --- | --- | --- |
| `window.EP_DIAGRAMS` | `diagrams.js` | `Record<string, string>` (29 SVG) |
| `window.EP_TOPICS` | `questions.js` | `Array<Topic>` (6 тем) |
| `window.EP_QUESTIONS` | `questions.js` | `Array<Question>` (140 вопросов, ID `1..140`) |
| `window.EP_TICKETS` | `questions.js` | `Array<Ticket>` (12 билетов по 20 ID) |
| `window.EP_GENERATED_QUESTIONS` | `generated_questions.js` | `Array<Question>` (80 вопросов, ID `1001..1080`) |
| `window.EP_NOTES` | `notes.js` | `Array<NoteSection>` (19 разделов) |
| `window.EP_QUESTION_NOTE_MAP` | `notes.js` | `Record<number, string>` (140 привязок `qId → noteId`) |
| `window.EP_PROBLEMS` | `problems.js` | `Array<Problem>` (5 расчётных задач) |
| `window.EP_THEORY_DIAGRAMS` | `theory_diagrams.js` + `theory_graphs.js` | `Record<string, string>` (22+ SVG) |
| `window.EP_THEORY_GRAPH_POINTS` | `theory_graphs.js` | `Record<string, Array<Point>>` (17 легенд) |
| `window.EP_THEORY_PARTS` | `theory_data_1..3.js` | `Array<TheoryPart>` (12 частей) |

---

## 3. Схемы ключевых объектов

### Вопрос (`EP_QUESTIONS` / `EP_GENERATED_QUESTIONS`)
```js
{
  id: 1,                     // number: 1..140 (база) или 1001..1080 (сгенерированные)
  topic: 'semiconductors',   // один из 6 id из EP_TOPICS:
                             // 'semiconductors' | 'pn_junction' | 'diodes' |
                             // 'bjt' | 'bjt_circuits' | 'fet_thyristors'
  question: 'Текст вопроса', // ОБЯЗАТЕЛЬНО `question` (НЕ `text`!)
  options: ['...'],          // Array<string> или Array<{ label, diagram }> при optionsAreDiagrams: true
  correct: 3,                // number (если multi !== true) или number[] (если multi === true)
  multi: false,              // опционально: множественный выбор
  explanation: 'Пояснение',  // строка с разбором
  diagram: 'band_acceptor',  // опционально: ключ из window.EP_DIAGRAMS
  optionsAreDiagrams: false, // опционально: варианты — карточки со схемами
  wideOptions: false,        // опционально: широкая сетка для диаграмм-вариантов
  pdfFix: '...'              // опционально: пометка об исправлении ошибки из PDF
}
```
> В `app.js` `QUESTION_MAP` объединяет `EP_QUESTIONS` и `EP_GENERATED_QUESTIONS`, но статистика «Изучено верно X / 140» считается строго по `BASE_QUESTION_IDS` (`EP_QUESTIONS`), чтобы процент не выходил за 100%.

### Расчётная задача (`EP_PROBLEMS`)
```js
{
  id: 'zener_stabilizer',
  number: 1,
  category: 'Диоды и стабилитроны',
  source: 'Конспект лекций, стр. 19–20',
  title: '...',
  shortDesc: '...',
  noteSectionId: 'diode_zener', // опционально: ссылка на раздел в notes.js
  formulas: ['...'],            // шпаргалка формул в <details>
  examNotes: ['...'],           // заметки и ловушки на зачёте (под разбором)
  defaultVariant() { /* точные числа из конспекта, isLecture: true */ },
  generateVariant() { /* случайный пресет, isLecture: false */ },
  solve(v) { /* расчёт всех промежуточных и итоговых величин */ },
  getGiven(v) { /* Array<string> — блок «Дано» */ },
  getTaskText(v) { /* строка задания */ },
  renderDiagram(v) { /* динамическая SVG-схема */ },
  getInputs(v) {
    // Array<{ id, label, unit?, type: 'number'|'choice', placeholder?,
    //         expected: number|number[]|string, tolerancePct?, toleranceAbs?,
    //         options?, displayExpected }>
  },
  getSteps(v) {
    // Array<{ title: string, explanation?: string, formula: string }>
  }
}
```
Проверка числовых ответов в `app.js` (`isFieldCorrect`):
- Принимает и точку, и запятую (`153,8` / `153.8`), игнорирует пробелы.
- Поддерживает массив допустимых эталонов в `expected` (например, точный и приближённый расчёт, или расчётный и стандартный E24).
- Допуск: `Math.max(Math.abs(exp) * (tolerancePct / 100), toleranceAbs || 0, 0.05)`.

---

## 4. Состояние и `localStorage`

Обе страницы (`index.html` и `theory.html`) используют **один общий ключ** `ep_pdd_trainer_v1` для синхронизации темы и хранения прогресса:

```js
// Ключ: 'ep_pdd_trainer_v1'
{
  theme: 'light',            // 'light' | 'dark'
  shuffleOptions: true,
  instantFeedbackExam: true,
  randomTimer: true,
  progress: {},              // { [questionId]: { status: 'correct'|'wrong', attempts: number } }
  bookmarks: [],             // number[]
  tickets: {},               // { [ticketId]: { bestScore, lastScore, passed, lastPassed, timeSec, date } }
  randomHistory: [],         // до 8 последних попыток
  problemsSolved: {}         // { [problemId]: { solved: boolean, attempts: number, variantsSolved: number } }
}
```

Дополнительный ключ только для `theory.html`:
- `ep_theory_checklist_v1` — состояние чекбоксов итогового чеклиста.

**Anti-FOUC темы:** в `<head>` обеих страниц встроен короткий inline-скрипт, который до загрузки CSS читает `ep_pdd_trainer_v1` и выставляет `document.documentElement.setAttribute('data-theme', 'dark')`.

---

## 5. Режимы тренажёра (`index.html` / `app.js`)

Переменная `activeTab` принимает значения:
- `'training'` — главная со статистикой, 6 карточками тем, кнопками «Все 140», «Со схемами (22)», «Конспект-шпаргалка», «Сгенерированные по конспекту (80)».
- `'tickets'` — 12 билетов по 20 вопросов (экзамен 20 минут, зачёт от `12/20`).
- `'random'` — случайные 20 вопросов с опциональным таймером и историей попыток.
- `'problems'` — каталог 5 расчётных задач (`activeProblemId === null`) или рабочее пространство задачи (`activeProblemId !== null`).

Модалки в `index.html`:
- `#searchModal` (`Ctrl+K`) — поиск по вопросам.
- `#notesModal` — встроенный конспект-шпаргалка с переходом к конкретному разделу (`openNotesModal(sectionId)`).
- `#zoomModal` — лайтбокс увеличения SVG-схем (`openZoomModal(title, svgHtml)`).

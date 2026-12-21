# Руководство по разработке, грабли и QA-чеклист

Этот файл фиксирует правила изменений и уроки из реальных багов проекта, чтобы новый агент не наступал на те же грабли.

---

## 1. Как безопасно добавлять контент

### Добавить тестовые вопросы
- **В основную базу (СЭО):** редактировать `questions.js` (`window.EP_QUESTIONS`), использовать уникальный числовой `id`, валидный `topic` из `window.EP_TOPICS`, и при необходимости привязать раздел шпаргалки в `window.EP_QUESTION_NOTE_MAP` (`notes.js`).
- **В сгенерированные по конспекту:** редактировать `generated_questions.js` (`window.EP_GENERATED_QUESTIONS`), использовать `id >= 1001` (чтобы не пересекаться с `1..140`).
- Обязательно использовать поле **`question`** (не `text`!).

### Добавить расчётную задачу
- Добавить объект в массив `window.EP_PROBLEMS` в `problems.js` (схема описана в [ARCHITECTURE.md](./ARCHITECTURE.md)).
- Для SVG-схем использовать **только** `currentColor` и CSS-переменные (`var(--surface-diagram, #fff)`, `var(--primary, #2563eb)`, `var(--text-muted, #64748b)`, `var(--border, #cbd5e1)`), чтобы схемы читались в обеих темах.
- Для подбора стандартного номинала балластного резистора используется `ceilE24(ohms)` (округление вверх по ряду E24).
- Все числа внутри `getSteps(v)` должны вычисляться из аргумента `v` (не хардкодиться), чтобы «🎲 Новый вариант» генерировал корректный пошаговый разбор.

### Добавить раздел/график в учебник (`theory.html`)
- Текст и структура: `theory_data_1.js` / `theory_data_2.js` / `theory_data_3.js`.
- Схемы и графики: `theory_diagrams.js` / `theory_graphs.js`.
- После правок CSS/JS учебника **обязательно поднять `?v=N`** в `theory.html`.

---

## 2. Известные грабли (из истории коммитов)

1. **Поле `question` vs `text` (`126d03f`):**  
   `app.js` рендерит `q.question`. Запись текста в `q.text` приводит к `undefined` на экране без ошибок в консоли.
2. **Частичная перезапись `localStorage` между страницами (`495e58e`):**  
   `theory.js` и `app.js` пишут в один ключ `ep_pdd_trainer_v1`. При записи темы из `theory.js` нужно мёржить с полным `base`-объектом (все ключи: `progress`, `bookmarks`, `tickets`, `randomHistory`, `problemsSolved`), а в `app.js` — безопасно инициализировать отсутствующие поля при чтении `loadStore()`.
3. **Переполнение процента базы (`a91810b`):**  
   Ответы на сгенерированные вопросы (`id >= 1001`) сохраняются в `store.progress`, поэтому счётчик «Изучено верно X / 140» обязан фильтровать по `BASE_QUESTION_IDS`.
4. **Кэш Safari и GitHub Pages (`c2f0984`):**  
   GitHub Pages отдаёт `cache-control: max-age=600`. Для критичных правок в `theory.html` обновляйте query-параметр `?v=N`.
5. **Перекрытие топбара на половине экрана (`dedb8d5`):**  
   Проверяйте вёрстку не только на `1440px` и `375px`, но и на промежуточной ширине `681–820px`.
6. **Мигание светлой темы при переходе `index.html ↔ theory.html` (`e77504b`):**  
   Не удаляйте inline `<script>` в `<head>` обеих страниц, выставляющий `data-theme="dark"` до рендера.

---

## 3. Обязательный QA-чеклист перед коммитом

Перед каждым `git commit` и `git push` прогнать:

### Шаг 1. Синтаксис всех JS-файлов
```bash
for f in app.js diagrams.js questions.js generated_questions.js notes.js problems.js theory.js theory_diagrams.js theory_graphs.js theory_data_1.js theory_data_2.js theory_data_3.js; do
  node --check "$f" || exit 1
done
```

### Шаг 2. Валидация схем данных и отсутствие `undefined`/`NaN`
```bash
node -e '
global.window = {};
for (const f of ["diagrams.js","questions.js","generated_questions.js","notes.js","problems.js"]) require("./" + f);
const topics = new Set(window.EP_TOPICS.map(t => t.id));
for (const q of [...window.EP_QUESTIONS, ...window.EP_GENERATED_QUESTIONS]) {
  if (!q.question || !topics.has(q.topic) || !Array.isArray(q.options) || q.options.length < 2) {
    throw new Error("Invalid question: " + q.id);
  }
}
const bad = /undefined|NaN|Infinity/;
for (const p of window.EP_PROBLEMS) {
  for (const v of [p.defaultVariant(), p.generateVariant(), p.generateVariant()]) {
    for (const st of p.getSteps(v)) {
      if (!st.title || !st.formula || bad.test(st.title + (st.explanation || "") + st.formula)) {
        throw new Error("Invalid step in " + p.id);
      }
    }
  }
}
console.log("DATA OK");
'
```

### Шаг 3. Проверка в браузере (обязательно при UI-правках)
- Поднять локальный сервер (`python3 -m http.server 8765 --bind 127.0.0.1`).
- Прокликать изменённый сценарий в браузере, проверить консоль на отсутствие ошибок и отсутствие `undefined` на экране.
- Проверить светлую и тёмную темы.

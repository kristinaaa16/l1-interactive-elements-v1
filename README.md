# l1-interactive-elements-v1 — Основы алгоритмизации (доп. сессия)

Форма с валидацией и вычислением выражения из двух однозначных операндов.

- `index.html` — разметка формы, подключены стили и скрипты (задача 1)
- `styles/app.css` — стили для `.error` и `button:hover` (задача 2)
- `utils.js` — функции `validateEquation()` (задача 3) и `calcEquation()` (задача 4)
- `tests/tests.spec.js` — тесты задания (Playwright)

## Запуск тестов

```bash
npm install
npx playwright install chromium
npx playwright test
```

Все 4 теста задания (step1–step4) проходят.

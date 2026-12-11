# Лабораторна робота №3. Модульне тестування програмного коду за допомогою Vitest

**Студент:** Ушаков Ростислав
**Група:** ПІ:6.1213-пі-с2
**Репозиторій:** https://github.com/RuinedRipper/software-quality

## 1. Мета роботи

Ознайомитися з принципами модульного тестування, навчитися створювати unit tests за допомогою Vitest за схемою Arrange–Act–Assert, застосовувати параметризовані тести та техніки тест-дизайну (Equivalence Partitioning, Boundary Value Analysis), а також аналізувати Code Coverage.

## 2. Середовище

| Інструмент | Версія |
|---|---|
| Node.js | v24.12.0 |
| npm | [результат npm -v] |
| Vitest | 5.0.3 |
| Coverage provider | v8 |

Залежності встановлено командою `npm install`. Тести запускаються командою `npm test`, coverage — командою `npm run coverage`.

## 3. Test Basis

| Функція | Правило |
|---|---|
| `calculateDiscount(price, percent)` | price ≥ 0; 0 ≤ percent ≤ 100; результат = price − price × percent / 100; інакше Error |
| `validateQuantity(quantity)` | quantity — ціле число, 1 ≤ quantity ≤ 10 → `true`, інакше `false` |
| `getShippingCost(total)` | total < 0 → Error; 0 ≤ total < 1000 → 100; total ≥ 1000 → 0 |

## 4. Тестові сценарії

### 4.1. calculateDiscount

| № | Тест | price | percent | Expected |
|---|---|---|---|---|
| 1 | returns 150 for price 200 and discount 25% | 200 | 25 | 150 |
| 2 | returns 200 for price 200 and discount 0% (нижня межа) | 200 | 0 | 200 |
| 3 | returns 0 for price 200 and discount 100% (верхня межа) | 200 | 100 | 0 |
| 4 | throws error for negative price | -20 | 10 | Error: Price must be a non-negative number |
| 5 | throws error for discount above 100 (додаткове завдання) | 200 | 101 | Error: Discount must be between 0 and 100 |

Для перевірки помилок використано `toThrow()`. Виклик функції передається всередині стрілкової функції `() => calculateDiscount(...)`, щоб Vitest сам викликав її та перехопив виняток, а не отримав помилку до початку перевірки.

### 4.2. validateQuantity

**Класи еквівалентності:**

| Значення | Клас | Expected |
|---|---|---|
| quantity < 1 | Invalid | false |
| 1 ≤ quantity ≤ 10, ціле | Valid | true |
| quantity > 10 | Invalid | false |
| не ціле число | Invalid | false |

**Аналіз граничних значень (BVA):** межі 1 і 10, тому перевірено значення 0, 1, 2 та 9, 10, 11, а також 1.5 для правила про ціле число.

| quantity | Expected |
|---|---|
| 0 | false |
| 1 | true |
| 2 | true |
| 9 | true |
| 10 | true |
| 11 | false |
| 1.5 | false |

Тести параметризовано через `test.for()`, оскільки структура перевірки однакова, змінюються лише `quantity` та `expected`. Це дозволяє не писати 7 однакових тестів.

### 4.3. getShippingCost

| Тест | total | Expected |
|---|---|---|
| returns 100 for total below 1000 | 999 | 100 |
| returns 0 for total equal to 1000 | 1000 | 0 |
| throws error for negative total | -1 | Error: Total must be a non-negative number |

Значення 999 та 1000 перевіряють межу 1000, значення -1 — недопустимий клас еквівалентності.

## 5. Результат запуску тестів

Усі тести пройдено успішно (**PASS**), тестів зі статусом FAIL немає.

| Показник | Значення |
|---|---|
| Test Files | 1 passed (1) |
| Tests | 15 passed (15) |
| calculateDiscount | 5 |
| validateQuantity | 7 |
| getShippingCost | 3 |

![alt text](<Image 1.png>)

## 6. Coverage Report

### 6.1. До додаткового тесту (14 тестів)

| Statements | Branches | Functions | Lines | Uncovered Line #s |
|---|---|---|---|---|
| 90.9% | 94.44% | 100% | 90.9% | 13 |

Не було виконано рядок 13: `throw new Error('Discount must be between 0 and 100')`. Жоден тест не передавав `percent` поза діапазоном 0–100, тому ця гілка ні разу не виконалася.

![alt text](<Image 2.png>)

### 6.2. Після додаткового тесту (15 тестів)

Додано тест `throws error for discount above 100` (price = 200, percent = 101), який виконує гілку з помилкою для неправильного percent.

| Statements | Branches | Functions | Lines | Uncovered Line #s |
|---|---|---|---|---|
| 100% (11/11) | 100% (18/18) | 100% (3/3) | 100% (11/11) | — |

HTML Coverage Report (`coverage/index.html`):

![alt text](<Image 4.png>)
Детальний звіт по файлу `shop-utils.js` (усі рядки виконано, непокритих блоків немає):

![alt text](<Image 3.png>)

### 6.3. Пояснення показників

- **Statements** — частка інструкцій, які виконувалися під час тестів.
- **Branches** — частка гілок умов (`if`, `||`, `&&`), які були виконані.
- **Functions** — частка викликаних функцій.
- **Lines** — частка виконаних рядків коду.

HTML-звіт показує, які саме частини коду були або не були виконані, тому він інформативніший за прості відсотки. До додаткового тесту непокритий рядок 13 був підсвічений червоним, після нього підсвічування зникло, а кількість виконань кожного рядка видно в лівій колонці.

## 7. Аналіз

Усі тести завершилися зі статусом PASS, код у `src/shop-utils.js` не змінювався.

Coverage 100% не означає відсутність дефектів. Coverage показує лише те, який код виконувався під час тестів, але не доводить, що тестові дані правильні, що Expected Result правильний і що враховано всі вимоги. Наприклад, у тестах не перевірялися значення `NaN` та `Infinity`, хоча умови з `Number.isFinite()` формально покриті.

## 8. Висновки

У роботі створено 15 unit tests для трьох функцій модуля `shop-utils.js`. Застосовано схему Arrange–Act–Assert, групування через `describe()`, перевірку винятків через `toThrow()`, параметризовані тести через `test.for()`, а також Equivalence Partitioning і Boundary Value Analysis для вибору тестових даних. За допомогою Coverage Report знайдено непокриту гілку (рядок 13) і додано тест, що довів покриття до 100%. Також зафіксовано, що Coverage є інструментом пошуку неперевіреного коду, а не показником якості програмного продукту.
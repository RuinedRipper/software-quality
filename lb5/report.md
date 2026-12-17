# Лабораторна робота №5. Інтеграційне тестування

**Студент:** Ушаков Ростислав
**Група:** ПІ:6.1213-пі-с2
**Репозиторій:** https://github.com/RuinedRipper/software-quality

## Мета роботи
 
Навчитися розмежовувати Component Testing, Component Integration Testing та System Integration Testing, розробляти інтеграційні тести й перевіряти успішні та помилкові сценарії взаємодії компонентів між собою та із зовнішньою HTTP-системою.
 
## 1. Component Integration Testing
 
### Test Object
 
`CartService <-> shop-utils`
 
### Scenario 1 — Discount
 
Test Data: два товари з цінами 100 і 200; знижка 10%.
 
Expected Result: `270`
 
Actual Result: `270`
 
Result: `Pass`
 
### Scenario 2 — Invalid Discount
 
Test Data: товар із ціною 100; знижка 110%.
 
Expected Result: `Discount must be between 0 and 100`
 
Actual Result: `Error: Discount must be between 0 and 100`
 
Result: `Pass`
 
## 2. System Integration Testing
 
### Test Object
 
`ExternalEchoGateway <-> Postman Echo`
 
### Test Data
 
- orderId = `ORD-001`;
- total = `270`.
 
### Expected Result
 
```json
{ "orderId": "ORD-001", "total": 270 }
```
 
### Actual Result
 
```json
{ "orderId": "ORD-001", "total": 270 }
```
 
Result: `Pass`
 
## 3. Експеримент без інтернету
 
Після виконання `npx vitest run`: 17 passed, 1 failed.
 
System Integration Test повернув помилку `TypeError: fetch failed` (`getaddrinfo ENOTFOUND postman-echo.com`). Unit та Component Integration Tests пройшли, бо не потребують мережі. Отже, збій спричинений відсутністю з’єднання в тестовому середовищі, а не помилкою в коді.
 
## 4. Порівняння рівнів тестування
 
| Ознака | Component Test | Component Integration | System Integration |
|---|---|---|---|
| Приклад | `calculateDiscount()` | `CartService <-> calculateDiscount()` | Gateway <-> Postman Echo |
| Межа | окремий компонент | компоненти власної системи | власна та зовнішня системи |
| Network | ні | ні | так |
| External service | ні | ні | так |
| Швидкість | висока | висока | залежить від мережі |
| Причини Fail | менше | більше | найбільше |
 
## Висновки
 
Під час роботи було створено `CartService` та `ExternalEchoGateway`. Component Integration Tests без mock-функцій перевірили спільну роботу `CartService` і `calculateDiscount()`, зокрема обчислення суми зі знижкою та передавання помилки коду, що викликав метод. Обидва тести мають статус Pass. System Integration Test перевірив обмін даними з Postman Echo через HTTP: за наявності мережі він отримав статус Pass, а без неї — Fail. Оскільки результат залежить від мережі, DNS і доступності сервісу, невдале виконання потребує аналізу та не завжди свідчить про дефект у коді.
 
## Відповіді на контрольні питання
 
1. **Що таке Integration Testing?** Це перевірка взаємодії компонентів або систем: передавання даних, викликів та обробки помилок.
2. **Що є Test Object у Component Integration Testing?** Взаємодія компонентів та інтерфейс між ними, тут `CartService <-> shop-utils`.
3. **Чим Component Test відрізняється від Component Integration Test?** Перший досліджує компонент ізольовано, другий — роботу кількох компонентів разом.
4. **Чому успішні Unit Tests не гарантують правильної взаємодії?** Справні окремо частини можуть передавати одна одній хибні аргументи чи формати даних, порушувати порядок викликів або губити помилки.
5. **Чому `calculateDiscount()` не підміняється mock-функцією?** Бо потрібно перевірити реальну взаємодію. Із mock тестувався б лише `CartService` з припущенням про поведінку функції.
6. **Чому negative integration test може завершитися Pass?** Помилка в такому сценарії очікувана, і тест успішний, якщо фактичний результат їй відповідає.
7. **Що таке System Integration Testing?** Це перевірка взаємодії системи із зовнішніми системами чи сервісами.
8. **Чим воно відрізняється від Component Integration Testing?** Воно охоплює межу із зовнішньою, окремо розгорнутою системою та залежить від мережі й середовища.
9. **Для чого тест може мати timeout?** Щоб обмежити час очікування відповіді: після його перевищення тест отримує Fail, а не зависає.
10. **Які зовнішні фактори можуть впливати на System Integration Test?** Інтернет-з’єднання, DNS, VPN, proxy, firewall, доступність і швидкість сервісу, ліміти запитів, TLS-сертифікати та зміни формату відповіді API.
 
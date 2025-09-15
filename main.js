// 1. Константи для параметрів (варіант 7)
const date = "202302";     // рік + місяць (YYYYMM)
const time_period = "m";   // m = місячний період

// 2. Базовий URL
const { URL } = require("url");
const baseUrl = "https://bank.gov.ua/NBUStatService/v1/statdirectory/inflation";

// 3. Створюємо об'єкт URL
const url = new URL(baseUrl);

// 4. Додаємо параметри через searchParams
url.searchParams.append("date", date);
url.searchParams.append("period", time_period);
url.searchParams.append("json", "");

// 5. Виводимо готовий URL у консоль
console.log(url.toString());

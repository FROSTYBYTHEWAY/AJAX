# Практическая работа №1. Надежные AJAX-запросы и состояния UX

## Цель работы

Научиться выполнять асинхронные HTTP-запросы через `fetch` с учетом реальных сценариев эксплуатации: обработки HTTP-ошибок, отмены устаревших запросов, задержки ввода (debounce), таймаутов и отображения всех состояний интерфейса.

## Общие требования к выполнению

Необходимо создать веб-страницу с полем живого поиска и областью вывода карточек по своему варианту.

1. **Запросы и ошибки:** отправка GET-запроса через `fetch` и `async/await` с обязательной проверкой `response.ok` и обработкой статусов 4xx/5xx.
2. **Debounce:** задержка отправки запроса 400 мс после последнего ввода символа.
3. **Отмена запросов:** использование `AbortController` для отмены предыдущего незавершенного запроса при новом вводе.
4. **Таймаут:** прерывание запроса, если сервер не отвечает дольше 5 секунд.
5. **Состояния интерфейса:**
   - ожидание ввода;
   - загрузка (текст или индикатор);
   - пустой результат («Ничего не найдено»);
   - ошибка сети/сервера с кнопкой «Повторить».
6. **Безопасность:** вывод полученных данных через `textContent` без прямой подстановки в `innerHTML`.

## Варианты заданий

| №   | Тема                     | Эндпоинт для поиска                                                | Поля для вывода в карточке                          |
| --- | ------------------------ | ------------------------------------------------------------------ | --------------------------------------------------- |
| 1   | Товары магазина          | `https://dummyjson.com/products/search?q=`                         | `title`, `price`, `rating`                          |
| 2   | Рецепты блюд             | `https://dummyjson.com/recipes/search?q=`                          | `name`, `cuisine`, `prepTimeMinutes`                |
| 3   | Пользователи             | `https://dummyjson.com/users/search?q=`                            | `firstName`, `lastName`, `email`                    |
| 4   | Посты блога              | `https://dummyjson.com/posts/search?q=`                            | `title`, `views`, `tags`                            |
| 5   | Персонажи Rick & Morty   | `https://rickandmortyapi.com/api/character/?name=`                 | `name`, `status`, `species`                         |
| 6   | Локации Rick & Morty     | `https://rickandmortyapi.com/api/location/?name=`                  | `name`, `type`, `dimension`                         |
| 7   | Эпизоды Rick & Morty     | `https://rickandmortyapi.com/api/episode/?name=`                   | `name`, `episode`, `air_date`                       |
| 8   | Сериалы (TVMaze)         | `https://api.tvmaze.com/search/shows?q=`                           | `show.name`, `show.language`, `show.rating.average` |
| 9   | Актеры (TVMaze)          | `https://api.tvmaze.com/search/people?q=`                          | `person.name`, `person.country.name`                |
| 10  | Книги (Open Library)     | `https://openlibrary.org/search.json?q=`                           | `title`, `author_name`, `first_publish_year`        |
| 11  | Авторы (Open Library)    | `https://openlibrary.org/search/authors.json?q=`                   | `name`, `top_work`, `work_count`                    |
| 12  | Страны по названию       | `https://restcountries.com/v3.1/name/`                             | `name.common`, `capital`, `population`              |
| 13  | Страны по столице        | `https://restcountries.com/v3.1/capital/`                          | `name.common`, `region`, `area`                     |
| 14  | Страны по языку          | `https://restcountries.com/v3.1/lang/`                             | `name.common`, `subregion`, `population`            |
| 15  | Новости космоса          | `https://api.spaceflightnewsapi.net/v4/articles/?search=`          | `title`, `news_site`, `published_at`                |
| 16  | Космические блоги        | `https://api.spaceflightnewsapi.net/v4/blogs/?search=`             | `title`, `news_site`, `published_at`                |
| 17  | Отчеты МКС               | `https://api.spaceflightnewsapi.net/v4/reports/?search=`           | `title`, `news_site`, `published_at`                |
| 18  | Картины (Art Institute)  | `https://api.artic.edu/api/v1/artworks/search?q=`                  | `title`, `id`, `api_model`                          |
| 19  | Репозитории GitHub       | `https://api.github.com/search/repositories?q=`                    | `full_name`, `stargazers_count`, `language`         |
| 20  | Пользователи GitHub      | `https://api.github.com/search/users?q=`                           | `login`, `id`, `html_url`                           |
| 21  | Университеты мира        | `http://universities.hipolabs.com/search?name=`                    | `name`, `country`, `web_pages`                      |
| 22  | Коктейли (CocktailDB)    | `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=`        | `strDrink`, `strCategory`, `strAlcoholic`           |
| 23  | Блюда (MealDB)           | `https://www.themealdb.com/api/json/v1/1/search.php?s=`            | `strMeal`, `strCategory`, `strArea`                 |
| 24  | Аниме (Jikan API)        | `https://api.jikan.moe/v4/anime?q=`                                | `title`, `score`, `episodes`                        |
| 25  | Манга (Jikan API)        | `https://api.jikan.moe/v4/manga?q=`                                | `title`, `score`, `chapters`                        |
| 26  | Персонажи аниме (Jikan)  | `https://api.jikan.moe/v4/characters?q=`                           | `name`, `favorites`, `mal_id`                       |
| 27  | Города (Open-Meteo Geo)  | `https://geocoding-api.open-meteo.com/v1/search?name=`             | `name`, `country`, `population`                     |
| 28  | Шутки (JokeAPI)          | `https://v2.jokeapi.dev/joke/Any?amount=5&contains=`               | `category`, `setup`/`joke`, `type`                  |
| 29  | Цитаты (DummyJSON)       | `https://dummyjson.com/quotes?limit=30` _(клиентский фильтр)_      | `quote`, `author`, `id`                             |
| 30  | Задачи (JSONPlaceholder) | `https://jsonplaceholder.typicode.com/todos` _(клиентский фильтр)_ | `title`, `completed`, `userId`                      |

## Пример выполнения (Вариант 1 — Товары магазина)

### Файл `index.html`

```html
<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Вариант 1 — Поиск товаров</title>
    <style>
      body {
        font-family: sans-serif;
        max-width: 640px;
        margin: 24px auto;
        padding: 0 16px;
      }
      input {
        width: 100%;
        padding: 10px;
        font-size: 16px;
        box-sizing: border-box;
      }
      .status {
        margin: 12px 0;
        color: #555;
      }
      .error {
        color: #c0392b;
      }
      .card {
        border: 1px solid #ddd;
        border-radius: 6px;
        padding: 12px;
        margin-bottom: 10px;
      }
      button {
        margin-left: 8px;
        padding: 4px 10px;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <input
      id="searchInput"
      type="search"
      placeholder="Введите название товара (например, phone)..."
    />
    <div id="status" class="status">Введите запрос для поиска</div>
    <div id="results"></div>

    <script src="app.js"></script>
  </body>
</html>
```

### Файл `app.js`

```javascript
const API_URL =
  "[https://dummyjson.com/products/search?q=](https://dummyjson.com/products/search?q=)";
const input = document.getElementById("searchInput");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

let currentController = null;
let debounceTimer = null;

function setStatus(text, isError = false, onRetry = null) {
  statusEl.textContent = text;
  statusEl.className = isError ? "status error" : "status";

  if (onRetry) {
    const btn = document.createElement("button");
    btn.textContent = "Повторить";
    btn.addEventListener("click", onRetry);
    statusEl.appendChild(btn);
  }
}

function renderProducts(products) {
  resultsEl.replaceChildren();

  if (products.length === 0) {
    setStatus("Ничего не найдено");
    return;
  }

  setStatus(`Найдено товаров: ${products.length}`);
  const fragment = document.createDocumentFragment();

  for (const item of products) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("strong");
    title.textContent = item.title;

    const meta = document.createElement("div");
    meta.textContent = `Цена: $${item.price} | Рейтинг: ${item.rating}`;

    card.append(title, meta);
    fragment.appendChild(card);
  }

  resultsEl.appendChild(fragment);
}

async function fetchProducts(query) {
  if (currentController) {
    currentController.abort();
  }

  currentController = new AbortController();
  const timeoutId = setTimeout(() => currentController.abort("timeout"), 5000);

  resultsEl.replaceChildren();
  setStatus("Загрузка...");

  try {
    const url = `${API_URL}${encodeURIComponent(query)}`;
    const response = await fetch(url, { signal: currentController.signal });

    if (!response.ok) {
      throw new Error(`Ошибка сервера: HTTP ${response.status}`);
    }

    const data = await response.json();
    renderProducts(data.products || []);
  } catch (err) {
    if (err.name === "AbortError") {
      if (currentController.signal.reason === "timeout") {
        setStatus("Превышено время ожидания (5 сек).", true, () =>
          fetchProducts(query),
        );
      }
      return;
    }

    const message = err.message.startsWith("Ошибка сервера")
      ? err.message
      : "Сетевая ошибка. Проверьте подключение.";

    setStatus(message, true, () => fetchProducts(query));
  } finally {
    clearTimeout(timeoutId);
  }
}

input.addEventListener("input", (e) => {
  const query = e.target.value.trim();
  clearTimeout(debounceTimer);

  if (!query) {
    if (currentController) currentController.abort();
    resultsEl.replaceChildren();
    setStatus("Введите запрос для поиска");
    return;
  }

  debounceTimer = setTimeout(() => fetchProducts(query), 400);
});
```

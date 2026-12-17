# Практическая работа. Архитектура AJAX-приложения: модули, пагинация и кэширование

## Цель работы

Собрать законченное клиентское AJAX-приложение, объединяющее все ключевые механики курса: разделение кода на слой API и слой UI (ES-модули), постраничную загрузку данных (пагинацию), кэширование ответов и надежную обработку ошибок.

## Общие требования к выполнению

Студент разрабатывает каталог сущностей по своему варианту с модульной структурой (`index.html`, `api.js`, `app.js`).

1. **Разделение на модули:**
   - `api.js` — только работа с сетью (`fetch`, проверка `response.ok`, кэширование, `AbortSignal`), без обращений к DOM.
   - `app.js` — управление состоянием интерфейса, событиями и рендером DOM.
2. **Пагинация:** вывод данных порциями (например, по 6 или 10 элементов) с кнопками «Назад» / «Вперед» или кнопкой «Показать еще» и отображением номера текущей страницы.
3. **Кэширование:** сохранение уже загруженных страниц в `Map` (в памяти) или `sessionStorage`. При возврате на ранее открытую страницу повторный HTTP-запрос на сервер отправляться не должен (проверяется через DevTools → Network).
4. **Живой поиск (интеграция с Занятием 1):** поле фильтрации с debounce 400 мс и отменой предыдущего запроса через `AbortController`. При изменении поискового запроса пагинация сбрасывается на первую страницу.
5. **Состояния UX:** индикатор загрузки, пустое состояние («Ничего не найдено»), сообщение об ошибке с кнопкой «Повторить» и блокировка кнопок пагинации на границах (первая/последняя страница).

> **Важно:** так как используются ES-модули (`<script type="module" src="app.js">`), страницу необходимо открывать через локальный сервер (например, Live Server в VS Code), а не напрямую по протоколу `file://`.

## Варианты заданий

| №   | Тема каталога               | API и параметры пагинации                                                  | Поля карточки                                |
| --- | --------------------------- | -------------------------------------------------------------------------- | -------------------------------------------- |
| 1   | Каталог товаров             | `https://dummyjson.com/products?limit=6&skip=`                             | `title`, `price`, `category`                 |
| 2   | Каталог рецептов            | `https://dummyjson.com/recipes?limit=6&skip=`                              | `name`, `cuisine`, `difficulty`              |
| 3   | База пользователей          | `https://dummyjson.com/users?limit=6&skip=`                                | `firstName`, `lastName`, `company.name`      |
| 4   | Лента постов                | `https://dummyjson.com/posts?limit=6&skip=`                                | `title`, `views`, `tags`                     |
| 5   | Сборник цитат               | `https://dummyjson.com/quotes?limit=8&skip=`                               | `quote`, `author`, `id`                      |
| 6   | Список задач                | `https://dummyjson.com/todos?limit=8&skip=`                                | `todo`, `completed`, `userId`                |
| 7   | Комментарии                 | `https://dummyjson.com/comments?limit=8&skip=`                             | `body`, `user.username`, `likes`             |
| 8   | Персонажи Rick & Morty      | `https://rickandmortyapi.com/api/character?page=`                          | `name`, `status`, `species`                  |
| 9   | Локации Rick & Morty        | `https://rickandmortyapi.com/api/location?page=`                           | `name`, `type`, `dimension`                  |
| 10  | Эпизоды Rick & Morty        | `https://rickandmortyapi.com/api/episode?page=`                            | `name`, `episode`, `air_date`                |
| 11  | Новости космоса             | `https://api.spaceflightnewsapi.net/v4/articles/?limit=6&offset=`          | `title`, `news_site`, `published_at`         |
| 12  | Блоги о космосе             | `https://api.spaceflightnewsapi.net/v4/blogs/?limit=6&offset=`             | `title`, `news_site`, `published_at`         |
| 13  | Отчеты МКС                  | `https://api.spaceflightnewsapi.net/v4/reports/?limit=6&offset=`           | `title`, `news_site`, `published_at`         |
| 14  | Покемоны (PokéAPI)          | `https://pokeapi.co/api/v2/pokemon?limit=8&offset=`                        | `name`, `url`                                |
| 15  | Ягоды (PokéAPI)             | `https://pokeapi.co/api/v2/berry?limit=8&offset=`                          | `name`, `url`                                |
| 16  | Картины (Art Institute)     | `https://api.artic.edu/api/v1/artworks?limit=6&page=`                      | `title`, `artist_title`, `date_display`      |
| 17  | Аниме (Jikan API)           | `https://api.jikan.moe/v4/anime?limit=6&page=`                             | `title`, `score`, `year`                     |
| 18  | Манга (Jikan API)           | `https://api.jikan.moe/v4/manga?limit=6&page=`                             | `title`, `score`, `chapters`                 |
| 19  | Посты (JSONPlaceholder)     | `https://jsonplaceholder.typicode.com/posts?_limit=6&_page=`               | `title`, `body`, `id`                        |
| 20  | Альбомы (JSONPlaceholder)   | `https://jsonplaceholder.typicode.com/albums?_limit=8&_page=`              | `title`, `userId`, `id`                      |
| 21  | Задачи (JSONPlaceholder)    | `https://jsonplaceholder.typicode.com/todos?_limit=8&_page=`               | `title`, `completed`, `id`                   |
| 22  | Фото (JSONPlaceholder)      | `https://jsonplaceholder.typicode.com/photos?_limit=6&_page=`              | `title`, `albumId`, `thumbnailUrl`           |
| 23  | Книги JS (Open Library)     | `https://openlibrary.org/search.json?q=javascript&limit=6&page=`           | `title`, `author_name`, `first_publish_year` |
| 24  | Книги Python (Open Library) | `https://openlibrary.org/search.json?q=python&limit=6&page=`               | `title`, `author_name`, `first_publish_year` |
| 25  | Книги Web (Open Library)    | `https://openlibrary.org/search.json?q=web&limit=6&page=`                  | `title`, `author_name`, `first_publish_year` |
| 26  | Репозитории JS (GitHub)     | `https://api.github.com/search/repositories?q=javascript&per_page=6&page=` | `full_name`, `stargazers_count`, `language`  |
| 27  | Репозитории React (GitHub)  | `https://api.github.com/search/repositories?q=react&per_page=6&page=`      | `full_name`, `stargazers_count`, `language`  |
| 28  | Пивоварни США (OpenBrewery) | `https://api.openbrewerydb.org/v1/breweries?per_page=6&page=`              | `name`, `city`, `brewery_type`               |
| 29  | Сериалы (TVMaze)            | `https://api.tvmaze.com/shows?page=` (слайс по 8 на клиенте)               | `name`, `language`, `rating.average`         |
| 30  | Товары: красота             | `https://dummyjson.com/products/category/beauty?limit=4&skip=`             | `title`, `price`, `rating`                   |

## Пример выполнения (Вариант 1 — Каталог товаров)

### Файл `index.html`

```html
<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Вариант 1 — Каталог с пагинацией и кэшем</title>
    <style>
      body {
        font-family: sans-serif;
        max-width: 720px;
        margin: 24px auto;
        padding: 0 16px;
      }
      input {
        width: 100%;
        padding: 10px;
        font-size: 15px;
        box-sizing: border-box;
        margin-bottom: 12px;
      }
      .status {
        margin-bottom: 12px;
        color: #555;
      }
      .error {
        color: #c0392b;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
        gap: 12px;
      }
      .card {
        border: 1px solid #ddd;
        border-radius: 6px;
        padding: 12px;
      }
      .pager {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 16px;
      }
      button {
        padding: 6px 12px;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <input id="searchInput" type="search" placeholder="Поиск товаров..." />
    <div id="status" class="status">Загрузка...</div>
    <div id="grid" class="grid"></div>

    <div class="pager">
      <button id="prevBtn" disabled>Назад</button>
      <span id="pageInfo">Страница 1</span>
      <button id="nextBtn" disabled>Вперед</button>
    </div>

    <script type="module" src="app.js"></script>
  </body>
</html>
```

### Файл `api.js` (слой данных и кэширования)

```javascript
const BASE_URL =
  "[https://dummyjson.com/products](https://dummyjson.com/products)";
const cache = new Map();

export async function fetchProductsPage({
  query = "",
  page = 1,
  limit = 6,
  signal,
} = {}) {
  const skip = (page - 1) * limit;
  const cacheKey = `${query}|${page}|${limit}`;

  if (cache.has(cacheKey)) {
    return { ...cache.get(cacheKey), fromCache: true };
  }

  const endpoint = query
    ? `${BASE_URL}/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
    : `${BASE_URL}?limit=${limit}&skip=${skip}`;

  const response = await fetch(endpoint, { signal });

  if (!response.ok) {
    throw new Error(`Ошибка сервера: HTTP ${response.status}`);
  }

  const data = await response.json();
  const result = {
    items: data.products || [],
    total: data.total || 0,
  };

  cache.set(cacheKey, result);
  return { ...result, fromCache: false };
}
```

### Файл `app.js` (слой интерфейса и состояния)

```javascript
import { fetchProductsPage } from "./api.js";

const LIMIT = 6;
const searchInput = document.getElementById("searchInput");
const statusEl = document.getElementById("status");
const gridEl = document.getElementById("grid");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

const state = {
  query: "",
  page: 1,
  totalPages: 1,
};

let controller = null;
let debounceTimer = null;

function setStatus(text, isError = false, onRetry = null) {
  statusEl.textContent = text;
  statusEl.className = isError ? "status error" : "status";

  if (onRetry) {
    const btn = document.createElement("button");
    btn.textContent = "Повторить";
    btn.style.marginLeft = "8px";
    btn.addEventListener("click", onRetry);
    statusEl.appendChild(btn);
  }
}

function updatePager() {
  pageInfo.textContent = `Страница ${state.page} из ${state.totalPages}`;
  prevBtn.disabled = state.page <= 1;
  nextBtn.disabled = state.page >= state.totalPages;
}

function renderCards(items) {
  gridEl.replaceChildren();
  const fragment = document.createDocumentFragment();

  for (const item of items) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("strong");
    title.textContent = item.title;

    const meta = document.createElement("div");
    meta.textContent = `$${item.price} · ${item.category}`;

    card.append(title, meta);
    fragment.appendChild(card);
  }

  gridEl.appendChild(fragment);
}

async function loadPage() {
  if (controller) controller.abort();
  controller = new AbortController();

  setStatus("Загрузка...");
  prevBtn.disabled = true;
  nextBtn.disabled = true;

  try {
    const { items, total, fromCache } = await fetchProductsPage({
      query: state.query,
      page: state.page,
      limit: LIMIT,
      signal: controller.signal,
    });

    state.totalPages = Math.max(1, Math.ceil(total / LIMIT));
    updatePager();

    if (items.length === 0) {
      gridEl.replaceChildren();
      setStatus("Ничего не найдено");
      return;
    }

    renderCards(items);
    const sourceLabel = fromCache ? "из кэша" : "с сервера";
    setStatus(`Показано ${items.length} из ${total} (${sourceLabel})`);
  } catch (err) {
    if (err.name === "AbortError") return;
    setStatus(`Ошибка загрузки: ${err.message}`, true, loadPage);
  }
}

prevBtn.addEventListener("click", () => {
  if (state.page > 1) {
    state.page -= 1;
    loadPage();
  }
});

nextBtn.addEventListener("click", () => {
  if (state.page < state.totalPages) {
    state.page += 1;
    loadPage();
  }
});

searchInput.addEventListener("input", (e) => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    state.query = e.target.value.trim();
    state.page = 1;
    loadPage();
  }, 400);
});

loadPage();
```

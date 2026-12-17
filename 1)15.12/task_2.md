# Практическая работа. Полный CRUD, работа с формами и параллельные запросы

## Цель работы

Закрепить навыки выполнения полного цикла CRUD (`GET`, `POST`, `PATCH`/`PUT`, `DELETE`) через `fetch`, отправки форм с защитой от двойного клика, обновления DOM без перезагрузки страницы и параллельной загрузки независимых блоков данных через `Promise.allSettled`.

## Общие требования к выполнению

Студент разрабатывает мини-панель управления сущностями по своему варианту на базе открытого REST API (DummyJSON / JSONPlaceholder).

1. **Параллельная инициализация:** при загрузке страницы одновременно запросить два независимых ресурса (основной список сущностей и дополнительный блок, например профиль автора или статистику) через `Promise.allSettled`. Если дополнительный блок не загрузился, основной список должен продолжить работу.
2. **Операция Create (`POST`):** форма добавления новой записи с `event.preventDefault()`, отправкой JSON (`Content-Type: application/json`), блокировкой кнопки на время запроса и добавлением созданного элемента в DOM без перезагрузки.
3. **Операция Update (`PATCH`):** изменение статуса или одного поля существующей записи (например, чекбокс, кнопка «Редактировать» или изменение цены/заголовка) с откатом интерфейса при ошибке сети.
4. **Операция Delete (`DELETE`):** удаление записи по кнопке с удалением карточки из DOM после ответа сервера.
5. **Универсальная обертка:** вынести общую логику `fetch`, проверку `response.ok` и обработку статуса `204 No Content` в отдельную функцию `apiRequest(url, options)`.
6. **Безопасность:** не использовать `innerHTML` для вставки пользовательских данных — применять `textContent`.

> **Примечание по учебным API:** DummyJSON и JSONPlaceholder имитируют `POST`, `PATCH` и `DELETE` — они возвращают корректный JSON-ответ (статус `200`/`201`), но не сохраняют изменения в своей базе между перезагрузками страницы. Это штатное поведение для фронтенд-практики.

## Варианты заданий (1–30)

| №   | Основной ресурс (CRUD)         | Базовый URL ресурса                                                             | Доп. блок (`Promise.allSettled`)               | Поле для `POST` / `PATCH`       |
| --- | ------------------------------ | ------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------- |
| 1   | Задачи (DummyJSON)             | `https://dummyjson.com/todos`                                                   | `https://dummyjson.com/users/1`                | `todo` / `completed`            |
| 2   | Товары (DummyJSON)             | `https://dummyjson.com/products`                                                | `https://dummyjson.com/products/categories`    | `title`, `price` / `price`      |
| 3   | Посты (DummyJSON)              | `https://dummyjson.com/posts`                                                   | `https://dummyjson.com/users/2`                | `title`, `body` / `title`       |
| 4   | Комментарии (DummyJSON)        | `https://dummyjson.com/comments`                                                | `https://dummyjson.com/posts/1`                | `body` / `body`                 |
| 5   | Пользователи (DummyJSON)       | `https://dummyjson.com/users`                                                   | `https://dummyjson.com/quotes/random`          | `firstName`, `lastName` / `age` |
| 6   | Посты (JSONPlaceholder)        | `https://jsonplaceholder.typicode.com/posts`                                    | `https://jsonplaceholder.typicode.com/users/1` | `title`, `body` / `title`       |
| 7   | Задачи (JSONPlaceholder)       | `https://jsonplaceholder.typicode.com/todos`                                    | `https://jsonplaceholder.typicode.com/users/2` | `title` / `completed`           |
| 8   | Альбомы (JSONPlaceholder)      | `https://jsonplaceholder.typicode.com/albums`                                   | `https://jsonplaceholder.typicode.com/users/3` | `title` / `title`               |
| 9   | Комментарии (JSONPlaceholder)  | `https://jsonplaceholder.typicode.com/comments`                                 | `https://jsonplaceholder.typicode.com/posts/2` | `name`, `body` / `body`         |
| 10  | Пользователи (JSONPlaceholder) | `https://jsonplaceholder.typicode.com/users`                                    | `https://jsonplaceholder.typicode.com/todos/1` | `name`, `email` / `phone`       |
| 11  | Задачи юзера 1 (DummyJSON)     | `https://dummyjson.com/todos/user/1` (POST на `/todos/add`)                     | `https://dummyjson.com/users/1`                | `todo` / `completed`            |
| 12  | Задачи юзера 5 (DummyJSON)     | `https://dummyjson.com/todos/user/5` (POST на `/todos/add`)                     | `https://dummyjson.com/users/5`                | `todo` / `completed`            |
| 13  | Посты юзера 3 (DummyJSON)      | `https://dummyjson.com/posts/user/3` (POST на `/posts/add`)                     | `https://dummyjson.com/users/3`                | `title` / `title`               |
| 14  | Посты юзера 7 (DummyJSON)      | `https://dummyjson.com/posts/user/7` (POST на `/posts/add`)                     | `https://dummyjson.com/users/7`                | `title` / `reactions`           |
| 15  | Товары: смартфоны              | `https://dummyjson.com/products/category/smartphones` (POST на `/products/add`) | `https://dummyjson.com/quotes/1`               | `title`, `price` / `price`      |
| 16  | Товары: ноутбуки               | `https://dummyjson.com/products/category/laptops` (POST на `/products/add`)     | `https://dummyjson.com/quotes/2`               | `title`, `price` / `title`      |
| 17  | Товары: мебель                 | `https://dummyjson.com/products/category/furniture` (POST на `/products/add`)   | `https://dummyjson.com/quotes/3`               | `title`, `price` / `price`      |
| 18  | Товары: продукты               | `https://dummyjson.com/products/category/groceries` (POST на `/products/add`)   | `https://dummyjson.com/quotes/4`               | `title`, `price` / `stock`      |
| 19  | Комментарии к посту 5          | `https://dummyjson.com/comments/post/5` (POST на `/comments/add`)               | `https://dummyjson.com/posts/5`                | `body` / `body`                 |
| 20  | Комментарии к посту 10         | `https://dummyjson.com/comments/post/10` (POST на `/comments/add`)              | `https://dummyjson.com/posts/10`               | `body` / `body`                 |
| 21  | Посты юзера 4 (JPH)            | `https://jsonplaceholder.typicode.com/posts?userId=4`                           | `https://jsonplaceholder.typicode.com/users/4` | `title`, `body` / `title`       |
| 22  | Посты юзера 5 (JPH)            | `https://jsonplaceholder.typicode.com/posts?userId=5`                           | `https://jsonplaceholder.typicode.com/users/5` | `title`, `body` / `body`        |
| 23  | Задачи юзера 6 (JPH)           | `https://jsonplaceholder.typicode.com/todos?userId=6`                           | `https://jsonplaceholder.typicode.com/users/6` | `title` / `completed`           |
| 24  | Задачи юзера 7 (JPH)           | `https://jsonplaceholder.typicode.com/todos?userId=7`                           | `https://jsonplaceholder.typicode.com/users/7` | `title` / `completed`           |
| 25  | Альбомы юзера 8 (JPH)          | `https://jsonplaceholder.typicode.com/albums?userId=8`                          | `https://jsonplaceholder.typicode.com/users/8` | `title` / `title`               |
| 26  | Альбомы юзера 9 (JPH)          | `https://jsonplaceholder.typicode.com/albums?userId=9`                          | `https://jsonplaceholder.typicode.com/users/9` | `title` / `title`               |
| 27  | Комментарии к посту 3 (JPH)    | `https://jsonplaceholder.typicode.com/comments?postId=3`                        | `https://jsonplaceholder.typicode.com/posts/3` | `name`, `body` / `body`         |
| 28  | Комментарии к посту 4 (JPH)    | `https://jsonplaceholder.typicode.com/comments?postId=4`                        | `https://jsonplaceholder.typicode.com/posts/4` | `name`, `body` / `name`         |
| 29  | Товары (лимит 8)               | `https://dummyjson.com/products?limit=8` (POST на `/products/add`)              | `https://dummyjson.com/users/4`                | `title`, `brand` / `price`      |
| 30  | Задачи (лимит 8)               | `https://dummyjson.com/todos?limit=8` (POST на `/todos/add`)                    | `https://dummyjson.com/users/8`                | `todo` / `completed`            |

## Пример выполнения (Вариант 1 — Панель управления задачами)

### Файл `index.html`

```html
<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Вариант 1 — CRUD Задачи</title>
    <style>
      body {
        font-family: sans-serif;
        max-width: 680px;
        margin: 24px auto;
        padding: 0 16px;
      }
      .profile {
        background: #f4f6f8;
        padding: 12px;
        border-radius: 6px;
        margin-bottom: 16px;
      }
      form {
        display: flex;
        gap: 8px;
        margin-bottom: 16px;
      }
      input[type="text"] {
        flex: 1;
        padding: 8px 10px;
        font-size: 15px;
      }
      button {
        padding: 8px 14px;
        cursor: pointer;
      }
      .status {
        margin-bottom: 12px;
        color: #555;
      }
      .error {
        color: #c0392b;
      }
      .item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        border: 1px solid #ddd;
        border-radius: 6px;
        padding: 10px;
        margin-bottom: 8px;
      }
      .done {
        text-decoration: line-through;
        color: #888;
      }
    </style>
  </head>
  <body>
    <div id="profile" class="profile">Загрузка профиля...</div>

    <form id="taskForm">
      <input
        id="taskInput"
        type="text"
        placeholder="Новая задача..."
        required
      />
      <button id="submitBtn" type="submit">Добавить</button>
    </form>

    <div id="status" class="status">Загрузка задач...</div>
    <div id="list"></div>

    <script src="app.js"></script>
  </body>
</html>
```

### Файл `app.js`

```javascript
const BASE_URL = "[https://dummyjson.com](https://dummyjson.com)";

const profileEl = document.getElementById("profile");
const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const submitBtn = document.getElementById("submitBtn");
const statusEl = document.getElementById("status");
const listEl = document.getElementById("list");

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ошибка: ${response.status}`);
  }

  return response.status === 204 ? null : response.json();
}

function setStatus(text, isError = false) {
  statusEl.textContent = text;
  statusEl.className = isError ? "status error" : "status";
}

function createTaskElement(task) {
  const row = document.createElement("div");
  row.className = "item";

  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = Boolean(task.completed);

  const textSpan = document.createElement("span");
  textSpan.textContent = ` ${task.todo}`;
  if (task.completed) textSpan.classList.add("done");

  // UPDATE (PATCH) с оптимистичным обновлением и откатом
  checkbox.addEventListener("change", async () => {
    const nextState = checkbox.checked;
    textSpan.classList.toggle("done", nextState);

    try {
      await apiRequest(`/todos/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: nextState }),
      });
      setStatus(`Задача #${task.id} обновлена`);
    } catch (err) {
      checkbox.checked = !nextState;
      textSpan.classList.toggle("done", !nextState);
      setStatus(`Не удалось обновить задачу: ${err.message}`, true);
    }
  });

  label.append(checkbox, textSpan);

  // DELETE с пессимистичным обновлением
  const delBtn = document.createElement("button");
  delBtn.textContent = "Удалить";
  delBtn.addEventListener("click", async () => {
    delBtn.disabled = true;
    try {
      await apiRequest(`/todos/${task.id}`, { method: "DELETE" });
      row.remove();
      setStatus(`Задача #${task.id} удалена`);
    } catch (err) {
      delBtn.disabled = false;
      setStatus(`Не удалось удалить задачу: ${err.message}`, true);
    }
  });

  row.append(label, delBtn);
  return row;
}

// CREATE (POST) с защитой от двойной отправки
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  submitBtn.disabled = true;
  setStatus("Сохранение задачи...");

  try {
    const created = await apiRequest("/todos/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ todo: title, completed: false, userId: 1 }),
    });

    listEl.prepend(createTaskElement(created));
    form.reset();
    setStatus(`Задача "${created.todo}" добавлена`);
  } catch (err) {
    setStatus(`Ошибка создания: ${err.message}`, true);
  } finally {
    submitBtn.disabled = false;
  }
});

// Параллельная загрузка независимых блоков
async function init() {
  const [userRes, todosRes] = await Promise.allSettled([
    apiRequest("/users/1"),
    apiRequest("/todos?limit=8"),
  ]);

  if (userRes.status === "fulfilled") {
    const u = userRes.value;
    profileEl.textContent = `Пользователь: ${u.firstName} ${u.lastName} (${u.email})`;
  } else {
    profileEl.textContent = "Профиль временно недоступен";
  }

  if (todosRes.status === "fulfilled") {
    const todos = todosRes.value.todos || [];
    listEl.replaceChildren();
    const fragment = document.createDocumentFragment();
    todos.forEach((task) => fragment.appendChild(createTaskElement(task)));
    listEl.appendChild(fragment);
    setStatus(`Загружено задач: ${todos.length}`);
  } else {
    setStatus(`Ошибка загрузки списка: ${todosRes.reason.message}`, true);
  }
}

init();
```

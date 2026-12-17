const $ = (selector) => document.querySelector(selector);
const searchInput = $('#search');
const searchStatus = $('#searchStatus');
const shows = $('#shows');
let controller = null;
let debounceTimer = null;
let requestId = 0;

function showText(node, value) { node.textContent = value == null || value === '' ? '—' : String(value); }
function setSearchStatus(message, isError = false, retryQuery = '') {
  searchStatus.replaceChildren();
  searchStatus.className = isError ? 'error' : 'muted';
  searchStatus.append(document.createTextNode(message + (isError ? ' ' : '')));
  if (isError) {
    const button = document.createElement('button');
    button.textContent = 'Повторить';
    button.addEventListener('click', () => searchShows(retryQuery));
    searchStatus.append(button);
  }
}
function renderShows(rows) {
  shows.replaceChildren();
  if (!rows.length) { setSearchStatus('Ничего не найдено'); return; }
  setSearchStatus('Найдено сериалов: ' + rows.length);
  for (const result of rows) {
    const show = result.show || result;
    const card = document.createElement('article');
    card.className = 'card';
    const title = document.createElement('h3');
    showText(title, show.name);
    const meta = document.createElement('p');
    meta.textContent = 'Язык: ' + (show.language || '—') + ' · Рейтинг: ' + (show.rating?.average ?? '—');
    card.append(title, meta);
    shows.append(card);
  }
}
async function searchShows(query) {
  const id = ++requestId;
  if (controller) controller.abort();
  controller = new AbortController();
  const ownController = controller;
  shows.replaceChildren();
  setSearchStatus('Загрузка…');
  try {
    const url = 'https://api.tvmaze.com/search/shows?q=' + encodeURIComponent(query);
    const response = await fetch(url, { signal: ownController.signal });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (id === requestId) renderShows(Array.isArray(data) ? data : []);
  } catch (error) {
    if (id !== requestId || error.name === 'AbortError') return;
    setSearchStatus(error.message.startsWith('HTTP') ? 'Ошибка сервера: ' + error.message : 'Сетевая ошибка. Проверьте подключение.', true, query);
  }
}
searchInput.addEventListener('input', () => {
  clearTimeout(debounceTimer);
  if (controller) controller.abort();
  requestId++;
  const query = searchInput.value.trim();
  shows.replaceChildren();
  if (!query) { setSearchStatus('Введите запрос для поиска'); return; }
  debounceTimer = setTimeout(() => searchShows(query), 400);
});

const form = $('#productForm');
const submit = $('#submit');
const createStatus = $('#createStatus');
const created = $('#created');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const title = String(formData.get('title') || '').trim();
  const price = Number(formData.get('price'));
  if (!title) { createStatus.textContent = 'Введите название товара.'; return; }
  if (!Number.isFinite(price) || price <= 0) { createStatus.textContent = 'Цена должна быть числом больше нуля.'; return; }
  submit.disabled = true;
  createStatus.className = 'muted';
  createStatus.textContent = 'Отправка…';
  try {
    const response = await fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ title, price })
    });
    const contentType = response.headers.get('content-type') || '';
    if (!response.ok) {
      const message = contentType.includes('application/json') ? JSON.stringify(await response.json()) : (await response.text()).slice(0, 300);
      throw new Error('HTTP ' + response.status + (message ? ': ' + message : ''));
    }
    if (!contentType.includes('application/json')) throw new Error('Сервер вернул ответ не в формате JSON.');
    const product = await response.json();
    const card = document.createElement('article');
    card.className = 'card';
    const heading = document.createElement('h3');
    showText(heading, product.title || title);
    const detail = document.createElement('p');
    detail.textContent = 'Цена: $' + (product.price ?? price) + (product.id ? ' · ID: ' + product.id : '');
    card.append(heading, detail);
    created.prepend(card);
    createStatus.textContent = 'Товар добавлен (учебный API может не сохранять изменения между перезагрузками).';
    form.reset();
  } catch (error) {
    createStatus.className = 'error';
    createStatus.textContent = 'Не удалось добавить товар: ' + error.message;
  } finally {
    submit.disabled = false;
  }
});

fetch('theory-answers.json').then(response => {
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}).then(items => {
  const root = $('#theory');
  root.replaceChildren();
  items.forEach((item, index) => {
    const block = document.createElement('article');
    block.className = 'qa';
    const question = document.createElement('strong');
    question.textContent = (index + 1) + '. ' + item.question;
    const answer = document.createElement('p');
    answer.textContent = item.answer;
    block.append(question, answer);
    root.append(block);
  });
}).catch(error => { $('#theory').textContent = 'Не удалось загрузить ответы: ' + error.message; });

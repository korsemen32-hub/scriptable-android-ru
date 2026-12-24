(function () {
  'use strict';
  const paths = {
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    spark: '<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z"/><path d="m20 2 .7 2.3L23 5l-2.3.7L20 8l-.7-2.3L17 5l2.3-.7L20 2Z"/>',
    book: '<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1m0-15c3-2 6-2 9-1v15c-3-1-6-1-9 1V5Z"/><path d="M6 8h3m6 0h3M6 12h3m6 0h3"/>',
    settings: '<path d="m9 3-.8 2.3-2 .8L4 5.4 2 9l1.8 1.6v2.8L2 15l2 3.6 2.2-.7 2 .8L9 21h4l.8-2.3 2-.8 2.2.7 2-3.6-1.8-1.6v-2.8L20 9l-2-3.6-2.2.7-2-.8L13 3H9Z"/><circle cx="11" cy="12" r="3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    back: '<path d="m14 5-7 7 7 7"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    play: '<path d="m8 4 12 8-12 8V4Z"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
    device: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
    folder: '<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
    cloud: '<path d="M6 18a5 5 0 1 1 1-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8H6Z"/>',
    note: '<path d="M14 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9M15 3l6 6M7 8h3m-3 5h9m-9 4h6"/>',
    clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="8" y="2" width="8" height="5" rx="1"/><path d="M9 12h6m-6 4h4"/>',
    terminal: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 8 4 4-4 4m7 0h5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
    moon: '<path d="M20 14a8.5 8.5 0 1 1-10-10 7 7 0 0 0 10 10Z"/>',
    bell: '<path d="M5 16c2-2 1-5 2-8a5 5 0 0 1 10 0c1 3 0 6 2 8H5Zm5 4h4"/>',
    heart: '<path d="M12 20 3 11a5 5 0 0 1 9-6 5 5 0 0 1 9 6l-9 9Z"/>',
    bolt: '<path d="m14 2-10 12h7l-1 8 10-12h-7l1-8Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18m-14 4h2m4 0h2m-8 3h2"/>',
    layers: '<path d="m12 3 10 6-10 6L2 9l10-6Zm-10 12 10 6 10-6M2 12l10 6 10-6"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 16v5h16v-5"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
    edit: '<path d="m16 3 5 5-12 12-6 1 1-6L16 3Zm-2 2 5 5"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.2"/>',
    font: '<path d="m4 20 7-16h2l7 16M7 14h10"/>',
    external: '<path d="M14 3h7v7m0-7L11 13M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/>',
    widget: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7 8h10m-10 4h5m-5 4h3"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    sync: '<path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/>'
  };
  const colors = ['#6370ee', '#46a6bd', '#ed9461', '#af80d7', '#71ac87', '#df7e99', '#668bc6', '#ad9b60'];
  const scriptIcons = ['code', 'globe', 'device', 'folder', 'cloud', 'note', 'clipboard', 'terminal', 'sun', 'bell', 'heart', 'bolt', 'calendar', 'layers', 'widget', 'lock', 'spark', 'book', 'moon', 'settings', 'grid'];
  const state = { tab: 'scripts', scripts: [], examples: [], docs: [], settings: { theme: 'auto', fontSize: 13 }, device: {}, query: '', sort: 'updated', currentId: null, runId: null, runState: 'idle', logs: [], widget: null, preview: null, outputTab: 'console', outputOpen: false, saveTimer: null, toastTimer: null };
  const main = document.getElementById('main');
  const nav = document.getElementById('bottom-nav');
  const modalRoot = document.getElementById('modal-root');
  const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');
  const icon = (name, extra) => '<svg class="icon ' + (extra || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || paths.code) + '</svg>';
  const escape = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const validColor = value => /^#[0-9a-f]{3,8}$/i.test(value || '') ? value : colors[0];
  const getScript = id => state.scripts.find(item => item.id === id);
  const native = () => Boolean(window.Host && Host.isNative);
  const uniqueId = () => 's-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  function cleanScript(data) {
    if (!data || typeof data.code !== 'string') throw new Error('Скрипт JavaScript не найден');
    return { id: String(data.id || uniqueId()), name: String(data.name || 'Без названия').slice(0, 100), code: data.code, color: validColor(data.color), icon: paths[data.icon] ? data.icon : 'code', updatedAt: Number(data.updatedAt) || Date.now() };
  }
  function hostSync(action, payload) {
    if (!window.Host || typeof Host.sync !== 'function') throw new Error('Приложение ещё не готово');
    return Host.sync(action, payload || {});
  }
  function hostCall(action, payload) {
    if (!window.Host || typeof Host.call !== 'function') return Promise.reject(new Error('Приложение ещё не готово'));
    return Host.call(action, payload || {});
  }
  function notify(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
  function applySettings() {
    document.documentElement.dataset.theme = state.settings.theme === 'auto' ? (themeMedia.matches ? 'dark' : 'light') : state.settings.theme;
    document.documentElement.style.setProperty('--editor-size', state.settings.fontSize + 'px');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = document.documentElement.dataset.theme === 'dark' ? '#141925' : '#f7f8fc';
    if(window.Host?.isNative)Host.call('ui.theme',{dark:document.documentElement.dataset.theme==='dark'}).catch(()=>{});
  }
  themeMedia.addEventListener ? themeMedia.addEventListener('change', applySettings) : themeMedia.addListener(applySettings);
  function navRender() {
    const tabs = [['scripts', 'grid', 'Скрипты'], ['examples', 'spark', 'Примеры'], ['docs', 'book', 'Справка'], ['settings', 'settings', 'Настройки']];
    nav.innerHTML = tabs.map(([id, symbol, label]) => '<button class="nav-item' + (state.tab === id ? ' active' : '') + '" data-tab="' + id + '" aria-current="' + (state.tab === id ? 'page' : 'false') + '"><span class="nav-icon">' + icon(symbol) + '</span><span>' + label + '</span></button>').join('');
    nav.querySelectorAll('[data-tab]').forEach(button => button.onclick = () => navigate(button.dataset.tab));
  }
  function top(title, subtitle, action) {
    return '<div class="top-brand"><span class="brand-mark"><img src="brand/app-icon-v2.png" width="34" height="34" alt="" decoding="async"></span><span class="brand-name">SCRIPTABLE <span>ANDROID</span></span><span class="edition-pill">RU 0.2.1-2</span></div><div class="top-head"><div><h1>' + title + '</h1><p class="subtitle">' + subtitle + '</p></div>' + (action || '') + '</div>';
  }
  function navigate(tab) {
    if (!flushSave()) return false;
    state.currentId = null;
    state.tab = tab;
    document.getElementById('app').classList.remove('editor-mode');
    document.body.classList.remove('editing');
    closeModal();
    navRender();
    render();
    window.scrollTo(0, 0);
  }
  function render() {
    if (state.currentId) return renderEditor();
    if (state.tab === 'examples') return renderExamples();
    if (state.tab === 'docs') return renderDocs();
    if (state.tab === 'settings') return renderSettings();
    renderScripts();
  }
  function relativeTime(timestamp) {
    const diff = Math.max(0, Date.now() - timestamp);
    if (diff < 60 * 1000) return 'Только что';
    if (diff < 3600 * 1000) return Math.floor(diff / 60000) + ' мин назад';
    if (diff < 86400 * 1000) return Math.floor(diff / 3600000) + ' ч назад';
    if (diff < 7 * 86400 * 1000) return Math.floor(diff / 86400000) + ' дн. назад';
    return new Date(timestamp).toLocaleDateString('ru-RU', { month: 'short', day: 'numeric' });
  }
  function card(script) {
    return '<article class="script-card" style="--card-color:' + validColor(script.color) + '"><button class="card-open" data-open="' + escape(script.id) + '" aria-label="Изменить ' + escape(script.name) + '"><span class="card-icon">' + icon(script.icon) + '</span><span class="card-title">' + escape(script.name) + '</span><span class="card-meta">' + relativeTime(script.updatedAt) + '</span></button><div class="card-actions"><span class="card-tag">JAVASCRIPT</span><div class="card-action-group"><button class="icon-button" data-options="' + escape(script.id) + '" aria-label="' + escape(script.name) + ' — другие действия">' + icon('more') + '</button><button class="icon-button card-run" data-run="' + escape(script.id) + '" aria-label="Запуск ' + escape(script.name) + '">' + icon('play') + '</button></div></div></article>';
  }
  function renderScripts() {
    main.innerHTML = '<section class="page">' + top('Мои скрипты', 'JavaScript для повседневных задач', '<button id="add-script" class="add-button" aria-label="Новый скрипт">' + icon('plus') + '</button>') + '<div class="toolbar"><label class="search-wrap">' + icon('search') + '<input id="script-search" type="search" placeholder="Поиск" aria-label="Поиск скриптов" value="' + escape(state.query) + '"></label><select class="sort-select" id="script-sort" aria-label="Сортировка"><option value="updated">По дате</option><option value="name">По имени</option><option value="created">Сначала старые</option></select><button id="import-script" class="sort-button" aria-label="Импорт JavaScript файла" title="Импорт скрипта">' + icon('download') + '</button></div><div class="section-line"><span class="section-eyebrow">МОЯ КОЛЛЕКЦИЯ</span><span id="script-count" class="section-count"></span></div><div id="scripts-grid" class="scripts-grid"></div><div class="getting-started"><span class="hint-icon">' + icon('bolt') + '</span><div><h3>С чего начать</h3><p>Изучите примеры и напишите свой первый скрипт.</p></div><button id="explore-examples" class="text-button">Все примеры' + icon('arrow') + '</button></div><p class="footer-caption">СОЗДАНО НА JAVASCRIPT</p></section>';
    document.getElementById('script-search').oninput = event => { state.query = event.target.value; updateCards(); };
    document.getElementById('script-sort').value = state.sort;
    document.getElementById('script-sort').onchange = event => { state.sort = event.target.value; updateCards(); };
    document.getElementById('add-script').onclick = () => scriptProperties(null);
    document.getElementById('import-script').onclick = importScript;
    document.getElementById('explore-examples').onclick = () => navigate('examples');
    updateCards();
  }
  function updateCards() {
    const list = state.scripts.filter(script => script.name.toLowerCase().includes(state.query.trim().toLowerCase()));
    if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ru-RU'));
    if (state.sort === 'updated') list.sort((a, b) => b.updatedAt - a.updatedAt);
    document.getElementById('script-count').textContent = list.length + ' шт.';
    const grid = document.getElementById('scripts-grid');
    grid.innerHTML = list.length ? list.map(card).join('') : '<div class="empty-state">' + icon(state.query ? 'search' : 'code') + '<h3>' + (state.query ? 'Ничего не найдено' : 'Здесь появятся ваши скрипты') + '</h3><p>' + (state.query ? 'Попробуйте другой запрос.' : 'Создайте скрипт или выберите пример.') + '</p>' + (state.query ? '' : '<button class="primary-button" id="empty-add">' + icon('plus') + 'Новый скрипт</button>') + '</div>';
    grid.querySelectorAll('[data-open]').forEach(button => button.onclick = () => openScript(button.dataset.open));
    grid.querySelectorAll('[data-options]').forEach(button => button.onclick = () => scriptMenu(button.dataset.options));
    grid.querySelectorAll('[data-run]').forEach(button => button.onclick = () => openScript(button.dataset.run, true));
    if (document.getElementById('empty-add')) document.getElementById('empty-add').onclick = () => scriptProperties(null);
  }
  function renderExamples() {
    main.innerHTML = '<section class="page">' + top('Примеры', 'Выберите пример, измените его под свои задачи.') + '<div class="gallery-hero"><div><h2>Возможности скриптов</h2><p>Читайте файлы, получайте данные, создавайте виджеты.<br>После импорта код можно менять и запускать.</p></div><span class="hero-code">{ }</span></div><div class="section-line"><span class="section-eyebrow">БИБЛИОТЕКА</span><span class="section-count">' + state.examples.length + ' шт.</span></div><div class="example-grid">' + state.examples.map((item, index) => '<article class="example-card" style="--card-color:' + validColor(item.color) + '"><div class="example-title"><span class="card-icon" style="color:' + validColor(item.color) + ';background:color-mix(in srgb,' + validColor(item.color) + ' 12%,var(--surface))">' + icon(item.icon) + '</span><h3>' + escape(item.name) + '</h3></div><p>' + escape(item.description || '') + '</p><div class="example-footer"><span class="pill">' + escape(item.category || 'Для начинающих') + '</span><button class="import-example" data-example="' + index + '">' + icon('plus') + 'Импорт скрипта</button></div></article>').join('') + '</div><p class="small-note">При импорте создаётся копия. Запускайте её вручную. Для сетевых запросов нужен интернет.</p></section>';
    main.querySelectorAll('[data-example]').forEach(button => button.onclick = () => {
      const example = state.examples[Number(button.dataset.example)];
      const script = cleanScript(Object.assign({}, example, { id: uniqueId(), updatedAt: Date.now(), name: uniqueName(example.name) }));
      if (saveScript(script)) { notify('Добавлено в «Мои скрипты»'); openScript(script.id); }
    });
  }
  function renderDocs() {
    main.innerHTML = '<section class="page">' + top('Справка API', 'Справка доступна без интернета.') + '<div class="notice"><strong>Android независимая реализация</strong><br>Здесь описаны доступные API и ограничения. Поддерживается часть синтаксиса Scriptable. iOS и полный набор API пока недоступны.</div><div class="docs-list">' + state.docs.map((doc, index) => '<article class="doc-item" id="doc-' + index + '"><button class="doc-summary" data-doc="' + index + '" aria-expanded="false"><span class="doc-initial">' + escape(doc.name.slice(0, 2)) + '</span><span><span class="doc-name">' + escape(doc.name) + '</span><span class="doc-subtitle" style="display:block">' + escape(doc.description) + '</span></span>' + icon('down') + '</button><div class="doc-body"><p>' + escape(doc.detail || doc.description) + '</p><pre class="code-block">' + escape(doc.code) + '</pre><p class="doc-limit">' + escape(doc.limit || '') + '</p><button class="secondary-button doc-run" data-doc-copy="' + index + '">' + icon('code') + 'Создать скрипт из примера</button></div></article>').join('') + '</div><div class="notice" style="margin-top:19px"><strong>Пока недоступны</strong><br>Siri, iCloud, фотогалерея, календарь, геолокация и iOS системные элементы. Виджеты не запускаются по расписанию. Для обновления, запустите скрипт и закрепите виджет.</div><a class="source-link" href="https://docs.scriptable.app/" target="_blank" rel="noopener noreferrer">Справка оригинального Scriptable' + icon('external') + '</a></section>';
    const notices = main.querySelectorAll('.notice');
    if (notices[0]) notices[0].innerHTML = '<strong>API скриптов и функции Android</strong><br>Справка и примеры доступны без интернета. В описаниях указаны возможности, разрешения и различия платформ.';
    if (notices[1]) notices[1].innerHTML = '<strong>Особенности Android</strong><br>Системные функции реализованы средствами Android. Используются собственные и открытые значки. Облачные папки подключаются через системное окно выбора файлов. Работа виджетов, разрешения и фоновый запуск зависят от настроек устройства.';
    if (notices[0]) notices[0].insertAdjacentHTML('beforebegin', '<label class="search-wrap docs-search">' + icon('search') + '<input id="doc-search" type="search" placeholder="Поиск по API" aria-label="Поиск по справке API"></label>');
    const search = document.getElementById('doc-search');
    state.docs.forEach((doc, index) => {
      const body = document.querySelector('#doc-' + index + ' .doc-body'); if (!body || !Array.isArray(doc.members)) return;
      const section = document.createElement('section'); section.className = 'doc-members';
      const heading = document.createElement('h3'); heading.textContent = 'Состав · ' + doc.members.length; section.appendChild(heading);
      const members = document.createElement('div'); members.className = 'doc-member-grid';
      doc.members.forEach(member => { const token = document.createElement('code'); const kind = member.startsWith('+') ? 'static' : member.startsWith('-') ? 'method' : 'property'; token.className = 'doc-member ' + kind; token.textContent = member.startsWith('-new ') ? member.slice(1) + '()' : member.replace(/^[+-]/, '') + (kind === 'property' ? '' : '()'); token.title = kind === 'static' ? 'Статический метод' : kind === 'method' ? 'Метод объекта' : 'Свойство'; members.appendChild(token); });
      section.appendChild(members); body.insertBefore(section, body.querySelector('.code-block'));
    });
    if (search) search.oninput = () => { const query = search.value.trim().toLowerCase(); main.querySelectorAll('.doc-item').forEach(item => { item.hidden = query && !item.textContent.toLowerCase().includes(query); }); };
    main.querySelectorAll('[data-doc]').forEach(button => button.onclick = () => { const expanded = document.getElementById('doc-' + button.dataset.doc).classList.toggle('expanded'); button.setAttribute('aria-expanded', String(expanded)); });
    main.querySelectorAll('[data-doc-copy]').forEach(button => button.onclick = () => {
      const doc = state.docs[Number(button.dataset.docCopy)];
      const script = cleanScript({ id: uniqueId(), name: uniqueName(doc.name + ' Примеры'), code: doc.code, color: colors[0], icon: 'book', updatedAt: Date.now() });
      if (saveScript(script)) openScript(script.id);
    });
  }
  function renderSettings() {
    main.innerHTML = '<section class="page settings-page">' + top('Настройки', 'Оформление, файлы и автоматизация') + '<p class="settings-title">Оформление</p><div class="settings-group"><div class="settings-row">' + icon('sun') + '<span class="settings-row-label">Тема<small>Цветовая схема</small></span><select id="theme-setting" aria-label="Тема"><option value="auto">Системная</option><option value="light">Светлая</option><option value="dark">Тёмная</option></select></div><div class="settings-row">' + icon('font') + '<span class="settings-row-label">Размер шрифта<small>В редакторе кода</small></span><select id="font-setting" aria-label="Размер шрифта">' + [11, 12, 13, 14, 15, 16, 18, 20].map(size => '<option value="' + size + '">' + size + ' px</option>').join('') + '</select></div></div><p class="settings-title">Скрипты</p><div class="settings-group"><div class="settings-row">' + icon('download') + '<span class="settings-row-label">Импорт JavaScript<small>Создать скрипт из файла .js</small></span><button id="settings-import">Импорт</button></div><div class="settings-row">' + icon('folder') + '<span class="settings-row-label">На устройстве<small>Автосохранение включено. Экспортируйте файлы для резервной копии.</small></span><span class="pill">' + state.scripts.length + ' шт.</span></div></div><p class="settings-title">О приложении</p><div class="about-box"><span class="brand-mark">' + icon('code') + '</span><h3>Scriptable Android</h3><p>Используйте JavaScript для повседневных задач.<br>Независимая версия для Android по мотивам Scriptable.<br>Проект не связан с автором оригинала.</p><div class="about-version">0.1.0 · РУССКАЯ ВЕРСИЯ</div></div><p class="small-note">Есть редактор, изолированное выполнение кода, сетевые запросы, локальные файлы, диалоги, предпросмотр и виджеты. В браузере системные функции ограничены. Все функции доступны в приложении Android.</p><button id="show-limits" class="text-button" style="margin:10px auto">Возможности API' + icon('arrow') + '</button></section>';
    const about = main.querySelector('.about-box');
    if (about) {
      about.previousElementSibling.insertAdjacentHTML('beforebegin', '<p class="settings-title">Автоматизация</p><div class="settings-group"><div class="settings-row">' + icon('widget') + '<span class="settings-row-label">Обновить виджеты<small>Запустить скрипты виджетов на главном экране</small></span><button id="widget-refresh">Обновить</button></div><div class="settings-row">' + icon('clock') + '<span class="settings-row-label">Фоновый запуск<small>Настроить расписание и фоновое обновление</small></span><button id="alarm-settings">Настройки</button></div></div><p class="settings-title">Облако и копии</p><div class="settings-group"><div class="settings-row">' + icon('cloud') + '<span class="settings-row-label">Облачная папка<small>Выберите локальную или облачную папку</small></span><button id="cloud-connect">Выбрать</button></div><div class="settings-row">' + icon('sync') + '<span class="settings-row-label">Синхронизация<small>Обмен файлами между папкой и приложением</small></span><button id="cloud-sync">Синхр.</button></div></div>');
      about.querySelector('.about-version').textContent = '0.2.1-ru2 · РУССКАЯ ВЕРСИЯ';
      about.querySelector('.brand-mark').innerHTML = '<img src="brand/app-icon-v2.png" width="62" height="62" alt="Scriptable Android Значок" decoding="async">';
    }
    for (const [id, action, success] of [['cloud-connect', 'cloud.configure', 'Настройки облака обновлены'], ['cloud-sync', 'cloud.sync', 'Синхронизация завершена'], ['widget-refresh', 'widget.refresh', 'Виджеты обновлены'], ['alarm-settings', 'alarm.settings', 'Открыты настройки расписания']]) {
      const button = document.getElementById(id); if (!button) continue;
      button.onclick = async () => {
        if (!native()) return notify('Эта функция доступна в приложении Android');
        button.disabled = true;
        try { const result = await hostCall(action, {}); if (!result?.cancelled) notify(result?.message || success); }
        catch (error) { notify(error.message || 'Не удалось выполнить действие. Повторите попытку'); }
        finally { button.disabled = false; }
      };
    }
    document.getElementById('theme-setting').value = state.settings.theme;
    document.getElementById('font-setting').value = String(state.settings.fontSize);
    const appearance = main.querySelector('.settings-group');
    if (appearance) { appearance.insertAdjacentHTML('beforeend', '<div class="settings-row">' + icon('code') + '<label class="settings-row-label" for="completion-setting">Автодополнение<small>Подсказки по API и типам переменных. Выберите стрелками и нажмите Enter</small></label><input id="completion-setting" class="setting-switch" type="checkbox" role="switch"></div>'); const toggle = document.getElementById('completion-setting'); toggle.checked = completionEnabled; toggle.onchange = () => { completionEnabled = toggle.checked; try { localStorage.setItem('scriptable-editor-completion-v2', completionEnabled ? 'on' : 'off'); } catch (_) {} if (!completionEnabled) hideCompletion(); }; }
    document.getElementById('theme-setting').onchange = event => setSettings({ theme: event.target.value });
    document.getElementById('font-setting').onchange = event => setSettings({ fontSize: Number(event.target.value) });
    document.getElementById('settings-import').onclick = importScript;
    document.getElementById('show-limits').onclick = () => navigate('docs');
  }
  function setSettings(change) {
    try {
      hostSync('settings.set', Object.assign({}, state.settings, change));
      Object.assign(state.settings, change);
      applySettings();
    } catch (error) { notify('Не удалось сохранить настройки: ' + error.message); renderSettings(); }
  }
  function saveScript(script, quiet) {
    try {
      hostSync('repo.save', script);
      const index = state.scripts.findIndex(item => item.id === script.id);
      if (index < 0) state.scripts.push(script); else state.scripts[index] = script;
      return true;
    } catch (error) {
      if (!quiet) notify('Ошибка сохранения: ' + error.message);
      const status = document.getElementById('save-status');
      if (status) status.textContent = 'Ошибка сохранения. Повторите попытку';
      return false;
    }
  }
  function uniqueName(name) {
    if (!state.scripts.some(item => item.name === name)) return name;
    let counter = 2;
    while (state.scripts.some(item => item.name === name + ' ' + counter)) counter++;
    return name + ' ' + counter;
  }
  function openScript(id, run) {
    const script = getScript(id);
    if (!script) return false;
    if (!flushSave()) return false;
    closeModal();
    state.currentId = id;
    document.getElementById('app').classList.add('editor-mode');
    document.body.classList.add('editing');
    renderEditor();
    window.scrollTo(0, 0);
    if (run) runCurrent();
    return true;
  }
  function renderEditor() {
    const script = getScript(state.currentId);
    if (!script) return navigate('scripts');
    main.innerHTML = '<section class="editor-screen"><header class="editor-head"><button id="editor-back" class="editor-back" aria-label="К скриптам">' + icon('back') + '</button><div class="editor-title"><h2 id="editor-name">' + escape(script.name) + '</h2><div id="save-status" class="save-status"><span class="save-dot"></span>Сохранено</div></div><button id="editor-run" class="editor-run">' + icon('play') + '<span>Запуск</span></button><button id="editor-more" class="editor-more" aria-label="Действия со скриптом">' + icon('more') + '</button></header><div class="editor-strip"><span class="script-language"><span class="js-dot"></span>JavaScript</span><span id="cursor-position">Ln 1, Col 1</span></div><div class="editor-area"><div class="line-numbers" aria-hidden="true"><div id="line-number-content" class="line-number-content"></div></div><textarea id="code-input" class="code-input" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" wrap="off" aria-label="JavaScript редактор кода"></textarea></div><div class="editor-accessory" aria-label="Панель редактора"><button data-insert="  " aria-label="Вставить два пробела">⇥ Tab</button><button data-pair="()">( )</button><button data-pair="{}">{ }</button><button data-pair="[]">[ ]</button><button data-pair="&quot;&quot;">&quot; &quot;</button><button data-insert=";">;</button><button data-insert="=">=</button><button data-insert="// ">//</button><button data-insert="await ">await</button><button data-insert="console.log()">log</button></div><section id="output-panel" class="output-panel"><div class="output-header"><button id="output-toggle" class="output-toggle">' + icon('down') + 'Результат</button><span id="output-indicator" class="output-indicator"></span><span id="output-state" class="output-state"></span><div class="output-actions"><button id="output-clear">Очистить</button></div></div><div id="output-tabs" class="output-tabs"></div><div id="output-content" class="output-content"></div></section></section>';
    const input = document.getElementById('code-input');
    input.value = script.code;
    const editorArea = main.querySelector('.editor-area');
    const viewport = document.createElement('div'); viewport.className = 'code-viewport';
    const highlight = document.createElement('pre'); highlight.className = 'code-highlight'; highlight.setAttribute('aria-hidden', 'true');
    const highlightContent = document.createElement('code'); highlightContent.id = 'code-highlight-content'; highlight.appendChild(highlightContent);
    editorArea.appendChild(viewport); viewport.append(highlight, input);
    input.setAttribute('enterkeyhint', 'enter'); input.setAttribute('inputmode', 'text');
    input.oninput = () => { updateLineNumbers(); updateCursor(); queueSave(); updateCompletion(); };
    input.addEventListener('compositionstart', () => { viewport.classList.add('is-composing'); hideCompletion(); });
    input.addEventListener('compositionend', () => { viewport.classList.remove('is-composing'); updateLineNumbers(); updateCursor(); queueSave(); });
    input.onscroll = syncEditorScroll;
    input.onblur = hideCompletion;
    input.onclick = () => { updateCursor(); updateCompletion(); };
    input.onkeyup = updateCursor;
    input.onselect = updateCursor;
    input.onkeydown = event => {
      if (completionKey(event)) return;
      if (event.key === 'Tab') { event.preventDefault(); insertText('  '); }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); runCurrent(); }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') { event.preventDefault(); flushSave(); notify('Сохранено'); }
    };
    document.getElementById('editor-back').onclick = () => navigate('scripts');
    document.getElementById('editor-run').onclick = () => {
      if (window.ScriptRunner && ScriptRunner.isRunning()) { ScriptRunner.stop(); } else runCurrent();
    };
    document.getElementById('editor-more').onclick = () => scriptMenu(state.currentId);
    document.getElementById('output-toggle').onclick = () => { state.outputOpen = !state.outputOpen; renderOutput(); };
    document.getElementById('output-clear').onclick = () => { state.logs = []; renderOutput(); };
    main.querySelectorAll('[data-insert]').forEach(button => { button.onpointerdown = event => event.preventDefault(); button.onclick = () => insertText(button.dataset.insert); });
    main.querySelectorAll('[data-pair]').forEach(button => { button.onpointerdown = event => event.preventDefault(); button.onclick = () => insertPair(button.dataset.pair); });
    updateLineNumbers();
    updateRunButton();
    renderOutput();
    updateViewport();
  }
  const syntaxKeywords = new Set('as async await break case catch class const continue debugger default delete do else export extends false finally for from function get if import in instanceof let new null of return set static super switch this throw true try typeof undefined var void while with yield'.split(' '));
  const syntaxAPIs = new Set('Alert args Calendar CalendarEvent CallbackURL Color config console Contact ContactsContainer ContactsGroup Data Date DateFormatter DatePicker Device Dictation DocumentPicker DrawContext FileManager Font Image importModule JSON Keychain LinearGradient ListWidget Location Mail Math Message module Notification Number Pasteboard Path Photos Point Promise QuickLook Rect RecurrenceRule RelativeDateTimeFormatter Reminder Request Safari Script Set SFSymbol ShareSheet Size Speech String TextField Timer UITable UITableCell UITableRow URL URLScheme UUID WebView XMLParser'.split(' '));
  let completionEnabled = true;
  try { completionEnabled = localStorage.getItem('scriptable-editor-completion-v2') !== 'off'; } catch (_) {}
  const completion = { items: [], selected: -1, start: 0, end: 0, prefix: '' };
  function hideCompletion() { completion.items = []; completion.selected = -1; document.querySelector('.completion-popup')?.remove(); document.getElementById('code-input')?.removeAttribute('aria-activedescendant'); }
  function updateCompletion() {
    const input = document.getElementById('code-input');
    if (!completionEnabled || !input || input.selectionStart !== input.selectionEnd || input.closest('.is-composing')) return hideCompletion();
    const before = input.value.slice(0, input.selectionStart); if (before.length > 400000) return hideCompletion();
    const code = before.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*(?:"|(?=\n|$))|'(?:\\.|[^'\\\n])*(?:'|(?=\n|$))|`(?:\\.|[^`\\])*(?:`|$)/g, value => '\0'.repeat(value.length));
    const token = /(?:([A-Za-z_$][\w$]*)\.)?([A-Za-z_$][\w$]*)$/.exec(code); if (!token) return hideCompletion();
    const owner = token[1], prefix = token[2]; let candidates = [];
    if (owner) {
      let type = owner, instance = false; const variables = {};
      for (const m of code.matchAll(/\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:await\s+)?(?:new\s+)?([A-Za-z_$][\w$]*)(?:\.([A-Za-z_$][\w$]*))?/g)) {
        const derived = { addText: 'WidgetText', addDate: 'WidgetDate', addImage: 'WidgetImage', addStack: 'WidgetStack', addTextField: 'TextField', addSecureTextField: 'TextField', addRow: 'UITableRow' }[m[3]];
        variables[m[1]] = derived || variables[m[2]] || m[2];
      }
      if (variables[owner]) { type = variables[owner]; instance = true; }
      const doc = state.docs.find(item => item.name === type);
      candidates = (doc?.members || []).filter(member => !member.startsWith('-new ') && (instance ? !member.startsWith('+') : !member.startsWith('-'))).map(member => ({ name: member.replace(/^[+-]/, ''), detail: member.startsWith('+') || member.startsWith('-') ? 'Метод · ' + type : 'Свойство · ' + type }));
    } else if (prefix.length >= 2) candidates = [...new Set([...state.docs.map(doc => doc.name), ...syntaxAPIs])].map(name => ({ name, detail: state.docs.find(doc => doc.name === name)?.description || 'JavaScript глобальные объекты' }));
    const matches = candidates.filter(item => item.name.toLowerCase().startsWith(prefix.toLowerCase()) && item.name !== prefix).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 4);
    hideCompletion(); if (!matches.length) return;
    Object.assign(completion, { items: matches, selected: -1, start: input.selectionStart - prefix.length, end: input.selectionStart, prefix });
    const popup = document.createElement('div'); popup.className = 'completion-popup'; popup.id = 'editor-completion'; popup.setAttribute('role', 'listbox'); popup.setAttribute('aria-label', 'Подсказки кода');
    matches.forEach((item, index) => { const button = document.createElement('button'); button.id = 'completion-option-' + index; button.type = 'button'; button.setAttribute('role', 'option'); button.setAttribute('aria-selected', 'false'); const name = document.createElement('strong'), detail = document.createElement('small'); name.textContent = item.name; detail.textContent = item.detail; button.append(name, detail); button.onpointerdown = event => event.preventDefault(); button.onclick = () => acceptCompletion(index); popup.appendChild(button); });
    input.parentElement.appendChild(popup);
  }
  function acceptCompletion(index) {
    const input = document.getElementById('code-input'), item = completion.items[index];
    if (!input || !item || input.selectionStart !== completion.end || input.selectionEnd !== completion.end || input.value.slice(completion.start, completion.end) !== completion.prefix) return hideCompletion();
    input.setRangeText(item.name, completion.start, completion.end, 'end'); hideCompletion(); input.focus({ preventScroll: true }); updateLineNumbers(); updateCursor(); queueSave();
  }
  function completionKey(event) {
    if (event.isComposing || !completion.items.length) return false;
    if (event.key === 'Escape') { event.preventDefault(); hideCompletion(); return true; }
    if (event.key === 'Enter' && completion.selected >= 0) { event.preventDefault(); acceptCompletion(completion.selected); return true; }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return false;
    event.preventDefault(); const length = completion.items.length; completion.selected = completion.selected < 0 ? event.key === 'ArrowDown' ? 0 : length - 1 : (completion.selected + (event.key === 'ArrowDown' ? 1 : -1) + length) % length;
    document.querySelectorAll('.completion-popup button').forEach((button, index) => { const selected = index === completion.selected; button.classList.toggle('selected', selected); button.setAttribute('aria-selected', String(selected)); });
    document.getElementById('code-input')?.setAttribute('aria-activedescendant', 'completion-option-' + completion.selected); return true;
  }
  function highlightCode(value) {
    if (value.length > 400000) return escape(value) + '\n';
    const tokens = /\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*(?:"|(?=\n|$))|'(?:\\.|[^'\\\n])*(?:'|(?=\n|$))|`(?:\\.|[^`\\])*(?:`|$)|\b(?:0[xX][\da-fA-F]+|0[bB][01]+|0[oO][0-7]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b|\b[A-Za-z_$][\w$]*\b|[{}\[\]();.,]|(?:=>|===?|!==?|\?\?|&&|\|\||[+\-*%<>!=?:])/g;
    let output = '', cursor = 0, match;
    while ((match = tokens.exec(value))) {
      output += escape(value.slice(cursor, match.index)); const token = match[0]; let type = '';
      if (token.startsWith('//') || token.startsWith('/*')) type = 'comment';
      else if (/^["'`]/.test(token)) type = 'string';
      else if (/^\d/.test(token)) type = 'number';
      else if (syntaxKeywords.has(token)) type = 'keyword';
      else if (syntaxAPIs.has(token) || state.docs.some(doc => doc.name === token)) type = 'api';
      else if (/^[A-Za-z_$]/.test(token) && /^\s*\(/.test(value.slice(tokens.lastIndex))) type = 'function';
      else if (!/^[A-Za-z_$]/.test(token)) type = 'punctuation';
      output += type ? '<span class="syntax-' + type + '">' + escape(token) + '</span>' : escape(token); cursor = tokens.lastIndex;
    }
    return output + escape(value.slice(cursor)) + '\n';
  }
  function updateLineNumbers() {
    const input = document.getElementById('code-input');
    const gutter = document.getElementById('line-number-content');
    if (!input || !gutter) return;
    gutter.textContent = Array.from({ length: input.value.split('\n').length }, (_, index) => index + 1).join('\n');
    const highlight = document.getElementById('code-highlight-content');
    if (highlight) highlight.innerHTML = highlightCode(input.value);
    syncEditorScroll();
  }
  function syncEditorScroll() {
    const input = document.getElementById('code-input');
    const gutter = document.getElementById('line-number-content');
    if (input && gutter) gutter.style.transform = 'translateY(-' + input.scrollTop + 'px)';
    const highlight = document.getElementById('code-highlight-content');
    if (input && highlight) highlight.style.transform = 'translate(-' + input.scrollLeft + 'px,-' + input.scrollTop + 'px)';
  }
  let viewportBaseline = innerHeight, viewportWidth = innerWidth;
  function updateViewport() {
    const view = window.visualViewport, height = view && view.scale === 1 ? view.height : innerHeight;
    if (Math.abs(innerWidth - viewportWidth) > 40) { viewportWidth = innerWidth; viewportBaseline = innerHeight; }
    document.documentElement.style.setProperty('--app-height', Math.round(height) + 'px');
    const editing = document.activeElement?.id === 'code-input';
    if (!editing) viewportBaseline = Math.max(viewportBaseline, innerHeight);
    document.body.classList.toggle('keyboard-open', editing && height < viewportBaseline - 120);
  }
  window.addEventListener('resize', updateViewport);
  window.visualViewport?.addEventListener('resize', updateViewport);
  window.visualViewport?.addEventListener('scroll', updateViewport);
  document.addEventListener('focusin', updateViewport);
  document.addEventListener('focusout', () => requestAnimationFrame(updateViewport));
  updateViewport();
  function updateCursor() {
    const input = document.getElementById('code-input');
    const display = document.getElementById('cursor-position');
    if (!input || !display) return;
    const before = input.value.slice(0, input.selectionStart).split('\n');
    display.textContent = 'Ln ' + before.length + ', Col ' + (before[before.length - 1].length + 1);
  }
  function insertText(text, pair) {
    const input = document.getElementById('code-input');
    if (!input) return;
    hideCompletion();
    const start = input.selectionStart;
    const end = input.selectionEnd;
    input.setRangeText(text, start, end, 'end');
    if (pair) input.selectionStart = input.selectionEnd = start + 1;
    input.focus({ preventScroll: true });
    updateLineNumbers(); updateCursor(); queueSave();
  }
  function insertPair(pair) {
    const input = document.getElementById('code-input');
    if (!input) return;
    const selected = input.value.slice(input.selectionStart, input.selectionEnd);
    insertText(pair[0] + selected + pair[1], !selected);
  }
  function queueSave() {
    const status = document.getElementById('save-status');
    if (status) status.textContent = 'Сохранение…';
    clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(flushSave, 400);
  }
  function flushSave() {
    clearTimeout(state.saveTimer);
    state.saveTimer = null;
    const input = document.getElementById('code-input');
    const script = getScript(state.currentId);
    if (!input || !script) return true;
    if (script.code === input.value) return true;
    const updated = Object.assign({}, script, { code: input.value, updatedAt: Date.now() });
    const success = saveScript(updated);
    const status = document.getElementById('save-status');
    if (success && status) status.innerHTML = '<span class="save-dot"></span>Сохранено';
    return success;
  }
  window.addEventListener('pagehide', flushSave);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flushSave(); });
  function updateRunButton() {
    const button = document.getElementById('editor-run');
    if (!button) return;
    const running = Boolean(window.ScriptRunner && ScriptRunner.isRunning());
    button.classList.toggle('running', running);
    button.innerHTML = icon(running ? 'stop' : 'play') + '<span>' + (running ? 'Стоп' : 'Запуск') + '</span>';
    button.setAttribute('aria-label', running ? 'Остановить скрипт' : 'Запустить скрипт');
  }
  async function runCurrent(runArgs = {}) {
    if (!window.ScriptRunner) return notify('Среда выполнения ещё не готова');
    if (ScriptRunner.isRunning()) return notify('Другой скрипт уже запущен, сначала остановите его');
    if (!flushSave()) return;
    const script = getScript(state.currentId);
    if (!script) return;
    state.runId = script.id;
    state.logs = [];
    state.widget = null;
    state.preview = null;
    state.outputOpen = true;
    state.outputTab = 'console';
    state.runState = 'running';
    renderOutput();
    try {
      const promise = ScriptRunner.run(script, {
        onLog(level, values) { state.logs.push({ level, text: (Array.isArray(values) ? values : [values]).map(value => typeof value === 'string' ? value : JSON.stringify(value)).join(' '), time: new Date() }); if (state.logs.length > 500) state.logs.shift(); renderOutput(); },
        onWidget(tree, options = {}) { state.widget = tree; state.widgetFamily = options.family || 'medium'; state.outputTab = 'widget'; renderOutput(); },
        onPreview(value, format, options = {}) { state.preview = { value, format }; state.outputTab = 'preview'; renderOutput(); if (options.fullscreen) showFullscreenPreview(); },
        onState(status, message) {
          state.runState = status;
          if (status === 'error' && message && !state.logs.some(log => log.text === message)) state.logs.push({ level: 'error', text: String(message), time: new Date() });
          updateRunButton(); renderOutput();
        }
      }, runArgs);
      updateRunButton();
      await promise;
      if (state.runState === 'running') state.runState = 'done';
      try{
        const latest=hostSync('repo.list',{}).map(cleanScript),current=latest.find(item=>item.id===state.currentId),input=document.getElementById('code-input');
        state.scripts=latest;
        if(!current){notify('Скрипт обновил библиотеку');navigate('scripts');}
        else if(input&&input.value===script.code&&input.value!==current.code){input.value=current.code;input.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('editor-name').textContent=current.name;}
      }catch(error){notify('Ошибка обновления библиотеки: '+error.message);}
    } catch (error) {
      state.runState = 'error';
      const message = error.message || String(error);
      if (!state.logs.some(log => log.text === message)) state.logs.push({ level: 'error', text: message, time: new Date() });
    }
    updateRunButton(); renderOutput();
  }
  function renderOutput() {
    const panel = document.getElementById('output-panel');
    if (!panel) return;
    panel.classList.toggle('output-closed', !state.outputOpen);
    const statuses = { idle: 'Ожидание', running: 'Выполняется', done: 'Готово', error: 'Ошибка', stopped: 'Остановлено' };
    document.getElementById('output-state').textContent = statuses[state.runState] || state.runState;
    document.getElementById('output-indicator').className = 'output-indicator ' + (state.runState === 'running' ? 'running' : state.runState === 'error' ? 'error' : '');
    const tabs = [['console', 'Консоль' + (state.logs.length ? ' · ' + state.logs.length : '')]];
    if (state.widget) tabs.push(['widget', 'Виджет']);
    if (state.preview) tabs.push(['preview', 'Просмотр']);
    if (!tabs.some(tab => tab[0] === state.outputTab)) state.outputTab = 'console';
    const tabBar = document.getElementById('output-tabs');
    tabBar.innerHTML = tabs.map(([id, label]) => '<button class="' + (id === state.outputTab ? 'active' : '') + '" data-output-tab="' + id + '">' + label + '</button>').join('');
    tabBar.querySelectorAll('[data-output-tab]').forEach(button => button.onclick = () => { state.outputTab = button.dataset.outputTab; renderOutput(); });
    const content = document.getElementById('output-content');
    content.replaceChildren();
    if (state.outputTab === 'widget') return renderWidget(content);
    if (state.outputTab === 'preview') return renderPreview(content);
    if (!state.logs.length) { const empty = document.createElement('p'); empty.className = 'console-empty'; empty.textContent = state.runState === 'running' ? 'Скрипт выполняется…' : state.runState === 'done' ? 'Готово. Используйте console.log() для вывода сообщений.' : 'Здесь появится результат запуска.\nconsole.log("Hello, Android!");'; content.appendChild(empty); }
    state.logs.forEach(log => {
      const row = document.createElement('div'); row.className = 'log-row log-' + (['error', 'warn', 'info'].includes(log.level) ? log.level : 'info');
      const time = document.createElement('span'); time.className = 'log-time'; time.textContent = log.time.toLocaleTimeString('ru-RU', { hour12: false });
      const body = document.createElement('span'); body.className = 'log-body'; body.textContent = log.text;
      row.append(time, body); content.appendChild(row);
    });
    content.scrollTop = content.scrollHeight;
  }
  function activateWidgetLink(value) {
    let url;
    try { url = new URL(value); }
    catch (_) { return notify('Некорректная ссылка виджета'); }
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      return hostCall('safari.open', { url: value }).catch(error => notify(error.message));
    }
    // A preview can only rerun its own script. Never forward a custom scheme
    // to the browser or execute a different script via a widget link.
    if (!['scriptable-android:', 'scriptable:'].includes(url.protocol) ||
        url.host !== 'run' || url.username || url.password ||
        (url.pathname !== '' && url.pathname !== '/')) {
      return notify('Эта ссылка недоступна в предпросмотре');
    }
    const script = getScript(state.currentId);
    const params = url.searchParams;
    if (!script || state.runId !== script.id ||
        (params.has('id') ? params.get('id') !== script.id : params.get('scriptName') !== script.name)) {
      return notify('В предпросмотре можно запустить только текущий скрипт');
    }
    const queryParameters = Object.fromEntries(params);
    return runCurrent({ queryParameters, widgetParameter: params.get('widgetParameter'),
                        shortcutParameter: params.get('shortcutParameter') });
  }
  function treeElement(node, depth) {
    if (!node || typeof node !== 'object' || depth > 20) return document.createElement('span');
    let element;
    if (node.type === 'text' || node.type === 'date') { element = document.createElement('div'); element.className = 'widget-text'; element.textContent = node.type === 'date' ? widgetDateText(node) : String(node.text || ''); }
    else if (node.type === 'spacer') { element = document.createElement('div'); element.className = 'widget-spacer'; if (Number.isFinite(node.length)) element.style.height = Math.min(300, Math.max(0, node.length)) + 'px'; else element.style.flex = '1'; }
    else if (node.type === 'image') { element = document.createElement('img'); element.className = 'widget-image'; const src = node.src || node.data || node.image; if (validImageURL(src)) element.src = src; element.alt = node.description || 'Изображение виджета'; element.style.objectFit = node.contentMode === 'fill' ? 'cover' : 'contain'; if (node.tintColor || node.imageTintColor) { const tint = node.tintColor || node.imageTintColor; if (/^#[a-f0-9]{3,8}$/i.test(tint) && validImageURL(src)) { const tinted = document.createElement('span'); tinted.className = 'widget-image widget-tinted-image'; tinted.style.backgroundColor = tint; tinted.style.webkitMaskImage = 'url(' + JSON.stringify(src) + ')'; tinted.style.maskImage = 'url(' + JSON.stringify(src) + ')'; element.style.opacity = '0'; tinted.appendChild(element); element = tinted; } } }
    else { element = document.createElement('div'); element.className = 'widget-stack'; if (node.layout === 'horizontal') { element.style.flexDirection = 'row'; element.style.alignItems = 'center'; } (Array.isArray(node.children) ? node.children.slice(0, 150) : []).forEach(child => element.appendChild(treeElement(child, depth + 1))); }
    const cssColor = value => typeof value === 'string' && /^(#[a-f0-9]{3,8}|rgba?\([\d.,\s]+\)|[a-z]+)$/i.test(value);
    if (cssColor(node.color)) element.style.color = node.color;
    if (cssColor(node.backgroundColor)) element.style.backgroundColor = node.backgroundColor;
    const gradient = widgetGradient(node.backgroundGradient), background = node.backgroundImage;
    if (gradient) element.style.backgroundImage = gradient;
    if (validImageURL(background)) { element.style.backgroundImage = 'url(' + JSON.stringify(background) + ')' + (gradient ? ',' + gradient : ''); element.style.backgroundSize = 'cover'; element.style.backgroundPosition = 'center'; }
    if (node.font && typeof node.font === 'object') { if (Number.isFinite(node.font.size)) element.style.fontSize = Math.min(80, Math.max(6, node.font.size)) + 'px'; if (node.font.weight) element.style.fontWeight = String(node.font.weight); if (node.font.family === 'monospace' || /mono/i.test(node.font.family || '')) element.style.fontFamily = 'var(--mono)'; }
    if (Number.isFinite(node.spacing)) element.style.gap = Math.min(100, Math.max(0, node.spacing)) + 'px';
    if (Array.isArray(node.padding) && node.padding.length === 4) { const values = node.padding.map(value => Math.min(100, Math.max(0, Number(value) || 0))); element.style.padding = [values[0], values[3], values[2], values[1]].map(value => value + 'px').join(' '); }
    const alignment = node.textAlign || node.alignment;
    if (alignment === 'center' || alignment === 'right') element.style.textAlign = alignment;
    if (Number.isFinite(node.cornerRadius)) element.style.borderRadius = Math.min(50, Math.max(0, node.cornerRadius)) + 'px';
    const size = node.type === 'image' ? node.imageSize || node.size : node.size;
    if (size && Number.isFinite(size.width) && size.width > 0) element.style.width = Math.min(700, size.width) + 'px';
    if (size && Number.isFinite(size.height) && size.height > 0) element.style.height = Math.min(700, size.height) + 'px';
    const opacity = node.type === 'image' ? node.imageOpacity : node.textOpacity;
    if (Number.isFinite(opacity)) element.style.opacity = String(Math.max(0, Math.min(1, opacity)));
    if (Number.isFinite(node.lineLimit) && node.lineLimit > 0) { element.style.display = '-webkit-box'; element.style.webkitBoxOrient = 'vertical'; element.style.webkitLineClamp = String(Math.floor(node.lineLimit)); element.style.overflow = 'hidden'; }
    if (Number.isFinite(node.borderWidth) && node.borderWidth > 0) { element.style.borderWidth = Math.min(20, node.borderWidth) + 'px'; element.style.borderStyle = 'solid'; if (cssColor(node.borderColor)) element.style.borderColor = node.borderColor; }
    if (node.type !== 'text' && node.type !== 'date' && node.type !== 'image' && ['top', 'center', 'bottom'].includes(node.alignment)) element.style.alignItems = node.alignment === 'top' ? 'flex-start' : node.alignment === 'bottom' ? 'flex-end' : 'center';
    if (node.type !== 'text' && node.type !== 'date' && Number.isFinite(node.cornerRadius)) element.style.overflow = 'hidden';
    if (typeof node.url === 'string' && node.url) {
      element.classList.add('widget-link');
      element.setAttribute('role', 'link');
      element.tabIndex = 0;
      const activate = event => {
        event.preventDefault();
        event.stopPropagation();
        if (event.repeat) return;
        activateWidgetLink(node.url);
      };
      element.onclick = activate;
      element.onkeydown = event => {
        if (event.key === 'Enter' || event.key === ' ') activate(event);
      };
    }
    return element;
  }
  function validImageURL(value) { return typeof value === 'string' && /^(data:image\/(?:png|jpeg|gif|webp);base64,|https?:\/\/)/i.test(value); }
  function widgetGradient(gradient) {
    if (!gradient || !Array.isArray(gradient.colors) || !gradient.colors.length || gradient.colors.some(c => typeof c !== 'string' || !/^#[a-f0-9]{3,8}$/i.test(c))) return '';
    const start = gradient.startPoint || { x: 0, y: 0 }, end = gradient.endPoint || { x: 0, y: 1 }, angle = Math.atan2(Number(end.x) - Number(start.x), Number(start.y) - Number(end.y)) * 180 / Math.PI;
    const stops = gradient.colors.map((c, i) => c + ' ' + (Math.max(0, Math.min(1, Number(gradient.locations?.[i] ?? i / Math.max(1, gradient.colors.length - 1)))) * 100) + '%');
    return 'linear-gradient(' + (Number.isFinite(angle) ? angle : 180) + 'deg,' + stops.join(',') + ')';
  }
  function widgetDateText(node) {
    const date = new Date(node.date); if (!Number.isFinite(date.getTime())) return String(node.text || '');
    if (node.dateStyle === 'time') return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    if (node.dateStyle === 'relative') { const seconds = (date.getTime() - Date.now()) / 1000; const [unit, divisor] = Math.abs(seconds) >= 86400 ? ['day', 86400] : Math.abs(seconds) >= 3600 ? ['hour', 3600] : Math.abs(seconds) >= 60 ? ['minute', 60] : ['second', 1]; return new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' }).format(Math.round(seconds / divisor), unit); }
    if (node.dateStyle === 'timer' || node.dateStyle === 'offset') { const difference = Math.floor((Date.now() - date.getTime()) / 1000), seconds = Math.abs(difference), clock = Math.floor(seconds / 3600) + ':' + String(Math.floor(seconds % 3600 / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0'); return (node.dateStyle === 'offset' ? difference < 0 ? '-' : '+' : '') + clock; }
    return date.toLocaleDateString();
  }
  function renderWidget(content) {
    const wrap = document.createElement('div'); wrap.className = 'widget-preview-wrap';
    const preview = treeElement(state.widget, 0); preview.classList.add('widget-preview'); preview.dataset.family = state.widgetFamily || 'medium'; wrap.appendChild(preview);
    const note = document.createElement('p'); note.className = 'widget-footnote'; note.textContent = 'После добавления можно выбрать скрипт, параметры и частоту обновления.'; wrap.appendChild(note);
    const button = document.createElement('button'); button.className = 'widget-pin'; button.innerHTML = icon('widget') + 'На главный экран'; button.onclick = async () => {
      if (!native()) return notify('Добавьте виджет в приложении Android');
      button.disabled = true;
      try { await hostCall('widget.pin', { scriptId: state.runId, tree: state.widget, family: state.widgetFamily || 'medium' }); notify('Запрос отправлен, подтвердите добавление в системном окне'); } catch (error) { notify('Ошибка добавления: ' + error.message); }
      button.disabled = false;
    };
    wrap.appendChild(button); content.appendChild(wrap);
  }
  function renderPreview(content) {
    const preview = state.preview;
    if (!preview) return;
    const value = preview.value;
    if (preview.format === 'html') { const iframe = document.createElement('iframe'); iframe.className = 'preview-frame'; iframe.setAttribute('sandbox', ''); iframe.setAttribute('title', 'HTML Просмотр'); iframe.srcdoc = String(value); content.appendChild(iframe); }
    else if (preview.format === 'image' && typeof value === 'string' && /^(data:image\/(?:png|jpeg|gif|webp);base64,|https?:\/\/)/i.test(value)) { const img = document.createElement('img'); img.className = 'preview-image'; img.src = value; img.alt = 'Просмотр изображения'; content.appendChild(img); }
    else { const pre = document.createElement('pre'); pre.className = 'preview-text'; pre.textContent = typeof value === 'string' ? value : JSON.stringify(value, null, 2); content.appendChild(pre); }
  }
  function showFullscreenPreview() {
    showModal('Просмотр', '<div id="fullscreen-preview-content" class="fullscreen-preview-content"></div>');
    modalRoot.querySelector('.modal')?.classList.add('fullscreen-modal');
    const content = document.getElementById('fullscreen-preview-content'); if (content) renderPreview(content);
  }
  let modalPreviousFocus = null;
  function showModal(title, body, footer) {
    modalPreviousFocus = document.activeElement;
    modalRoot.innerHTML = '<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-heading"><h2 id="modal-title">' + escape(title) + '</h2><button class="modal-close" id="modal-close" aria-label="Закрыть">' + icon('close') + '</button></div>' + body + (footer ? '<div class="modal-footer">' + footer + '</div>' : '') + '</section></div>';
    document.getElementById('modal-close').onclick = closeModal;
    modalRoot.querySelector('.modal-backdrop').onclick = event => { if (event.target === event.currentTarget) closeModal(); };
    const input = modalRoot.querySelector('input');
    setTimeout(() => { const target = input || document.getElementById('modal-close'); if (target) target.focus({ preventScroll: true }); }, 50);
  }
  function closeModal() {
    if (!modalRoot.firstChild) return;
    modalRoot.replaceChildren();
    if (modalPreviousFocus && modalPreviousFocus.isConnected) modalPreviousFocus.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', event => {
    if (!modalRoot.firstChild) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'Tab') {
      const items = Array.from(modalRoot.querySelectorAll('button,input,select,a[href]')).filter(el => !el.disabled);
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  function scriptProperties(id) {
    flushSave();
    const existing = id ? getScript(id) : null;
    let selectedColor = existing ? existing.color : colors[0];
    let selectedIcon = existing ? existing.icon : 'code';
    showModal(existing ? 'Настройки скрипта' : 'Новый скрипт', '<label class="modal-label" for="script-name">Название скрипта</label><input class="modal-input" id="script-name" maxlength="100" placeholder="Введите название" value="' + escape(existing ? existing.name : '') + '"><span class="modal-label">Цвет</span><div class="color-grid">' + colors.map(color => '<button class="color-swatch' + (selectedColor === color ? ' selected' : '') + '" data-color="' + color + '" style="background:' + color + ';--swatch:' + color + '" aria-label="Цвет ' + color + '"></button>').join('') + '</div><span class="modal-label">Значок</span><div class="icon-grid">' + scriptIcons.map(symbol => '<button class="icon-choice' + (selectedIcon === symbol ? ' selected' : '') + '" data-icon="' + symbol + '" aria-label="Значок ' + symbol + '">' + icon(symbol) + '</button>').join('') + '</div>', '<button id="properties-cancel" class="secondary-button">Отмена</button><button id="properties-save" class="primary-button">' + (existing ? 'Сохранить' : 'Создать') + '</button>');
    modalRoot.querySelectorAll('[data-color]').forEach(button => button.onclick = () => { selectedColor = button.dataset.color; modalRoot.querySelectorAll('[data-color]').forEach(el => el.classList.toggle('selected', el === button)); });
    modalRoot.querySelectorAll('[data-icon]').forEach(button => button.onclick = () => { selectedIcon = button.dataset.icon; modalRoot.querySelectorAll('[data-icon]').forEach(el => el.classList.toggle('selected', el === button)); });
    document.getElementById('properties-cancel').onclick = closeModal;
    const commit = () => {
      const name = document.getElementById('script-name').value.trim();
      if (!name) { document.getElementById('script-name').focus(); return notify('Введите название скрипта'); }
      const script = existing ? Object.assign({}, existing, { name, color: selectedColor, icon: selectedIcon, updatedAt: Date.now() }) : { id: uniqueId(), name, color: selectedColor, icon: selectedIcon, updatedAt: Date.now(), code: '// ' + name.replace(/[\r\n]/g, ' ') + '\n// Напишите код и нажмите «Запуск».\n\nconsole.log("Привет, Android!");\n' };
      if (saveScript(script)) { closeModal(); if (!existing) openScript(script.id); else if (state.currentId) { document.getElementById('editor-name').textContent = script.name; } else renderScripts(); }
    };
    document.getElementById('properties-save').onclick = commit;
    document.getElementById('script-name').onkeydown = event => { if (event.key === 'Enter') commit(); };
  }
  function scriptMenu(id) {
    flushSave();
    const script = getScript(id);
    if (!script) return;
    showModal(script.name, '<div class="action-list"><button id="action-edit">' + icon('edit') + 'Название, цвет и значок</button><button id="action-copy">' + icon('copy') + 'Создать копию</button><button id="action-export">' + icon('upload') + 'Экспорт в .js</button><button id="action-delete" class="danger">' + icon('trash') + 'Удалить скрипт</button></div>');
    document.getElementById('action-edit').onclick = () => scriptProperties(id);
    document.getElementById('action-copy').onclick = () => {
      const copy = Object.assign({}, script, { id: uniqueId(), name: uniqueName(script.name + ' копия'), updatedAt: Date.now() });
      if (saveScript(copy)) { closeModal(); notify('Копия создана'); openScript(copy.id); }
    };
    document.getElementById('action-export').onclick = () => { closeModal(); exportScript(id); };
    document.getElementById('action-delete').onclick = () => confirmDelete(id);
  }
  function confirmDelete(id) {
    const script = getScript(id);
    if (!script) return;
    showModal('Удалить скрипт?', '<p class="modal-copy">«' + escape(script.name) + '» будет удалён с устройства. Перед удалением можно экспортировать копию.</p>', '<button id="delete-cancel" class="secondary-button">Оставить</button><button id="delete-confirm" class="danger-button">Удалить</button>');
    document.getElementById('delete-cancel').onclick = closeModal;
    document.getElementById('delete-confirm').onclick = () => {
      try {
        if (state.runId === id && window.ScriptRunner && ScriptRunner.isRunning()) ScriptRunner.stop();
        hostSync('repo.delete', { id });
        state.scripts = state.scripts.filter(item => item.id !== id);
        closeModal();
        if (state.currentId === id) navigate('scripts'); else render();
        notify('Скрипт удалён');
      } catch (error) { notify('Ошибка удаления: ' + error.message); }
    };
  }
  async function importScript() {
    try {
      const imported = await hostCall('repo.import', {});
      if (!imported) return;
      const script = cleanScript(Object.assign({}, imported, { id: uniqueId(), name: uniqueName(imported.name || 'Импортированный скрипт'), updatedAt: Date.now() }));
      if (saveScript(script)) { notify('Скрипт импортирован. Нажмите «Запуск»'); openScript(script.id); }
    } catch (error) {
      if (native()) return notify('Ошибка импорта: ' + error.message);
      browserImport();
    }
  }
  function browserImport() {
    const input = document.createElement('input'); input.type = 'file'; input.accept = '.js,.mjs,.txt,text/javascript,application/javascript,text/plain';
    input.onchange = async () => {
      const file = input.files[0]; if (!file) return;
      if (file.size > 2 * 1024 * 1024) return notify('Выберите скрипт размером менее 2 МБ');
      try {
        const code = await file.text();
        const script = cleanScript({ id: uniqueId(), name: uniqueName(file.name.replace(/\.(?:m?js|txt)$/i, '')), code, color: colors[0], icon: 'code', updatedAt: Date.now() });
        if (saveScript(script)) { notify('Скрипт импортирован'); openScript(script.id); }
      } catch (error) { notify('Ошибка импорта: ' + error.message); }
    };
    input.click();
  }
  async function exportScript(id) {
    flushSave();
    const script = getScript(id); if (!script) return;
    try { const result = await hostCall('repo.export', { id }); if (result !== false) notify('Скрипт экспортирован'); }
    catch (error) {
      if (native()) return notify('Ошибка экспорта: ' + error.message);
      const url = URL.createObjectURL(new Blob([script.code], { type: 'application/javascript;charset=utf-8' }));
      const anchor = document.createElement('a'); anchor.href = url; anchor.download = script.name.replace(/[\\/:*?"<>|]/g, '_') + '.js'; anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 5000); notify('Скачан файл JavaScript файла');
    }
  }
  window.__openScript = (id, run, options={}) => {
    try{state.scripts=hostSync('repo.list',{}).map(cleanScript);}catch(error){notify(error.message);return false;}
    if(run&&window.ScriptRunner?.isRunning())ScriptRunner.stop();
    const opened=openScript(String(id),Boolean(run));if(opened&&options.settings)scriptMenu(String(id));return opened;
  };
  window.__goBack = () => {
    if (modalRoot.firstChild) { closeModal(); return true; }
    if (state.currentId) { navigate('scripts'); return true; }
    if (state.tab !== 'scripts') { navigate('scripts'); return true; }
    return false;
  };
  async function init() {
    main.innerHTML = '<div class="loading">Загрузка скриптов…</div>';
    try {
      if (window.Host && Host.ready) await Host.ready;
      const bootstrap = hostSync('bootstrap', {});
      state.scripts = (bootstrap.scripts || []).map(cleanScript);
      state.settings = Object.assign(state.settings, bootstrap.settings || {});
      if (!['auto', 'light', 'dark'].includes(state.settings.theme)) state.settings.theme = 'auto';
      state.settings.fontSize = Math.min(24, Math.max(10, Number(state.settings.fontSize) || 13));
      state.device = bootstrap.device || {};
      const results = await Promise.allSettled([fetch('examples.json').then(res => { if (!res.ok) throw new Error('Ошибка загрузки примеров'); return res.json(); }), fetch('docs.json').then(res => { if (!res.ok) throw new Error('Ошибка загрузки справки'); return res.json(); })]);
      if (results[0].status === 'fulfilled' && Array.isArray(results[0].value)) state.examples = results[0].value;
      if (results[1].status === 'fulfilled' && Array.isArray(results[1].value)) state.docs = results[1].value;
      applySettings(); navRender(); render();
      window.__appReady = true;
      if (bootstrap.openScriptId) openScript(bootstrap.openScriptId, Boolean(bootstrap.runScript));
      hostCall('ui.ready', {}).catch(() => {});
    } catch (error) { main.innerHTML = '<div class="error-box">Не удалось открыть приложение: ' + escape(error.message) + '<br>Закройте приложение и откройте снова.</div>'; }
  }
  init();
})();



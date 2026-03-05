
// ===============================
// Smart To‑Do List — Vanilla JS
// Features: filters, inline edit, stats, localStorage, theme toggle
// ===============================
(function () {
  'use strict';

  // ---- State & Storage ----
  const STORAGE_KEYS = {
    TASKS: 'smartTodo.tasks',
    FILTER: 'smartTodo.filter',
    THEME: 'smartTodo.theme'
  };

  /** @type {{id:number,title:string,completed:boolean}[]} */
  let tasks = loadTasks();
  let currentFilter = localStorage.getItem(STORAGE_KEYS.FILTER) || 'all';

  // ---- DOM ----
  const els = {
    form: document.getElementById('taskForm'),
    input: document.getElementById('taskInput'),
    list: document.getElementById('taskList'),
    empty: document.getElementById('emptyState'),
    alert: document.getElementById('alert'),
    stats: {
      total: document.getElementById('statTotal'),
      completed: document.getElementById('statCompleted'),
      pending: document.getElementById('statPending')
    },
    filters: Array.from(document.querySelectorAll('.filter-btn')),
    themeToggle: document.getElementById('themeToggle')
  };

  // ---- Init Theme ----
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  applyTheme(savedTheme);

  // ---- Initial Render ----
  setActiveFilterButton(currentFilter);
  renderTasks(currentFilter);
  updateStats();

  // ---- Events ----
  els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = els.input.value.trim();
    if (!title) return showAlert('Please enter a task title.');
    addTask(title);
    els.input.value = '';
  });

  els.filters.forEach(btn => btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    localStorage.setItem(STORAGE_KEYS.FILTER, currentFilter);
    setActiveFilterButton(currentFilter);
    renderTasks(currentFilter);
  }));

  // Event delegation for list actions
  els.list.addEventListener('click', (e) => {
    const target = /** @type {HTMLElement} */(e.target);
    const item = target.closest('.task');
    if (!item) return;
    const id = Number(item.dataset.id);

    if (target.closest('.delete')) {
      deleteTask(id);
    }
  });

  els.list.addEventListener('change', (e) => {
    const target = /** @type {HTMLElement} */(e.target);
    if ((target instanceof HTMLInputElement) && target.type === 'checkbox') {
      const item = target.closest('.task');
      if (!item) return;
      const id = Number(item.dataset.id);
      toggleComplete(id, target.checked);
    }
  });

  // Inline edit (double‑click title)
  els.list.addEventListener('dblclick', (e) => {
    const titleEl = /** @type {HTMLElement} */(e.target);
    if (!titleEl.classList.contains('task-title')) return;
    const item = titleEl.closest('.task');
    if (!item) return;
    const id = Number(item.dataset.id);
    startInlineEdit(id, titleEl);
  });

  // Theme toggle
  els.themeToggle.addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light');
    const theme = isLight ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    els.themeToggle.setAttribute('aria-pressed', String(isLight));
    els.themeToggle.textContent = isLight ? '☀️' : '🌙';
  });

  // ---- Functions ----
  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.TASKS);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }

  function addTask(title) {
    const task = { id: Date.now(), title, completed: false };
    tasks.push(task); // .push()
    saveTasks();
    renderTasks(currentFilter);
    updateStats();
  }

  function deleteTask(id) {
    const idx = tasks.findIndex(t => t.id === id); // .findIndex()
    if (idx > -1) {
      tasks.splice(idx, 1); // .splice()
      saveTasks();
      renderTasks(currentFilter);
      updateStats();
    }
  }

  function toggleComplete(id, value) {
    const idx = tasks.findIndex(t => t.id === id);
    if (idx > -1) {
      tasks[idx].completed = value;
      saveTasks();
      renderTasks(currentFilter);
      updateStats();
    }
  }

  function startInlineEdit(id, titleEl) {
    // Prevent multiple editors
    if (titleEl.classList.contains('editing')) return;
    titleEl.classList.add('editing');
    const original = titleEl.textContent || '';

    const input = document.createElement('input');
    input.type = 'text';
    input.value = original;
    input.className = 'edit-input';
    input.style.width = '100%';

    // Replace content temporarily
    titleEl.textContent = '';
    titleEl.appendChild(input);
    input.focus();
    input.setSelectionRange(original.length, original.length);

    const commit = () => {
      const newVal = input.value.trim();
      titleEl.classList.remove('editing');
      if (!newVal) {
        showAlert('Task title cannot be empty.');
        titleEl.textContent = original; // revert
        return;
      }
      updateTaskTitle(id, newVal);
    };

    const cancel = () => {
      titleEl.classList.remove('editing');
      titleEl.textContent = original;
    };

    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') commit();
      if (ev.key === 'Escape') cancel();
    });
    input.addEventListener('blur', commit);
  }

  function updateTaskTitle(id, title) {
    const idx = tasks.findIndex(t => t.id === id);
    if (idx > -1) {
      tasks[idx] = { ...tasks[idx], title }; // .map() not required here
      saveTasks();
      renderTasks(currentFilter);
    }
  }

  function renderTasks(filter) {
    const filtered = tasks.filter(t => {
      if (filter === 'completed') return t.completed;
      if (filter === 'pending') return !t.completed;
      return true; // all
    });

    els.list.innerHTML = filtered.map(taskTemplate).join('');
    const hasItems = filtered.length > 0;
    els.empty.style.display = hasItems ? 'none' : 'block';
  }

  function taskTemplate(t) {
    return `
      <li class="task ${t.completed ? 'completed' : ''}" data-id="${t.id}">
        <label class="checkbox">
          <input type="checkbox" ${t.completed ? 'checked' : ''} aria-label="Mark complete" />
        </label>
        <div class="task-title" tabindex="0" title="Double‑click to edit">${escapeHtml(t.title)}</div>
        <div class="actions">
          <button class="icon-btn delete" title="Delete task" aria-label="Delete">🗑️</button>
        </div>
      </li>`;
  }

  function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    els.stats.total.textContent = String(total);
    els.stats.completed.textContent = String(completed);
    els.stats.pending.textContent = String(pending);
  }

  function setActiveFilterButton(filter) {
    els.filters.forEach(b => {
      const active = b.dataset.filter === filter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
  }

  function showAlert(msg) {
    els.alert.textContent = msg;
    setTimeout(() => { if (els.alert.textContent === msg) els.alert.textContent = ''; }, 2500);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, s => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[s]);
  }

  function applyTheme(theme) {
    const isLight = theme === 'light';
    document.documentElement.classList.toggle('light', isLight);
    localStorage.setItem(STORAGE_KEYS.THEME, isLight ? 'light' : 'dark');
    if (els.themeToggle) {
      els.themeToggle.setAttribute('aria-pressed', String(isLight));
      els.themeToggle.textContent = isLight ? '☀️' : '🌙';
    }
  }
})();

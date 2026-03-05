// =====================
// Data & Persistence
// =====================
const STORAGE_KEY = 'employee_skill_tracker_v1';
let employees = [];
let activeFilter = 'all';
let searchQuery = '';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    employees = raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to parse storage', e);
    employees = [];
  }
}
function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

// =====================
// Form + Validation
// =====================
const form = $('#employee-form');
const idEl = $('#emp-id');
const nameEl = $('#name');
const emailEl = $('#email');
const deptEl = $('#dept');
const certEl = $('#certified');

const errName = $('#err-name');
const errEmail = $('#err-email');

function validateName() {
  const v = nameEl.value.trim();
  if (v.length < 3) { errName.textContent = 'Name must be at least 3 characters.'; return false; }
  errName.textContent = ''; return true;
}
function validateEmail() {
  const v = emailEl.value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  if (!ok) { errEmail.textContent = 'Enter a valid email address.'; return false; }
  errEmail.textContent = ''; return true;
}

nameEl.addEventListener('blur', validateName);
emailEl.addEventListener('blur', validateEmail);

// =====================
// Skill Tags Input
// =====================
function createTagsInput(container) {
  const input = document.createElement('input');
  input.setAttribute('aria-label', 'Add a skill and press Enter');
  container.appendChild(input);

  const state = new Set();

  function render() {
    // remove existing tags
    $$('.tag', container).forEach(t => t.remove());
    // insert tags before input
    [...state].forEach(s => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.innerHTML = `<span>${s}</span><button class="remove" aria-label="Remove ${s}" title="Remove ${s}">×</button>`;
      tag.querySelector('.remove').addEventListener('click', () => { state.delete(s); render(); });
      container.insertBefore(tag, input);
    });
  }

  function addTag(val) {
    const v = (val || '').trim();
    if (!v) return;
    state.add(v);
    render();
    input.value = '';
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag(input.value);
    } else if (e.key === 'Backspace' && input.value === '') {
      // remove last
      const last = [...state].pop();
      if (last) { state.delete(last); render(); }
    }
  });

  container.addEventListener('paste', (e) => {
    const text = (e.clipboardData || window.clipboardData).getData('text');
    if (text) { text.split(/[,;\n]/).forEach(t => addTag(t)); e.preventDefault(); }
  });

  return {
    get value() { return [...state]; },
    set value(arr) { state.clear(); (arr || []).forEach(v => state.add(v)); render(); },
    focus() { input.focus(); }
  };
}

const skillsUI = createTagsInput($('#skills-input'));

// =====================
// CRUD Operations
// =====================
function clearForm() {
  idEl.value = '';
  form.reset();
  skillsUI.value = [];
}

function handleSubmit(e) {
  e.preventDefault();
  const ok = validateName() & validateEmail();
  if (!ok) return;

  const payload = {
    id: idEl.value ? Number(idEl.value) : Date.now(),
    name: nameEl.value.trim(),
    email: emailEl.value.trim(),
    department: deptEl.value,
    skills: skillsUI.value,
    certified: certEl.checked
  };

  const idx = employees.findIndex(x => x.id === payload.id);
  if (idx >= 0) {
    employees[idx] = payload; // update
  } else {
    employees.push(payload); // create
  }
  saveToStorage();
  render();
  clearForm();
}

form.addEventListener('submit', handleSubmit);
$('#reset-btn').addEventListener('click', () => clearForm());

// Edit / Delete Handlers
function onEdit(id) {
  const emp = employees.find(e => e.id === id);
  if (!emp) return;
  idEl.value = String(emp.id);
  nameEl.value = emp.name;
  emailEl.value = emp.email;
  deptEl.value = emp.department;
  certEl.checked = !!emp.certified;
  skillsUI.value = emp.skills || [];
  window.scrollTo({ top: 0, behavior: 'smooth' });
  skillsUI.focus();
}
function onDelete(id) {
  if (!confirm('Delete this employee?')) return;
  employees = employees.filter(e => e.id !== id);
  saveToStorage();
  render();
}

// =====================
// Filtering, Search, Stats
// =====================
$('#search').addEventListener('input', (e) => { searchQuery = e.target.value.toLowerCase(); renderTable(); });
$$('.chip').forEach(btn => btn.addEventListener('click', () => {
  $$('.chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  renderTable();
}));

function applyFilters(list) {
  let arr = [...list];
  if (activeFilter === 'certified') arr = arr.filter(e => e.certified);
  else if (activeFilter !== 'all') arr = arr.filter(e => e.department === activeFilter);
  if (searchQuery) {
    arr = arr.filter(e => {
      const hay = (e.name + ' ' + e.email + ' ' + (e.skills || []).join(' ')).toLowerCase();
      return hay.includes(searchQuery);
    });
  }
  return arr;
}

function updateStats(list) {
  $('#stat-total').textContent = String(list.length);
  const certified = list.filter(e => e.certified).length;
  $('#stat-cert').textContent = String(certified);
  $('#stat-noncert').textContent = String(list.length - certified);
  const skillCounts = list.flatMap(e => e.skills || [])
    .reduce((acc, s) => { acc[s] = (acc[s] || 0) + 1; return acc; }, {});
  const top = Object.entries(skillCounts).sort((a, b) => b[1] - a[1])[0];
  $('#stat-top-skill').textContent = top ? `${top[0]} (${top[1]})` : '—';
}

function renderTable() {
  const tbody = $('#tbody');
  tbody.innerHTML = '';
  const list = applyFilters(employees);
  updateStats(list);

  if (list.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="6" style="color:#9ca3af">No employees found.</td>`;
    tbody.appendChild(tr);
    return;
  }

  list.forEach(emp => {
    const tr = document.createElement('tr');
    const skills = (emp.skills || []).join(', ');
    tr.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.department}</td>
      <td>${skills}</td>
      <td>${emp.certified ? 'Yes' : 'No'}</td>
      <td>
        <div class="action">
          <button class="icon-btn edit" title="Edit">Edit</button>
          <button class="icon-btn delete" title="Delete">Delete</button>
        </div>
      </td>`;
    const [editBtn, delBtn] = $$('.icon-btn', tr);
    editBtn.addEventListener('click', () => onEdit(emp.id));
    delBtn.addEventListener('click', () => onDelete(emp.id));
    tbody.appendChild(tr);
  });
}

function render() {
  renderTable();
}

// =====================
// CSV Export & Clear
// =====================
function toCSV(rows) {
  const header = ['Name', 'Email', 'Department', 'Skills', 'Certified'];
  const csvRows = [header.join(',')];
  rows.forEach(e => {
    const line = [e.name, e.email, e.department, (e.skills || []).join('; '), e.certified ? 'Yes' : 'No']
      .map(v => '"' + String(v).replaceAll('"', '""') + '"').join(',');
    csvRows.push(line);
  });
  return csvRows.join('\n');
}

$('#download-csv').addEventListener('click', () => {
  const list = applyFilters(employees);
  const blob = new Blob([toCSV(list)], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'employee_report.csv';
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
});

$('#clear-storage').addEventListener('click', () => {
  if (confirm('This will remove all saved employees. Continue?')) {
    employees = [];
    saveToStorage();
    render();
    clearForm();
  }
});

// =====================
// Boot
// =====================
loadFromStorage();
render();

// Seed some demo data on first run if empty
if (employees.length === 0) {
  employees = [
    { id: Date.now() - 2, name: 'umar farook', email: 'umar@technova.com', department: 'HR', skills: ['HTML', 'CSS'], certified: true },
    { id: Date.now() - 1, name: 'Rahul Mehta', email: 'rahul@technova.com', department: 'Engineering', skills: ['JavaScript', 'SQL'], certified: false }
  ];
  saveToStorage();
  render();
}

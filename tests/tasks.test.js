import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createTask,
  addTask,
  toggleTask,
  removeTask,
  restoreTask,
  countActive,
  countDone,
  countOverdue,
  moveDoneToEnd,
  todayString,
  isOverdue,
  formatDue,
  filterTasks,
  getPriority,
  sortByPriority,
  searchTasks,
  listView,
} from '../src/tasks.js';

const TODAY = '2026-11-23';
const ids = (view) => view.tasks.map((task) => task.id);

test('createTask usuwa spacje z początku i końca', () => {
  assert.deepEqual(createTask('  Kupić mleko  ', 1), { id: 1, title: 'Kupić mleko', done: false });
});

test('createTask nie przyjmuje pustej treści', () => {
  assert.throws(() => createTask('   '), /treść/);
});

test('addTask dodaje zadanie na koniec i nie zmienia starej listy', () => {
  const before = [{ id: 1, title: 'A', done: false }];
  const after = addTask(before, 'B', 2);
  assert.equal(after.length, 2);
  assert.equal(after[1].title, 'B');
  assert.equal(before.length, 1);
});

test('addTask wstawia nowe zadanie przed zrobionymi, zrobione zostają na końcu', () => {
  const before = [
    { id: 1, title: 'A', done: false },
    { id: 2, title: 'B', done: true },
    { id: 3, title: 'C', done: true },
  ];
  const after = addTask(before, 'D', 4);
  assert.deepEqual(after.map((task) => task.id), [1, 4, 2, 3]);
  assert.deepEqual(before.map((task) => task.id), [1, 2, 3]);
});

test('toggleTask odhacza i przywraca zadanie', () => {
  const tasks = [{ id: 1, title: 'A', done: false }];
  const once = toggleTask(tasks, 1);
  assert.equal(once[0].done, true);
  assert.equal(toggleTask(once, 1)[0].done, false);
});

test('removeTask usuwa zadanie o danym id', () => {
  const tasks = [
    { id: 1, title: 'A', done: false },
    { id: 2, title: 'B', done: false },
  ];
  assert.deepEqual(removeTask(tasks, 1).map((task) => task.id), [2]);
});

test('restoreTask wstawia zadanie na dawną pozycję i nie zmienia starej listy', () => {
  const task = { id: 2, title: 'B', done: true, dueDate: '2026-11-22', priority: 'high', repeat: 'daily' };
  const before = [
    { id: 1, title: 'A', done: false },
    { id: 3, title: 'C', done: false },
  ];
  const after = restoreTask(before, task, 1);
  assert.deepEqual(after.map((other) => other.id), [1, 2, 3]);
  assert.deepEqual(after[1], task);
  assert.deepEqual(before.map((other) => other.id), [1, 3]);
});

test('restoreTask obcina pozycję spoza listy do jej początku albo końca', () => {
  const tasks = [{ id: 1, title: 'A', done: false }];
  const task = { id: 2, title: 'B', done: false };
  assert.deepEqual(restoreTask(tasks, task, 5).map((other) => other.id), [1, 2]);
  assert.deepEqual(restoreTask(tasks, task, -1).map((other) => other.id), [2, 1]);
  assert.deepEqual(restoreTask([], task, 0), [task]);
});

// Zasada z nagłówka tasks.js. Nowa funkcja zwracająca listę trafia też tutaj.
test('każda funkcja listy zwraca nową tablicę i nie zmienia listy wejściowej', () => {
  const calls = {
    addTask: (tasks) => addTask(tasks, 'X', 9),
    toggleTask: (tasks) => toggleTask(tasks, 1),
    removeTask: (tasks) => removeTask(tasks, 1),
    restoreTask: (tasks) => restoreTask(tasks, { id: 9, title: 'X', done: false }, 1),
    'restoreTask (duplikat)': (tasks) => restoreTask(tasks, tasks[0], 0),
    moveDoneToEnd: (tasks) => moveDoneToEnd(tasks),
    sortByPriority: (tasks) => sortByPriority(tasks),
    'filterTasks (all)': (tasks) => filterTasks(tasks, 'all'),
    'filterTasks (active)': (tasks) => filterTasks(tasks, 'active'),
    'filterTasks (done)': (tasks) => filterTasks(tasks, 'done'),
    'searchTasks (pusty)': (tasks) => searchTasks(tasks, ''),
    'searchTasks (tekst)': (tasks) => searchTasks(tasks, 'a'),
    'listView (zadania)': (tasks) => listView(tasks, { filter: 'all', query: '' }, '2026-11-23').tasks,
  };
  for (const [name, call] of Object.entries(calls)) {
    const tasks = [
      { id: 1, title: 'A', done: true },
      { id: 2, title: 'B', done: false, priority: 'high' },
    ];
    const copy = structuredClone(tasks);
    assert.notEqual(call(tasks), tasks, `${name} zwraca tę samą tablicę`);
    assert.deepEqual(tasks, copy, `${name} zmienia listę wejściową`);
  }
});

test('restoreTask nie dubluje zadania, które już jest na liście', () => {
  const tasks = [{ id: 1, title: 'A', done: false }];
  const after = restoreTask(tasks, { id: 1, title: 'A', done: false }, 0);
  assert.deepEqual(after, tasks);
  assert.notEqual(after, tasks);
});

test('moveDoneToEnd przenosi zrobione na koniec, zachowuje kolejność i nie zmienia starej listy', () => {
  const before = [
    { id: 1, title: 'A', done: true },
    { id: 2, title: 'B', done: false },
    { id: 3, title: 'C', done: true },
    { id: 4, title: 'D', done: false },
  ];
  const after = moveDoneToEnd(before);
  assert.deepEqual(after.map((task) => task.id), [2, 4, 1, 3]);
  assert.deepEqual(before.map((task) => task.id), [1, 2, 3, 4]);
  assert.deepEqual(moveDoneToEnd([]), []);
});

test('countActive liczy tylko niezrobione zadania', () => {
  const tasks = [
    { id: 1, title: 'A', done: false },
    { id: 2, title: 'B', done: true },
    { id: 3, title: 'C', done: false },
  ];
  assert.equal(countActive(tasks), 2);
});

test('countDone liczy tylko zrobione zadania', () => {
  const tasks = [
    { id: 1, title: 'A', done: false },
    { id: 2, title: 'B', done: true },
    { id: 3, title: 'C', done: true },
  ];
  assert.equal(countDone(tasks), 2);
  assert.equal(countDone([]), 0);
});

test('createTask zapisuje termin, gdy jest podany', () => {
  assert.deepEqual(createTask('A', 1, '2026-03-09'), { id: 1, title: 'A', done: false, dueDate: '2026-03-09' });
});

test('createTask bez terminu albo z pustym nie dodaje pola dueDate', () => {
  assert.equal('dueDate' in createTask('A', 1), false);
  assert.equal('dueDate' in createTask('A', 1, ''), false);
  assert.equal('dueDate' in createTask('A', 1, null), false);
});

test('createTask odrzuca zły format i nieistniejącą datę terminu', () => {
  assert.throws(() => createTask('A', 1, '9.03.2026'), /Termin/);
  assert.throws(() => createTask('A', 1, '2026-02-31'), /Termin/);
  assert.throws(() => createTask('A', 1, 20260309), /Termin/);
});

test('addTask przekazuje termin i nie zmienia starej listy', () => {
  const before = [{ id: 1, title: 'A', done: false }];
  const after = addTask(before, 'B', 2, '2026-03-09');
  assert.equal(after[1].dueDate, '2026-03-09');
  assert.equal(before.length, 1);
});

test('todayString zwraca lokalną datę RRRR-MM-DD', () => {
  assert.equal(todayString(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  assert.equal(todayString(new Date(2026, 11, 31, 0, 0)), '2026-12-31');
});

test('isOverdue: po terminie dopiero od następnego dnia', () => {
  const task = { id: 1, title: 'A', done: false, dueDate: '2026-03-09' };
  assert.equal(isOverdue(task, '2026-03-10'), true);
  assert.equal(isOverdue(task, '2026-03-09'), false);
  assert.equal(isOverdue(task, '2026-03-08'), false);
});

test('isOverdue: brak terminu, zła wartość albo zrobione to nie po terminie', () => {
  assert.equal(isOverdue({ id: 1, title: 'A', done: false }, '2026-03-10'), false);
  assert.equal(isOverdue({ id: 1, title: 'A', done: false, dueDate: 5 }, '2026-03-10'), false);
  assert.equal(isOverdue({ id: 1, title: 'A', done: false, dueDate: '' }, '2026-03-10'), false);
  assert.equal(isOverdue({ id: 1, title: 'A', done: true, dueDate: '2026-03-01' }, '2026-03-10'), false);
});

test('countOverdue liczy tylko niezrobione zadania z minionym terminem', () => {
  const tasks = [
    { id: 1, title: 'A', done: false, dueDate: '2026-03-09' },
    { id: 2, title: 'B', done: false, dueDate: '2026-03-10' },
    { id: 3, title: 'C', done: true, dueDate: '2026-03-01' },
    { id: 4, title: 'D', done: false },
    { id: 5, title: 'E', done: false, dueDate: '2026-02-28' },
    { id: 6, title: 'F', done: false, dueDate: '' },
  ];
  assert.equal(countOverdue(tasks, '2026-03-10'), 2);
  assert.equal(countOverdue([], '2026-03-10'), 0);
});

test('formatDue pokazuje „dzisiaj” dla dzisiejszego terminu, a datę dla pozostałych', () => {
  assert.equal(formatDue('2026-03-09', '2026-03-09'), 'Termin: dzisiaj');
  assert.equal(formatDue('2026-03-11', '2026-03-09'), 'Termin: 2026-03-11');
  assert.equal(formatDue('2026-03-07', '2026-03-09'), 'Termin: 2026-03-07');
});

test('formatDue pokazuje „jutro” dla jutrzejszego terminu', () => {
  assert.equal(formatDue('2026-03-10', '2026-03-09'), 'Termin: jutro');
  assert.equal(formatDue('2026-04-01', '2026-03-31'), 'Termin: jutro');
});

test('formatDue pokazuje „wczoraj” dla wczorajszego terminu', () => {
  assert.equal(formatDue('2026-03-08', '2026-03-09'), 'Termin: wczoraj');
  assert.equal(formatDue('2026-02-28', '2026-03-01'), 'Termin: wczoraj');
});

test('filterTasks zwraca wszystkie, tylko do zrobienia albo tylko zrobione i nie zmienia listy', () => {
  const tasks = [
    { id: 1, title: 'A', done: false },
    { id: 2, title: 'B', done: true },
    { id: 3, title: 'C', done: false },
  ];
  assert.deepEqual(filterTasks(tasks, 'all').map((t) => t.id), [1, 2, 3]);
  assert.deepEqual(filterTasks(tasks, 'active').map((t) => t.id), [1, 3]);
  assert.deepEqual(filterTasks(tasks, 'done').map((t) => t.id), [2]);
  assert.deepEqual(filterTasks(tasks, 'nieznany').map((t) => t.id), [1, 2, 3]);
  assert.equal(tasks.length, 3);
});

test('createTask: priorytet normalny jest domyślny i nie trafia do zadania', () => {
  assert.equal('priority' in createTask('A', 1), false);
  assert.equal(getPriority(createTask('A', 1)), 'normal');
});

test('createTask zapisuje niski i wysoki priorytet', () => {
  assert.equal(createTask('A', 1, '', 'high').priority, 'high');
  assert.equal(createTask('A', 1, undefined, 'low').priority, 'low');
});

test('createTask odrzuca nieznany priorytet', () => {
  assert.throws(() => createTask('A', 1, undefined, 'pilny'), /Priorytet musi być: niski, normalny albo wysoki\./);
});

test('addTask przekazuje priorytet', () => {
  assert.equal(addTask([], 'A', 1, '', 'high')[0].priority, 'high');
});

test('getPriority: stare zadania bez pola i nieznane wartości są normalne', () => {
  assert.equal(getPriority({ id: 1, title: 'A', done: false }), 'normal');
  assert.equal(getPriority({ priority: 'xyz' }), 'normal');
  assert.equal(getPriority({ priority: 'low' }), 'low');
});

test('sortByPriority: wysokie, normalne, niskie, a zrobione na końcu', () => {
  const before = [
    { id: 1, title: 'A', done: false, priority: 'low' },
    { id: 2, title: 'B', done: true, priority: 'high' },
    { id: 3, title: 'C', done: false },
    { id: 4, title: 'D', done: false, priority: 'high' },
    { id: 5, title: 'E', done: true, priority: 'low' },
  ];
  assert.deepEqual(sortByPriority(before).map((task) => task.id), [4, 3, 1, 2, 5]);
  assert.deepEqual(before.map((task) => task.id), [1, 2, 3, 4, 5]);
});

test('sortByPriority zachowuje kolejność przy równym priorytecie i traktuje nieznany jako normalny', () => {
  const tasks = [
    { id: 1, title: 'A', done: false, priority: 'xyz' },
    { id: 2, title: 'B', done: false, priority: 'high' },
    { id: 3, title: 'C', done: false },
    { id: 4, title: 'D', done: false, priority: 'high' },
  ];
  assert.deepEqual(sortByPriority(tasks).map((task) => task.id), [2, 4, 1, 3]);
  assert.deepEqual(sortByPriority([]), []);
});

test('sortByPriority: uszkodzony priorytet z zapisu (null, liczba) liczy się jako normalny', () => {
  const tasks = [
    { id: 1, title: 'A', done: false, priority: 'low' },
    { id: 2, title: 'B', done: false, priority: null },
    { id: 3, title: 'C', done: false, priority: 2 },
    { id: 4, title: 'D', done: false, priority: 'high' },
    { id: 5, title: 'E', done: true, priority: null },
  ];
  assert.deepEqual(sortByPriority(tasks).map((task) => task.id), [4, 2, 3, 1, 5]);
});

test('searchTasks ignoruje wielkość liter i nie zmienia listy', () => {
  const tasks = [
    { id: 1, title: 'Kupić MLEKO', done: false },
    { id: 2, title: 'Zadzwonić do mamy', done: true },
    { id: 3, title: 'Mleko dla kota', done: true },
  ];
  assert.deepEqual(searchTasks(tasks, 'mleko').map((t) => t.id), [1, 3]);
  assert.deepEqual(searchTasks(tasks, '  ŁĄKA ').map((t) => t.id), []);
  assert.equal(tasks.length, 3);
});

test('searchTasks z pustym tekstem zwraca wszystkie zadania jako nową tablicę', () => {
  const tasks = [{ id: 1, title: 'A', done: false }];
  const result = searchTasks(tasks, '   ');
  assert.deepEqual(result, tasks);
  assert.notEqual(result, tasks);
});

test('searchTasks działa razem z filterTasks', () => {
  const tasks = [
    { id: 1, title: 'Kupić mleko', done: false },
    { id: 2, title: 'Mleko dla kota', done: true },
  ];
  assert.deepEqual(searchTasks(filterTasks(tasks, 'done'), 'MLEKO').map((t) => t.id), [2]);
});

test('listView bez ustawień pokazuje wszystkie zadania: wysoki priorytet pierwszy, zrobione na końcu', () => {
  const tasks = [
    { id: 1, title: 'Zrobione', done: true, priority: 'high' },
    { id: 2, title: 'Niski', done: false, priority: 'low' },
    { id: 3, title: 'Normalny', done: false },
    { id: 4, title: 'Wysoki', done: false, priority: 'high' },
  ];
  const view = listView(tasks, {}, TODAY);
  assert.deepEqual(ids(view), [4, 3, 2, 1]);
  assert.equal(view.emptyMessage, null);
});

test('listView pokazuje tylko zadania pasujące jednocześnie do filtra i wyszukiwania', () => {
  const tasks = [
    { id: 1, title: 'Kupić mleko', done: false },
    { id: 2, title: 'Mleko dla kota', done: true },
    { id: 3, title: 'Zadzwonić do mamy', done: false },
    { id: 4, title: 'MLEKO roślinne', done: false, priority: 'high' },
  ];
  assert.deepEqual(ids(listView(tasks, { filter: 'active', query: '  mleko ' }, TODAY)), [4, 1]);
  assert.deepEqual(ids(listView(tasks, { filter: 'done', query: 'mleko' }, TODAY)), [2]);
  assert.deepEqual(ids(listView(tasks, { filter: 'all', query: 'mamy' }, TODAY)), [3]);
});

test('listView: liczniki „do zrobienia” i „po terminie” liczą całą listę, nie tylko widoczne zadania', () => {
  const tasks = [
    { id: 1, title: 'Po terminie', done: false, dueDate: '2026-11-22' },
    { id: 2, title: 'Termin dzisiaj', done: false, dueDate: TODAY },
    { id: 3, title: 'Zrobione po terminie', done: true, dueDate: '2026-11-01' },
    { id: 4, title: 'Bez terminu', done: false },
    { id: 5, title: 'Termin jutro', done: false, dueDate: '2026-11-24' },
    { id: 6, title: 'Zrobione bez terminu', done: true },
  ];
  for (const settings of [{}, { filter: 'done' }, { filter: 'active', query: 'nic takiego' }]) {
    const view = listView(tasks, settings, TODAY);
    assert.equal(view.activeCount, 4);
    assert.equal(view.overdueCount, 1);
  }
});

test('listView: przy pustej liście zawsze zachęta do dodania pierwszego zadania', () => {
  for (const filter of ['all', 'active', 'done']) {
    for (const query of ['', 'mleko']) {
      const view = listView([], { filter, query }, TODAY);
      assert.deepEqual(view.tasks, []);
      assert.equal(view.emptyMessage, 'Brak zadań. Dodaj pierwsze!');
      assert.equal(view.activeCount, 0);
      assert.equal(view.overdueCount, 0);
    }
  }
});

test('listView: pusty filtr bez wyszukiwania pokazuje komunikat tego filtra', () => {
  const allDone = [{ id: 1, title: 'A', done: true }];
  const noneDone = [{ id: 1, title: 'A', done: false }];
  assert.equal(listView(allDone, { filter: 'active' }, TODAY).emptyMessage, 'Nic do zrobienia. Odpocznij!');
  assert.equal(listView(noneDone, { filter: 'done' }, TODAY).emptyMessage, 'Żadne zadanie nie jest jeszcze zrobione.');
});

test('listView: wyszukiwanie bez wyników, gdy filtr coś pokazuje, mówi, czego nie znaleziono', () => {
  const tasks = [
    { id: 1, title: 'Kupić mleko', done: false },
    { id: 2, title: 'Zadzwonić do mamy', done: true },
  ];
  assert.equal(listView(tasks, { filter: 'all', query: '  chleb ' }, TODAY).emptyMessage, 'Brak zadań pasujących do „chleb”.');
  assert.equal(listView(tasks, { filter: 'active', query: 'mamy' }, TODAY).emptyMessage, 'Brak zadań pasujących do „mamy”.');
});

test('listView: wyszukiwanie w pustym filtrze pokazuje komunikat filtra, nie wyszukiwania', () => {
  const tasks = [{ id: 1, title: 'Kupić mleko', done: false }];
  assert.equal(listView(tasks, { filter: 'done', query: 'mleko' }, TODAY).emptyMessage, 'Żadne zadanie nie jest jeszcze zrobione.');
  assert.equal(listView(tasks, { filter: 'done', query: 'chleb' }, TODAY).emptyMessage, 'Żadne zadanie nie jest jeszcze zrobione.');
});

test('listView: same spacje w wyszukiwaniu nie zawężają listy i nie dają komunikatu wyszukiwania', () => {
  const tasks = [{ id: 1, title: 'A', done: false }];
  assert.deepEqual(ids(listView(tasks, { query: '   ' }, TODAY)), [1]);
  assert.equal(listView(tasks, { filter: 'done', query: '   ' }, TODAY).emptyMessage, 'Żadne zadanie nie jest jeszcze zrobione.');
  assert.deepEqual(ids(listView(tasks, { query: null }, TODAY)), [1]);
});

test('listView bez ustawień i bez daty pokazuje wszystkie zadania', () => {
  const tasks = [{ id: 1, title: 'A', done: false }, { id: 2, title: 'B', done: true }];
  assert.deepEqual(ids(listView(tasks)), [1, 2]);
});

test('listView: nieznany filtr działa jak „wszystkie”, także w komunikacie pustej listy', () => {
  const tasks = [{ id: 1, title: 'A', done: true }];
  assert.deepEqual(ids(listView(tasks, { filter: 'xyz' }, TODAY)), [1]);
  assert.equal(listView([], { filter: 'xyz' }, TODAY).emptyMessage, 'Brak zadań. Dodaj pierwsze!');
  assert.equal(listView(tasks, { filter: 'xyz', query: 'zzz' }, TODAY).emptyMessage, 'Brak zadań pasujących do „zzz”.');
});

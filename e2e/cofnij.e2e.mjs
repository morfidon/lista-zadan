// Testy end-to-end cofnięcia usunięcia (decyzja 0004): prawdziwa przeglądarka i server.js.

import { test, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));

let port;
let server;
let browser;
let page;

// Wolny port od systemu. server.js traktuje PORT=0 jak brak i wziąłby 3000.
async function freePort() {
  const probe = createServer().listen(0);
  await once(probe, 'listening');
  const { port: free } = probe.address();
  probe.close();
  await once(probe, 'close');
  return free;
}

// Czeka na komunikat „działa” albo zgłasza błąd, gdy serwer padnie lub milczy 10 s.
function serverReady(child) {
  return new Promise((resolve, reject) => {
    let out = '';
    let err = '';
    const timer = setTimeout(() => reject(new Error(`server.js nie wystartował w 10 s.\n${err}`)), 10_000);
    child.stdout.on('data', (chunk) => {
      out += chunk;
      if (out.includes('działa')) {
        clearTimeout(timer);
        resolve();
      }
    });
    child.stderr.on('data', (chunk) => {
      err += chunk;
    });
    child.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`server.js zakończył się z kodem ${code}.\n${err}`));
    });
  });
}

before(async () => {
  port = await freePort();
  server = spawn(process.execPath, ['server.js'], { cwd: root, env: { ...process.env, PORT: String(port) } });
  await serverReady(server);
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  if (server && server.exitCode === null) {
    const exited = once(server, 'exit');
    server.kill();
    await exited;
  }
});

// Każdy test dostaje nowy kontekst przeglądarki, więc zaczyna z pustym localStorage
// i przykładowymi zadaniami.
beforeEach(async () => {
  page = await browser.newPage();
  await page.goto(`http://localhost:${port}`);
});

afterEach(async () => {
  await page?.close();
});

const titles = () => page.$$eval('#tasks .title', (items) => items.map((item) => item.textContent));
const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('lista-zadan')).map((task) => task.title));
const focused = () => page.evaluate(() => document.activeElement.getAttribute('aria-label'));

test('pasek „Cofnij” zostaje przy zmianie filtra i wyszukiwaniu, a cofnięcie przywraca zadanie na dawne miejsce', async () => {
  const start = await titles();
  await page.click('button[aria-label="Usuń: Kupić mleko"]');
  assert.equal(await page.textContent('#undo-message'), 'Usunięto zadanie „Kupić mleko”.');
  assert.ok(!(await saved()).includes('Kupić mleko'), 'usunięcie jest zapisane od razu');

  await page.click('button[data-filter="active"]');
  await page.fill('#search', 'pre');
  await page.click('button[data-filter="done"]');
  await page.fill('#search', '');
  await page.click('button[data-filter="all"]');
  assert.equal(await page.isVisible('#undo'), true);

  await page.click('#undo-button');
  assert.equal(await page.isVisible('#undo'), false);
  assert.deepEqual(await titles(), start);
  assert.equal((await saved())[0], 'Kupić mleko');
  assert.equal(await focused(), 'Zrobione: Kupić mleko');
});

test('cofnąć da się tylko ostatnie usunięcie', async () => {
  await page.click('button[aria-label="Usuń: Kupić mleko"]');
  await page.click('button[aria-label="Usuń: Umówić wizytę u dentysty"]');
  assert.equal(await page.textContent('#undo-message'), 'Usunięto zadanie „Umówić wizytę u dentysty”.');
  await page.click('#undo-button');
  const list = await titles();
  assert.ok(list.includes('Umówić wizytę u dentysty'));
  assert.ok(!list.includes('Kupić mleko'));
});

test('pasek znika po dodaniu, zaznaczeniu i zamknięciu, a zadanie zostaje usunięte', async () => {
  await page.click('button[aria-label="Usuń: Kupić mleko"]');
  await page.fill('#task-title', 'Nowe');
  await page.click('#new-task button[type=submit]');
  assert.equal(await page.isVisible('#undo'), false);

  await page.click('button[aria-label="Usuń: Nowe"]');
  await page.click('input[aria-label="Zrobione: Umówić wizytę u dentysty"]');
  assert.equal(await page.isVisible('#undo'), false);

  await page.click('button[aria-label="Usuń: Odpisać na maile"]');
  await page.focus('#undo-close');
  await page.keyboard.press('Enter');
  assert.equal(await page.isVisible('#undo'), false);
  assert.equal(await focused(), 'Nowe zadanie');
  assert.ok(!(await titles()).includes('Odpisać na maile'));
});

test('pasek nie wraca po odświeżeniu strony', async () => {
  await page.click('button[aria-label="Usuń: Kupić mleko"]');
  await page.reload();
  assert.equal(await page.isVisible('#undo'), false);
  assert.ok(!(await titles()).includes('Kupić mleko'));
});

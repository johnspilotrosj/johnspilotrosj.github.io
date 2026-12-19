/* Tests for /signin/queue.js (the open-house offline queue). */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function load() {
  const root: any = {};
  vm.runInNewContext(readFileSync(new URL('../../../signin/queue.js', import.meta.url), 'utf8'), { window: root, Math, Date, JSON, Promise });
  return root.SpiloSignin;
}
function memStore() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, String(v)) };
}

test('a rejected row (422) does not block the rows behind it', async () => {
  const S = load();
  const sent: string[] = [];
  const q = S.makeQueue({ storage: memStore(), key: 'k', send: (r: any) => { sent.push(r.name); return Promise.resolve(r.name === 'bad' ? { ok: false, status: 422 } : { ok: true, status: 200 }); } });
  q.add({ name: 'bad' }); q.add({ name: 'good' });
  await q.flush();
  assert.deepEqual(sent, ['bad', 'good']);
  assert.equal(q.read().length, 0);
});

test('a sign-in queued while a flush is running survives', async () => {
  const S = load();
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  const q = S.makeQueue({ storage: memStore(), key: 'k', send: () => gate.then(() => ({ ok: true, status: 200 })) });
  q.add({ name: 'first' });
  const running = q.flush();
  q.add({ name: 'during' });
  release();
  await running;
  assert.deepEqual(q.read().map((r: any) => r.name), ['during']);
});

test('server down keeps the row and everything after it', async () => {
  const S = load();
  const q = S.makeQueue({ storage: memStore(), key: 'k', send: () => Promise.resolve({ ok: false, status: 0 }) });
  q.add({ name: 'a' }); q.add({ name: 'b' });
  await q.flush();
  assert.deepEqual(q.read().map((r: any) => r.name), ['a', 'b']);
});

test('rows saved before this change (no id) still flush', async () => {
  const S = load();
  const store = memStore();
  store.setItem('k', JSON.stringify([{ name: 'old' }]));
  const q = S.makeQueue({ storage: store, key: 'k', send: () => Promise.resolve({ ok: true, status: 200 }) });
  await q.flush();
  assert.equal(q.read().length, 0);
});

test('toMail drops blanks and only sets reply-to for a real-looking email', () => {
  const S = load();
  const a = S.toMail({ name: 'Jane Doe', phone: '208', email: null, property: null });
  assert.equal('email' in a || 'property' in a || '_replyto' in a, false);
  assert.match(a._subject, /Jane Doe/);
  const b = S.toMail({ name: 'Jane', email: 'jane@gmail' });
  assert.equal(b.guest_email, 'jane@gmail');
  assert.equal('_replyto' in b, false);
  const c = S.toMail({ name: 'Jane', email: 'jane@gmail.com' });
  assert.equal(c._replyto, 'jane@gmail.com');
  assert.equal('email' in c, false);
});

test('isRejected: 4xx except 408/429 is the row itself', () => {
  const S = load();
  assert.equal(S.isRejected(400), true);
  assert.equal(S.isRejected(422), true);
  assert.equal(S.isRejected(429), false);
  assert.equal(S.isRejected(408), false);
  assert.equal(S.isRejected(500), false);
  assert.equal(S.isRejected(0), false);
});

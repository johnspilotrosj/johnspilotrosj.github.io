import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seal, open, type Sealed } from '../src/sealed.ts';

const data = { leads: [{ id: 'L1', business: 'Test Co', quote: '$950' }], n: 3 };

test('roundtrip returns the same data', async () => {
  const s = await seal(data, 'correct horse battery staple', 1000);
  assert.deepEqual(await open(s, 'correct horse battery staple'), data);
});

test('wrong passphrase rejects with bad passphrase', async () => {
  const s = await seal(data, 'right one here', 1000);
  await assert.rejects(open(s, 'wrong one here'), /bad passphrase/);
});

test('tampered ciphertext rejects', async () => {
  const s = await seal(data, 'right one here', 1000);
  const ct = Buffer.from(s.ct, 'base64');
  ct[0] ^= 1;
  const bad: Sealed = { ...s, ct: ct.toString('base64') };
  await assert.rejects(open(bad, 'right one here'), /bad passphrase/);
});

test('default iterations are 600000 and no plaintext leaks', async () => {
  const s = await seal(data, 'some long passphrase');
  assert.equal(s.iter, 600000);
  assert.equal(s.v, 1);
  assert.ok(!JSON.stringify(s).includes('Test Co'));
});

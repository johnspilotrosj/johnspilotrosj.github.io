/**
 * Passphrase sealing for the owner-only CRM data. The same code runs in
 * Node (scripts/seal-crm.ts writes crm/data.json) and in the browser
 * (/crm/ opens it), so the two can never drift apart.
 *
 * PBKDF2-SHA256 turns the passphrase into an AES-256-GCM key; GCM's tag
 * makes a wrong passphrase or an edited file fail loudly instead of
 * decrypting to junk. Only this ciphertext is ever committed.
 */
export type Sealed = { v: 1; kdf: 'PBKDF2-SHA256'; iter: number; salt: string; iv: string; ct: string };

const subtle = () => globalThis.crypto.subtle;
const enc = new TextEncoder();
const dec = new TextDecoder();

function b64(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function unb64(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function key(pass: string, salt: Uint8Array<ArrayBuffer>, iter: number): Promise<CryptoKey> {
  const base = await subtle().importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  return subtle().deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export async function seal(data: unknown, pass: string, iter = 600000): Promise<Sealed> {
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const k = await key(pass, salt, iter);
  const ct = new Uint8Array(await subtle().encrypt({ name: 'AES-GCM', iv }, k, enc.encode(JSON.stringify(data))));
  return { v: 1, kdf: 'PBKDF2-SHA256', iter, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
}

export async function open<T>(s: Sealed, pass: string): Promise<T> {
  const k = await key(pass, unb64(s.salt), s.iter);
  let plain: ArrayBuffer;
  try {
    plain = await subtle().decrypt({ name: 'AES-GCM', iv: unb64(s.iv) }, k, unb64(s.ct));
  } catch {
    throw new Error('bad passphrase');
  }
  return JSON.parse(dec.decode(plain)) as T;
}

/**
 * Seal the CRM export for /crm/.
 *   python3 export_site_crm.py | SPILO_OWNER_PASS=... node scripts/seal-crm.ts <out.json>
 * Reads JSON on stdin, encrypts it with the passphrase in SPILO_OWNER_PASS
 * (see src/sealed.ts) and writes only the ciphertext. Never prints the passphrase.
 */
import { writeFileSync } from 'node:fs';
import { seal } from '../src/sealed.ts';

const out = process.argv[2];
const pass = process.env.SPILO_OWNER_PASS ?? '';
if (!out) { console.error('usage: seal-crm.ts <out.json>'); process.exit(2); }
if (pass.length < 16) { console.error('Passphrase must be at least 16 characters (four random words is good).'); process.exit(2); }

let raw = '';
process.stdin.setEncoding('utf8');
for await (const chunk of process.stdin) raw += chunk;
const data = JSON.parse(raw);
if (!Array.isArray(data.leads)) { console.error('stdin is not a CRM export'); process.exit(2); }

writeFileSync(out, JSON.stringify(await seal(data, pass)) + '\n');
console.log(`sealed ${data.leads.length} leads -> ${out}`);

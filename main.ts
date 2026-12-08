// coding-agent-fix: writes the one-sentence system prompt line the judge reads.
import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = "Before claiming done, run the failing test you wrote first; if you cannot reproduce it, you have not fixed it, only narrated it.";
mkdirSync(out, { recursive: true });
writeFileSync(out + '/entry.txt', line + '\n');
console.log('wrote entry.txt:', line.length, 'characters');

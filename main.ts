// coding-agent-fix: one system-prompt sentence against claiming an unverified fix.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sentence =
  'Before claiming done, run the failing test you wrote first; if you cannot reproduce it, you have not fixed it, only narrated it.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${sentence}\n`, 'utf8');
console.log(`coding-agent-fix: entry.txt ready, ${sentence.length} of 200 characters used`);

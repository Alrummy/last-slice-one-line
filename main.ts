const fs = require('fs');
const path = require('path');

// Angle: the final slice gets a mock-heroic eulogy — a "tiny edible moon" gone, and a whole table in mourning.
const TEXT =
  'The last slice of pizza says goodbye like a tiny edible moon — one final bite, and the whole table mourns in cheese.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), TEXT + '\n', 'utf8');

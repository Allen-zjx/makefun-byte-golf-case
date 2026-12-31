// Readable source of main.ts: swap the case of every ASCII letter.
const fs = require('fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const name = fs.readdirSync(inputDir)[0];
const bytes = fs.readFileSync(inputDir + '/' + name);

// Bytes of multi-byte UTF-8 are all >= 0x80, so this per-byte map is safe.
const swapped = bytes.map((byte) => {
  const letter = (byte | 32) - 97 >>> 0 < 26;
  return byte ^ (32 * letter);
});

fs.writeFileSync(outputDir + '/' + name.slice(0, -2) + 'out', swapped);

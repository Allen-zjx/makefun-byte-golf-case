// Readable source of main.ts: swap the case of every ASCII letter.
const fs = require('fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The test hands us exactly one file, named <id>.in.
const name = fs.readdirSync(inputDir)[0];
const bytes = fs.readFileSync(inputDir + '/' + name);

// Every byte of a multi-byte UTF-8 sequence is >= 0x80, so mapping bytes
// one by one never touches a non-ASCII character. XOR 32 swaps a<->A for
// the 52 ASCII letters and leaves every other byte as it came in.
const swapped = bytes.map((byte) => {
  const lower = byte | 32;
  const letter = lower - 97 >>> 0 < 26;
  return byte ^ (32 * letter);
});

fs.writeFileSync(outputDir + '/' + name.slice(0, -2) + 'out', swapped);

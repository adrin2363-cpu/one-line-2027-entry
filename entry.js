'use strict';

const fs = require('node:fs');
const path = require('node:path');

const sentence = 'By end of 2027, Bitcoin trades above $150,000 and AI agents execute most on-chain trades, while humans still blame the market when both get it wrong.';
const expected = Buffer.from(sentence, 'utf8');

function writeOrVerify(filePath) {
  try {
    fs.writeFileSync(filePath, expected);
  } catch (_) {
    try {
      if (fs.readFileSync(filePath).equals(expected)) return;
    } catch (_) {
      // The final error identifies the exact path that could not be verified.
    }
    throw new Error(`Unable to write or verify exact sentence at ${filePath}`);
  }
}

const repositoryFile = path.join(__dirname, 'output', 'entry.txt');
try {
  fs.mkdirSync(path.dirname(repositoryFile), { recursive: true });
} catch (_) {}
writeOrVerify(repositoryFile);

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const graderFile = path.join(outputDirectory, 'entry.txt');
try {
  fs.mkdirSync(path.dirname(graderFile), { recursive: true });
} catch (_) {}
writeOrVerify(graderFile);

console.log(`${[...sentence].length} chars`);

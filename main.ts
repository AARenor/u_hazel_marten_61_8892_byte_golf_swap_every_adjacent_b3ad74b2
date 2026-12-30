// A small program

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name)); writeFileSync(path.replace(/in/gu, 'out'), readFileSync(path, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
}
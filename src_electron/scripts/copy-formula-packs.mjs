import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.resolve(__dirname, '..', '..', 'formula_packs_archive');
const destDir = path.resolve(__dirname, '..', 'public', 'formula_packs_archive');

if (!fs.existsSync(srcDir)) {
  console.error(`[copy-formula-packs] Source directory not found: ${srcDir}`);
  process.exit(1);
}

fs.rmSync(destDir, { recursive: true, force: true });
fs.mkdirSync(destDir, { recursive: true });
fs.cpSync(srcDir, destDir, { recursive: true });

const files = fs.readdirSync(destDir);
console.log(`[copy-formula-packs] Copied ${files.length} files to ${destDir}`);

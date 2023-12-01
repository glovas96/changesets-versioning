import { writeFileSync, mkdirSync } from 'fs';
import { badge } from './index.js';

mkdirSync('dist', { recursive: true });
writeFileSync('dist/meta.json', JSON.stringify(badge('lab', 1), null, 2));
console.log('@lab/badge build');
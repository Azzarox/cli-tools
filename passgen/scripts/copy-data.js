import { cpSync, mkdirSync } from 'fs';

mkdirSync('dist/data', { recursive: true });
cpSync('source/data/wordlist.txt', 'dist/data/wordlist.txt');

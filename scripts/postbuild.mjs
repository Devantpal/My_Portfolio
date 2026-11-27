import { copyFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtml = path.join(distDir, 'index.html');
const notFoundHtml = path.join(distDir, '404.html');

if (existsSync(indexHtml)) {
  copyFileSync(indexHtml, notFoundHtml);
  console.log('Created dist/404.html for SPA client-side routing fallback.');
}

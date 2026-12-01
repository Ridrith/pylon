// Bundles the native bridge and inlines it into the single-file app -> www/index.html
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const out = await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, write: false, target: 'es2020' });
const bridge = out.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
let html = readFileSync('src/pylon.html', 'utf8');
const font = readFileSync('src/fonts/archivo.woff2').toString('base64');
if (!html.includes('/*FONT_ARCHIVO*/')) throw new Error('font placeholder missing');
html = html.replace('/*FONT_ARCHIVO*/', font);
const marker = "<script>\n'use strict';";
if (!html.includes(marker)) throw new Error('script marker not found in src/pylon.html');
html = html.replace(marker, `<script>${bridge}</script>\n${marker}`);
mkdirSync('www', { recursive: true });
writeFileSync('www/index.html', html);
console.log(`www/index.html written (${(html.length / 1024).toFixed(0)} KB, bridge ${(bridge.length / 1024).toFixed(0)} KB)`);

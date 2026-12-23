// Corta el build si el texto visible tiene guiones o puntos medios separando frases (CONCEPTO.md, prohibido 3),
// o si quedó un [DATO A COMPLETAR].
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const carpeta = process.argv[2] ?? 'dist';
const archivos = (dir) => readdirSync(dir).flatMap((n) => {
  const f = join(dir, n);
  return statSync(f).isDirectory() ? archivos(f) : f.endsWith('.html') ? [f] : [];
});

const visible = (html) => html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<meta[^>]*>/g, ' ')
  .replace(/<[^>]+>/g, '\n');

const prohibido = /\s(—|–|·|-)\s|DATO A COMPLETAR/;
const fallas = archivos(carpeta).flatMap((f) => visible(readFileSync(f, 'utf8'))
  .split('\n')
  .filter((l) => prohibido.test(l))
  .map((l) => `${f}: ${l.trim().slice(0, 90)}`));

if (fallas.length) {
  console.error(`Texto con separadores prohibidos:\n${fallas.join('\n')}`);
  process.exit(1);
}
console.log('Texto visible sin separadores prohibidos.');

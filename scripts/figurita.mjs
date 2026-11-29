// Suma una figurita al álbum.
// Uso: npm run figurita -- "Nombre del proyecto" https://la-web.com
// Crea src/content/figuritas/<nombre>.md y, si hay dirección, saca la foto del celular.
import { existsSync, writeFileSync } from 'node:fs';

const [nombre, url] = process.argv.slice(2);
if (!nombre) {
  console.log('Uso: npm run figurita -- "Nombre del proyecto" https://la-web.com');
  process.exit(1);
}
const slug = nombre.replace(/[’']/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const archivo = `src/content/figuritas/${slug}.md`;
if (existsSync(archivo)) {
  console.error(`Ya existe ${archivo}. Editalo ahí.`);
  process.exit(1);
}

let foto = '';
if (url) {
  try {
    const { chromium } = await import('playwright-core');
    const sharp = (await import('sharp')).default;
    const navegador = await chromium.launch({ channel: 'chrome' });
    const pagina = await (await navegador.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.6, isMobile: true, hasTouch: true })).newPage();
    await pagina.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await pagina.waitForTimeout(1200);
    foto = `${slug}-cel.webp`;
    await sharp(await pagina.screenshot()).resize(620, 1342, { fit: 'cover', position: 'top' }).webp({ quality: 80 }).toFile(`public/obras/${foto}`);
    await navegador.close();
    console.log(`Foto sacada: public/obras/${foto}`);
  } catch (e) {
    foto = '';
    console.warn(`No pude sacar la foto (${e.message}). La figurita queda con un dibujo.`);
  }
}

const hoy = new Date();
const lineas = [
  '---',
  `nombre: ${JSON.stringify(nombre)}`,
  'tipo: web  # web, sistema, agente, app, herramienta o primeros',
  `fecha: "${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}"`,
  'stack: "Con qué lo hiciste"',
  url ? `url: ${JSON.stringify(url)}` : null,
  url ? 'estado: "En línea"' : null,
  foto ? `foto: "${foto}"` : null,
  '# brillante: true  # sacale el numeral si es de las mejores',
  '---',
  '',
  'Qué le resolviste al cliente, en una o dos frases.',
  '',
].filter((l) => l !== null);
writeFileSync(archivo, lineas.join('\n'));
console.log(`Listo: ${archivo}\nCompletá tipo, stack y el texto, y después: npm run build`);

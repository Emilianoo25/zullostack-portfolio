// Suma un proyecto al portafolio, o vuelve a sacar las fotos.
// Uso: npm run proyecto -- "Nombre del proyecto" https://la-web.com
//      npm run proyecto -- --fotos      (vuelve a sacar la foto de cada proyecto que tiene dirección)
// La foto es la web en un celular, de arriba hacia abajo (hasta unas tres pantallas).
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const CARPETA = 'src/content/proyectos';
const ALTO = 2600; // píxeles de página como máximo

async function sacarFotos(lista) {
  const { chromium } = await import('playwright-core');
  const sharp = (await import('sharp')).default;
  const navegador = await chromium.launch({ channel: 'chrome' });
  const contexto = await navegador.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.6, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const hechas = [];
  for (const { url, foto } of lista) {
    const pagina = await contexto.newPage();
    try {
      await pagina.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      // Bajar de a poco para que carguen las fotos y aparezca lo que se muestra al entrar.
      for (let y = 600; y <= ALTO; y += 600) {
        await pagina.evaluate((v) => window.scrollTo(0, v), y);
        await pagina.waitForTimeout(250);
      }
      await pagina.evaluate(() => window.scrollTo(0, 0));
      await pagina.waitForTimeout(900);
      const alto = Math.min(await pagina.evaluate(() => document.documentElement.scrollHeight), ALTO);
      const png = await pagina.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: 390, height: alto } });
      await sharp(png).resize({ width: 620 }).webp({ quality: 74 }).toFile(`public/obras/${foto}`);
      console.log(`Foto: public/obras/${foto}`);
      hechas.push(foto);
    } catch (e) {
      console.warn(`No pude sacar la foto de ${url} (${e.message}).`);
    }
    await pagina.close();
  }
  await navegador.close();
  return hechas;
}

const [primero, url] = process.argv.slice(2);

if (primero === '--fotos') {
  const lista = readdirSync(CARPETA).filter((f) => f.endsWith('.md')).flatMap((f) => {
    const texto = readFileSync(`${CARPETA}/${f}`, 'utf8');
    const dir = texto.match(/^url:\s*"([^"]+)"/m)?.[1];
    const foto = texto.match(/^foto:\s*"([^"]+)"/m)?.[1];
    return dir && foto ? [{ url: dir, foto }] : [];
  });
  await sacarFotos(lista);
  process.exit(0);
}

if (!primero) {
  console.log('Uso: npm run proyecto -- "Nombre del proyecto" https://la-web.com');
  process.exit(1);
}

const nombre = primero;
const slug = nombre.replace(/[’']/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const archivo = `${CARPETA}/${slug}.md`;
if (existsSync(archivo)) {
  console.error(`Ya existe ${archivo}. Editalo ahí.`);
  process.exit(1);
}

let foto = '';
if (url) {
  try {
    const [hecha] = await sacarFotos([{ url, foto: `${slug}-cel.webp` }]);
    foto = hecha ?? '';
  } catch (e) {
    console.warn(`No pude sacar la foto (${e.message}). El proyecto queda como fila de texto.`);
  }
}

const hoy = new Date();
const lineas = [
  '---',
  `nombre: ${JSON.stringify(nombre)}`,
  'tipo: web  # web o app',
  '# incluye: [panel]  # sacale el numeral si tiene panel; [panel, agente] si también tiene agente',
  `fecha: "${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}"`,
  'stack: "Con qué se hizo"',
  url ? `url: ${JSON.stringify(url)}` : null,
  url ? 'estado: "En línea"' : null,
  foto ? `foto: "${foto}"` : null,
  '# destacado: true  # sacale el numeral si es el mejor de su capa',
  '---',
  '',
  'Qué le resolvió al cliente, en una o dos frases.',
  '',
].filter((l) => l !== null);
writeFileSync(archivo, lineas.join('\n'));
console.log(`Listo: ${archivo}\nCompletá tipo, stack y el texto, y después: npm run build`);

# ZulloStack

El álbum de figuritas de los proyectos de Emiliano Zullo. Astro 5, sin frameworks de UI ni CSS.
El concepto y lo que está prohibido están en [CONCEPTO.md](CONCEPTO.md).

```bash
npm install
npm run dev
npm run build   # además corta si el texto visible tiene separadores prohibidos
```

## Sumar una figurita (un proyecto nuevo)

```bash
npm run figurita -- "Nombre del proyecto" https://la-web.com
```

Eso crea `src/content/figuritas/nombre-del-proyecto.md` y saca sola la foto del celular
(necesita Google Chrome instalado). Abrí el archivo y completá:

- `tipo`: en qué página va (`web`, `sistema`, `agente`, `app`, `herramienta` o `primeros`).
- `stack`: con qué lo hiciste.
- `brillante: true` si es de las mejores (sale con marco dorado y reflejo).
- Abajo de las rayas, una o dos frases de qué le resolviste al cliente.

Si no tiene web, sacá la dirección del comando: la figurita sale con un dibujo.
El número se pone solo: van por página y de la más vieja a la más nueva.
Para sacar un proyecto, borrá su archivo.

## Dónde se cambia cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Los proyectos | `src/content/figuritas/*.md` |
| Cómo se ve una figurita | `src/components/Figurita.astro` |
| El sobre | `src/components/Sobre.astro` |
| Las páginas del álbum | `src/components/Album.astro` |
| Portada, ficha, contacto y lo que pasa al abrir el sobre | `src/pages/index.astro` |
| Perfil y su versión en PDF | `src/pages/perfil.astro` (datos en `src/data/proyectos.ts`) |

El botón de WhatsApp aparece solo cuando `PUBLIC_WHATSAPP` tiene un número real.

`github-perfil/README.md` es el texto para el perfil de GitHub. No forma parte del sitio.

# ZulloStack

Portafolio y perfil de programador de Emiliano Zullo. Astro 5, sin frameworks de UI ni CSS.
El concepto y lo que está prohibido están en [CONCEPTO.md](CONCEPTO.md).

```bash
npm install
npm run dev
npm run build   # además corta si el texto visible tiene separadores prohibidos
```

## Dónde se cambia cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Proyectos, tablas del perfil, mail y redes | `src/data/proyectos.ts` |
| Interruptor "Para tu negocio / Bajo el capó" | `src/components/Lectura.astro` |
| Los cuatro casos con sus dos lecturas | `src/components/Casos.astro` (datos en `casos`) |
| Todos los proyectos por grupo | `src/components/Todos.astro` (datos en `grupos`) |
| Prueba del agente, carta y precios de ejemplo | `src/components/PruebaAgente.astro` |
| Prueba del panel del dueño | `src/components/PruebaPanel.astro` |
| Cómo trabajo y repos públicos | `src/components/Proceso.astro` |
| Apertura y contacto | `src/pages/index.astro` |
| Perfil y su versión en PDF | `src/pages/perfil.astro` |

Para sumar un trabajo: una entrada en `grupos` y, si tiene foto, su captura de celular en
`public/obras/<slug>-cel.webp` (620 x 1342).

El botón de WhatsApp aparece solo cuando `PUBLIC_WHATSAPP` tiene un número real.

`github-perfil/README.md` es el texto para el perfil de GitHub. No forma parte del sitio.

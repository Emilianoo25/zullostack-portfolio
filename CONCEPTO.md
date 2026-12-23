# Concepto: de la libreta al sistema

ZulloStack ordena negocios que anotan todo en papel y después los hace crecer: **la web, el panel, el sistema y el crecimiento**. No se venden agentes (decidido el 23/12/2026: no servían como venta).

- **La portada tiene una sola animación:** una mano 3D anota precios y fiado en una libreta de espiral; el papel se rompe y la libreta se vuelve una compu con el sistema, con los mismos nombres y precios. Escribe unos 4 segundos; la pantalla es una captura del sistema de verdad (`scripts/portada-3d/pantalla.png`). Se ve una vez y queda en el sistema. Nada de robots, formas ni botones extra (pedido suyo, 23/12/2026). El scroll nunca la mueve. Es un video hecho en Blender: `scripts/portada-3d`.
- **Crecer:** el camino en cuatro pasos y tres ideas de video por rubro (`Crecer.astro`, textos en `src/data/ideas.ts`).
- **El local que crece:** el mismo local 3D en cuatro horas del día (mañana, mediodía, tarde, noche). Cierra el inicio (`Local.astro`: elegís qué te falta y el local cambia) y es el hilo de `/perfil`. Textos en `src/data/etapas.ts`, imágenes con `scripts/portada-3d/local.py`.
- **Las preguntas son afiches:** un color pleno por afiche, pegados sin aire (`Afiches.astro`).
- **Tonos que se alternan:** naranja (portada), papel (lo que armo) y mesa oscura (crecer y casos). Se cambian con `.tono-papel` y `.tono-fuerte` en `global.css`.
- **Los casos se prueban:** cada caso técnico trae su mecanismo con un botón (`Casos.astro`). Sin nombre de cliente.
- **Los trabajos son una vitrina:** en compu, un teléfono fijo cambia de web y la recorre mientras bajás; en celular cada trabajo lleva su captura.
- **El perfil es comercial:** cómo hacer crecer un negocio, etapa por etapa, con la cuenta de los tres números. Impreso sale en dos carillas, sin fotos.
- **Hojas apiladas:** el borde de arriba de cada capa tiene tantas líneas como su número.

## Qué se puede decir

- Crecimiento es un servicio nuevo: sin casos ni números propios hasta tenerlos. No se prometen seguidores.
- No usar "ingeniero" ni "ingeniero comercial" como título: es un título profesional. Se dice "me ocupo de la parte comercial".
- El control de las webs corre cada 3 días, no todo el tiempo.
- Los estados (Disponible, Piloto, En desarrollo) se cambian en `src/data/servicios.ts` y `src/data/casos.ts`.
- Dominio y correo propios: se completan en `src/data/sitio.ts`.

## Sistema

- Letra: Archivo variable. Ancha (125%) y pesada para la marca y los títulos, normal para leer.
- Color: fondo casi negro en escalones (cada capa un poco más clara), texto hueso, un solo acento rojo ZulloStack `#ff5533`. Verde solo para "En línea".
- Radios que varían: botones 6 px, capturas 12 px, chips redondos.

## Prohibido

0. Títulos con una parte de un color y otra de otro: es de IA (pedido suyo, 23/12/2026).
1. Poner el nombre personal en cualquier lado. La marca es ZulloStack.
2. Inventar números: todo lo que se cuenta sale de los archivos de proyectos.
3. Guiones o puntos medios separando frases en el texto visible (el build corta si aparecen).
4. Esconder los proyectos detrás de un juego o un paso extra: todo se ve con solo bajar.
5. Fotos de stock, íconos de relleno o degradés violeta.

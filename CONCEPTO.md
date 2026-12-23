# Concepto: las capas de un negocio

ZulloStack arma las tres capas que un negocio necesita: **la web que ve el cliente, el panel que usa el dueño y el agente que contesta solo**. El nombre ya lo dice (stack: capas apiladas), y el sitio lo muestra:

- **La portada:** los papeles sueltos del negocio (comandas, fiados, mensajes) vuelan y se ordenan solos en una web, un panel, una caja y un chat. Es WebGL propio, sin librerías (`src/scripts/portada.ts`); los números salen de `src/data/demo.ts`. El scroll nunca mueve la escena: a él no le gusta. Reacciona al mouse y al toque, y tiene pausa.
- **Tres tonos que se alternan:** naranja (portada y contacto), papel (lo que armo, dudas y combos) y mesa oscura (operación y casos). Se cambian con `.tono-papel` y `.tono-fuerte` en `global.css`.
- **Los combos crecen:** cada uno es el anterior con una parte más encima.
- **La firma:** los agentes arreglan y una persona firma. En la portada el visitante firma un arreglo real (`Operacion.astro`). Lo de papel color hueso es siempre lo que se imprime o se firma: tickets, acta y perfil.
- **Los casos se prueban:** cada caso técnico trae su mecanismo con un botón (`Casos.astro`). Sin nombre de cliente.
- **Los trabajos son una vitrina:** en compu, un teléfono fijo cambia de web y la recorre mientras bajás; en celular cada trabajo lleva su captura.
- **El perfil es la propuesta en papel:** lo que se lee es lo que se imprime, en dos carillas.
- **Hojas apiladas:** el borde de arriba de cada capa tiene tantas líneas como su número.

## Qué se puede decir de los agentes

- El control corre cada 3 días, no todo el tiempo. El de cada 30 minutos es solo de la pizzería.
- El agente prepara el arreglo en una rama; no tiene permiso para publicar.
- Cada producto lleva su estado: Disponible, Piloto o En desarrollo. Se cambian en `src/data/servicios.ts` y `src/data/operacion.ts`.
- Dominio y correo propios: se completan en `src/data/sitio.ts`.

## Sistema

- Letra: Archivo variable. Ancha (125%) y pesada para la marca y los títulos, normal para leer.
- Color: fondo casi negro en escalones (cada capa un poco más clara), texto hueso, un solo acento rojo ZulloStack `#ff5533`. Verde solo para "En línea".
- Radios que varían: botones 6 px, capturas 12 px, chips redondos.

## Prohibido

1. Poner el nombre personal en cualquier lado. La marca es ZulloStack.
2. Inventar números: todo lo que se cuenta sale de los archivos de proyectos.
3. Guiones o puntos medios separando frases en el texto visible (el build corta si aparecen).
4. Esconder los proyectos detrás de un juego o un paso extra: todo se ve con solo bajar.
5. Fotos de stock, íconos de relleno o degradés violeta.

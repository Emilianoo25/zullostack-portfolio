# Concepto: de la libreta al sistema

ZulloStack ordena negocios que anotan todo en papel y después los hace crecer: **la web, el panel, el sistema y el crecimiento**. No se venden agentes (decidido el 23/12/2026: no servían como venta).

- **La portada tiene una sola animación:** una mano 3D anota precios y fiado en una libreta de espiral; el papel se rompe y la libreta se vuelve una compu con el sistema, con los mismos nombres y precios. Escribe unos 4 segundos; la pantalla es una captura del sistema de verdad (`scripts/portada-3d/pantalla.png`). Se ve una vez y queda en el sistema. Nada de robots, formas ni botones extra (pedido suyo, 23/12/2026). El scroll nunca la mueve. Es un video hecho en Blender: `scripts/portada-3d`.
- **Después de los precios va "¿Qué le falta a tu negocio?"** (`Problemas.astro`): cuatro problemáticas; al tocar una cambia el local y abajo digo qué hago, en una frase. Pedido suyo del 23/12/2026: es lo que más le gustó.
- **¿Por dónde se te va la plata?** (`Perdidas.astro`, en `/perfil`): tres pérdidas con números editables, cuánto son por mes y por cuál arrancar. Los números son de ejemplo y se avisa. El método de cinco pasos con imágenes 3D (`public/metodo`) está en `Trabajo.astro`. Las ideas salen del curso de IA Partner; textos y dibujos son propios. Los casilleros son `Numero.astro` y `scripts/numeros.ts`, compartidos con la cuenta.
- **Cómo hacer crecer tu negocio y la cuenta** (`Trabajo.astro`, `Cuenta.astro`) están en `/perfil`. En la cuenta todo se escribe o se toca de a uno, con enteros, y cada uno pone su meta.
- **El local que crece:** el mismo local 3D en cuatro horas del día (mañana, mediodía, tarde, noche). Es el hilo de las problemáticas y de `/perfil`. Textos en `src/data/etapas.ts`, imágenes con `scripts/portada-3d/local.py`.
- **Las preguntas son afiches:** un color pleno por afiche, pegados sin aire (`Afiches.astro`).
- **Tonos que se alternan:** naranja (portada), papel (la cuenta) y mesa oscura (crecer y casos). Se cambian con `.tono-papel` y `.tono-fuerte` en `global.css`.
- **Los casos se prueban:** cada caso técnico trae su mecanismo con un botón (`Casos.astro`). Sin nombre de cliente.
- **Los trabajos son una vitrina:** en compu, un teléfono fijo cambia de web y la recorre mientras bajás; en celular cada trabajo lleva su captura.
- **El perfil es comercial:** cómo hacer crecer un negocio, etapa por etapa, con la cuenta de los tres números. Impreso sale en dos carillas, sin fotos.

## El inicio, mínimo (27/12/2026)

- Orden: portada, precios (`Ofertas.astro`), ¿Qué le falta a tu negocio?, trabajos (`Hechos.astro`), contacto. Nada más. Lo que necesita explicación va a `/perfil`.
- Habla el que hace el trabajo: "Hago", "Te dejo", "Escribime". Una frase por idea. Si hay que explicarlo, sobra o va en una imagen.
- Tres animaciones 3D, una por oferta: la página se arma a medida, el sistema se arma a medida, y juntos se encastran y abren el local. Arrancan solas una vez, cuando se ven.
- Los precios están solo en `src/data/ofertas.ts`. Siempre con "Desde". Las dos cosas juntas son el **combo** (pedido suyo, 28/12/2026).
- Los tres botones preguntan qué negocio tenés (`Negocio.astro`) y el mensaje de WhatsApp llega con el rubro.
- Al entrar a `/trabajos` se reparten las capturas como cartas y la primera va a su lugar. Dura 1,7 s.

## Qué se puede decir

- Crecimiento es un servicio nuevo: sin casos ni números propios hasta tenerlos. No se prometen seguidores.
- No usar "ingeniero" ni "ingeniero comercial" como título: es un título profesional. Se dice "me ocupo de la parte comercial".
- El control de las webs corre cada 3 días, no todo el tiempo.
- Los estados (Disponible, Piloto, En desarrollo) se cambian en `src/data/etapas.ts` y `src/data/casos.ts`.
- Dominio y correo propios: se completan en `src/data/sitio.ts`.

- Se muestran solo los trabajos a la venta: OliPizza, Mateo Sanitarios, Sanitarios Báez y el sistema de Forfai (abre el molde de ferretería). El resto vuelve cuando esté terminado.
- Los demás moldes de la agencia piden contraseña: no enlazarlos hasta que se puedan abrir sin ella.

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

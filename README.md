# ZulloStack

Página de venta de ZulloStack: tu web, tu panel, tu sistema y el plan para que tu negocio crezca. Astro 5, sin frameworks de UI ni CSS.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # arma dist/ y revisa que no haya guiones separadores en el texto
```

## Sumar un proyecto

```bash
npm run proyecto -- "Nombre del proyecto" https://la-web.com
```

Eso crea `src/content/proyectos/nombre-del-proyecto.md` y saca sola la foto de la web en un celular (de arriba hacia abajo, hasta unas tres pantallas). Después abrís el archivo y completás:

- `tipo`: `web`, `sistema` o `app`.
- `incluye: [panel]` si la web tiene panel: se ve en la tarjeta.
- Un sistema va con el link a su molde, nunca al sistema con datos del cliente.
- `stack`: con qué se hizo.
- El texto de abajo: qué le resolvió al cliente, en una o dos frases.
- `destacado: true` si es la mejor: va primero y más grande.

Si no tiene web, sacá la dirección del comando: el proyecto sale como fila de texto, sin foto.

Para volver a sacar todas las fotos (por ejemplo, si cambió alguna web): `npm run proyecto -- --fotos`.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Los proyectos | `src/content/proyectos/*.md` |
| Cómo se ve un proyecto | `src/components/Obra.astro` |
| El video de la portada | `scripts/portada-3d` (Blender) y `public/portada` |
| El inicio | `src/pages/index.astro` |
| Las problemáticas del inicio | `src/components/Problemas.astro` y `src/data/etapas.ts` |
| Cómo trabajo, la cuenta, las preguntas y el pie | `Trabajo.astro`, `Cuenta.astro`, `Afiches.astro` y `Calle.astro` en `src/components` |
| El perfil comercial, que se imprime en PDF | `src/pages/perfil.astro`, `src/data/etapas.ts` y `src/data/proyectos.ts` |
| Colores y letra | `src/styles/global.css` |

El número de WhatsApp está en `contacto` dentro de `src/data/proyectos.ts` (link `wa.me` y el número para mostrar).

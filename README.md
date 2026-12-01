# ZulloStack

Portafolio de ZulloStack: webs, paneles y agentes de WhatsApp para negocios. Astro 5, sin frameworks de UI ni CSS.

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

- `tipo`: `web` o `app`.
- `incluye: [panel]` si la web tiene panel, `[panel, agente]` si también tiene agente: se ve en la tarjeta.
- Los paneles y los agentes NO son proyectos: se venden por lo que hacen, sin marca de cliente. Se editan en `src/data/servicios.ts`.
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
| La pila de la portada | `src/components/Pila.astro` |
| La portada, el índice y el contacto | `src/pages/index.astro` |
| El perfil para imprimir en PDF | `src/pages/perfil.astro` y `src/data/proyectos.ts` |
| Colores y letra | `src/styles/global.css` |

El número de WhatsApp va en la variable `PUBLIC_WHATSAPP` (formato `https://wa.me/549...`). Mientras no esté, el botón de contacto abre un mail.

# ZulloStack: concepto

## La idea

> **El álbum de figuritas.** Cada trabajo de Emiliano es una figurita. La página abre con un sobre cerrado: lo rompés pasando el dedo, salen cinco figuritas (una brillante asegurada) y se pegan en el álbum. El álbum se va completando visita a visita, y cada proyecto nuevo es una figurita más.

Por qué: Emi tiene TDAH y quiere algo que diga "wow". Abrir un sobre es la recompensa más corta y conocida que hay en Argentina, sobre todo en 2026, año de Mundial. Y el álbum resuelve lo otro que pidió: ir sumando trabajos de a poco. Un álbum incompleto no queda mal, invita a seguir.

## Materiales

- **El sobre:** papel metalizado rojo, bordes sellados a presión, línea de corte punteada arriba y la estrella dorada de "1 brillante asegurada".
- **La figurita:** borde blanco, número en un círculo, foto real del trabajo y la banda con el nombre en el color de su página. Las brillantes tienen marco dorado y reflejo de colores que se mueve al inclinar el celular.
- **El álbum:** cartulina crema, una página por tipo de trabajo, huecos con el número impreso y la figurita pegada un poco torcida, como la pega cualquiera.
- **La 00:** el escudo, con quién es Emi.

## Tipos

Unbounded para nombres, números y títulos: ancha y redonda, de figurita. Atkinson Hyperlegible Next para leer, pensada para que se lea fácil.

## Movimiento

El sobre flota esperando. El corte sigue el dedo. Las figuritas salen del sobre con un rebote, una atrás de otra. Al llegar al álbum se pegan desde arriba. Con movimiento reducido todo aparece en su lugar, sin animación.

## Prohibido

1. Foto de Emiliano.
2. Logo, nombre o diseño de una marca de figuritas real.
3. Esconder información detrás del juego: todas las figuritas se pueden tocar y ver aunque no hayan salido.
4. Trama de fondo detrás de la portada.
5. Titular con una palabra de otro color.
6. Guiones o puntos medios separando frases (lo controla `scripts/check-copy.mjs`).
7. Métricas inventadas.
8. Estancia Juana y APADESHI, por pedido de Emi.

## Sumar un proyecto

`npm run figurita -- "Nombre" https://la-web.com` crea el archivo y saca la foto del celular. Ver README.

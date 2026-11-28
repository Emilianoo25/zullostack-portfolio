# ZulloStack: concepto

## La idea

> **Dos lecturas.** La misma página se lee como la lee un dueño de negocio o como la lee un programador. Abajo, al alcance del pulgar, un interruptor pasa de "Para tu negocio" a "Bajo el capó" y la página entera se da vuelta, como cuando se abre el capó de un auto.

Sale de cómo trabaja Emiliano: le habla en humano al dueño y en técnico a quien programa. Son los dos públicos del sitio, en la misma dirección.

## Cómo se ve cada lectura

- **Para tu negocio:** papel claro y Chivo (Omnibus-Type, fundidora argentina). Cada trabajo se cuenta en tres tramos: el problema, lo que hice y lo que cambió. Lo que cambió va resaltado como con marcador.
- **Bajo el capó:** grafito y todo en Chivo Mono. Cada trabajo muestra su flujo de punta a punta, por qué se hizo así y con qué.
- Un solo acento, verde lima. En la lectura técnica marca el camino del flujo; en la de negocio solo es resaltador y la marca de lo que está en línea.

## Celular primero

Todo se diseña a 390 px. En la compu es la misma columna, más grande. Nada depende del hover. Las pruebas se abren en una hoja que sube desde abajo.

## Movimiento

El cambio de lectura se abre en círculo desde el interruptor y la perilla se desliza. Con movimiento reducido cambia sin animación.

## Prohibido

1. Foto de Emiliano.
2. Terminal tipeando, puntitos o grilla de fondo, glass, degradé violeta o cian.
3. Métricas inventadas. Solo números contados: 371 productos, 58.580 productos de 39 listas, dos tickets de 58 mm.
4. Bento o grilla pareja de tarjetas.
5. Tiras en mayúscula espaciada con letra mono.
6. Titular con una palabra de otro color.
7. Guiones o puntos medios separando frases (lo controla `scripts/check-copy.mjs` en el build).
8. Lima como color de texto sobre el papel claro: no se lee.
9. Saltos tipográficos extremos. El nombre es grande, no gigante.
10. Estancia Juana y APADESHI quedan fuera, por pedido de Emi.

## Honestidad

Las pruebas corren en el navegador con datos de ejemplo y lo dicen. Los proyectos sin lanzar dicen que están sin lanzar.

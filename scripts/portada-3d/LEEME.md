# Video de la portada

Se hace con Blender 4.5 desde Python 3.11, en una carpeta aparte:

1. `pip install "bpy<5" "numpy<2" scipy`
2. Bajar [Human Base Meshes 1.3.0](https://download.blender.org/demo/asset-bundles/human-base-meshes/) (Blender Studio, CC0) y descomprimirlo en `humanos/`.
3. Copiar acá estos archivos y correr `node tex.mjs` (escribe las hojas, las letras del teclado y la pantalla en `tex/`; la pantalla sale de `pantalla.png`, una captura del sistema con datos de ejemplo; la ruta del proyecto está en la segunda línea).
4. `python escena.py q 1.5 4.5 7.3` dibuja momentos sueltos; `python escena.py r 0 220` hace todos los cuadros en `cuadros/`.

Los textos y precios están en `tex.mjs`. Los tiempos y la cámara, en `estado()` de `escena.py`.

# El local que crece

`python local.py <etapa 1 a 4> 1300 36` dibuja cada etapa en `local-N.png` con fondo transparente. Necesita `archivo.ttf`: la letra Archivo del sitio pasada a TTF con peso 800 y ancho 112 (`fonttools`). Después se guardan como WebP en `public/local`.

# El método y la caja

`python metodo.py <caja|lupa|etiqueta|pilas|persianas|frascos> 780 30` dibuja cada imagen en `metodo-<nombre>.png` (la caja, a 1000). Usa las piezas de `local.py`. Se guardan como WebP en `public/metodo`.

# Las tres ofertas

`ANCHO=960 M=32 python armados.py <web|sistema|juntos> r 0 999` dibuja los cuadros en `armado-<nombre>/` (`juntos` va con `ANCHO=1200`). Si se corta, al repetirlo sigue donde quedó. `python armados.py web q 2.4 5.3` dibuja momentos sueltos. Usa las piezas de `local.py` y la placa de video (EEVEE): menos de dos segundos por cuadro.

Después, por cada una:

```
ffmpeg -framerate 24 -i armado-web/%04d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 21 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart public/ofertas/web.mp4
```

El primer cuadro se guarda como `web-inicio.webp` y el último como `web-fin.webp`.

// La portada: los papeles sueltos de un negocio se ordenan solos y forman la web, el panel, la caja y el chat.
// WebGL2 directo, sin librerías. Cada papel tiene dos caras: adelante una anotación, atrás un pedacito de pantalla.
import { carta, dia, pesos, total } from '../data/demo';

type Zona = [x: number, y: number, ancho: number, alto: number];
interface Lugar { x: number; y: number; z: number; rx: number; ry: number; w: number; h: number; uv: Zona; orden: number }
interface Forma { ancho: number; alto: number; giro: number; cabeceo: number; lugares: Lugar[] }

const LADO = 2048;
const TINTA = '#1b1612', PAPEL = '#f4efe4', ACENTO = '#ff5533', GRIS = '#6b6052', VERDE = '#1c6b3d';
const NOTAS: Zona[] = Array.from({ length: 8 }, (_, i) => [i * 256 + 2, 2, 252, 352]);
const TELEFONO: Zona = [4, 372, 620, 1240];
const PANTALLA: Zona = [640, 372, 1400, 860];
const CAJA: Zona = [640, 1248, 1400, 420];
const GLOBOS: Zona[] = [[4, 1690, 660, 170], [690, 1690, 660, 170], [1376, 1690, 660, 130], [4, 1872, 660, 170]];

/* ---------- Dibujo de las dos caras ---------- */
function dibujar() {
  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = LADO;
  const c = lienzo.getContext('2d')!;
  const caja = (x: number, y: number, w: number, h: number, r: number, color: string) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const letra = (t: string, x: number, y: number, px: number, color = TINTA, peso = 700, lado: CanvasTextAlign = 'left', familia = '"Archivo Variable", Arial, sans-serif') => {
    c.font = `${peso} ${px}px ${familia}`; c.fillStyle = color; c.textAlign = lado; c.fillText(t, x, y);
  };
  const dentro = ([x, y, w, h]: Zona, r: number, color: string, hacer: () => void) => {
    c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = color; c.fillRect(0, 0, w, h); hacer(); c.restore();
  };
  const mono = 'ui-monospace, Consolas, monospace';

  const notas: [string, string, string[]][] = [
    ['#fffaf0', 'COMANDA', ['2 muzza', '1 fuga', 'sin aceituna']],
    ['#f7e7a6', 'Fiado', ['Debe $ 12.000', 'desde el lunes']],
    ['#fffaf0', 'Pedir', ['harina', 'muzzarella', 'cajas']],
    ['#dcefd2', 'WhatsApp', ['¿Están', 'abiertos?', '¿Hacen envío?']],
    ['#f4efe4', 'PEDIDO', ['para las 21:30', 'llamar antes']],
    ['#fbd9cd', 'Factura', ['vence el 10', 'falta pagar']],
    ['#dfe7f2', 'Stock', ['fugazzeta 5', 'napolitana 11']],
    ['#fffaf0', 'Caja', ['9.800', '11.600', '¿cuánto era?']],
  ];
  notas.forEach(([fondo, titulo, renglones], i) => dentro(NOTAS[i], 0, fondo, () => {
    letra(titulo, 20, 52, 38, TINTA, 800);
    c.fillStyle = TINTA; c.fillRect(20, 68, 212, 4);
    renglones.forEach((r, j) => letra(r, 20, 118 + j * 44, 29, '#3b332a', 600, 'left', mono));
    c.fillStyle = '#00000026';
    for (let y = 266; y < 340; y += 22) c.fillRect(20, y, y > 300 ? 130 : 212, 5);
  }));

  const redonda = (x: number, y: number, r: number, queso: string, puntos: string) => {
    c.fillStyle = '#c98544'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = queso; c.beginPath(); c.arc(x, y, r * .84, 0, 7); c.fill();
    c.fillStyle = puntos;
    for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(x + Math.cos(i * 2.4) * r * .16 * Math.sqrt(i * 2.6), y + Math.sin(i * 2.4) * r * .16 * Math.sqrt(i * 2.6), r * .13, 0, 7); c.fill(); }
  };

  dentro(TELEFONO, 84, TINTA, () => {
    caja(18, 18, 584, 1204, 68, PAPEL);
    caja(220, 34, 180, 38, 19, TINTA);
    letra('Tu negocio', 52, 142, 46, TINTA, 800);
    letra('Abierto hasta las 24', 52, 180, 26, VERDE, 650);
    caja(44, 208, 532, 200, 28, TINTA);
    letra('Pedí sin', 76, 288, 62, PAPEL, 800); letra('llamar', 76, 352, 62, ACENTO, 800);
    [['muzza', '#ffd873', '#fff3cf'], ['fuga', '#f1dfb0', '#b9864a'], ['napo', '#ffcf66', '#d8402a'], ['empa', '#e8a94f', '#b06a26']].forEach(([id, q, p], i) => {
      const x = 44 + (i % 2) * 274, y = 432 + Math.floor(i / 2) * 318, prod = carta[id as keyof typeof carta];
      caja(x, y, 258, 300, 24, '#fff'); caja(x + 12, y + 12, 234, 164, 16, '#3a2115');
      redonda(x + 129, y + 94, 70, q, p);
      letra(prod.nombre, x + 18, y + 222, 30, TINTA, 700); letra(pesos(prod.precio), x + 18, y + 266, 31, '#b1361a', 800);
    });
    caja(44, 1086, 532, 100, 28, ACENTO);
    letra('Hacé tu pedido', 74, 1148, 36, '#160805', 800); letra(pesos(total(0)), 548, 1148, 36, '#160805', 800, 'right');
  });

  dentro(PANTALLA, 40, '#0d0d0c', () => {
    caja(16, 16, 1368, 828, 28, '#1a1917');
    letra('Pedidos', 60, 104, 60, PAPEL, 800);
    caja(920, 44, 420, 84, 18, ACENTO); letra('Pedido nuevo #0127', 1130, 97, 34, '#160805', 800, 'center');
    [['#0127', '1 Muzzarella', '1 Fugazzeta', 'EN COCINA'], ['#0126', '2 Napolitana', 'Retira', 'EN COCINA'], ['#0125', 'Empanadas x12', 'Delivery', 'LISTO'], ['#0124', '1 Fugazzeta', 'Retira', 'LISTO']].forEach(([n, a, b, e], i) => {
      const x = 60 + i * 325;
      caja(x, 168, 300, 330, 10, PAPEL);
      letra(n, x + 24, 232, 46, TINTA, 800); c.fillStyle = TINTA; c.fillRect(x + 24, 254, 252, 3);
      letra(a, x + 24, 312, 33, TINTA, 650); letra(b, x + 24, 358, 33, GRIS, 600);
      const color = e === 'LISTO' ? VERDE : '#b1361a';
      c.strokeStyle = color; c.lineWidth = 5; c.strokeRect(x + 24, 414, 200, 54); letra(e, x + 124, 452, 28, color, 800, 'center', mono);
    });
    letra('Stock', 60, 584, 40, PAPEL, 800);
    (['muzza', 'fuga', 'napo'] as const).forEach((id, i) => {
      const y = 650 + i * 66, q = dia[1].stock(id);
      c.fillStyle = '#ffffff1f'; c.fillRect(60, y - 44, 1275, 2);
      letra(carta[id].nombre, 60, y, 36, '#d8d2c6', 600); letra(pesos(carta[id].precio), 760, y, 36, '#d8d2c6', 600, 'right');
      caja(840, y - 24, 400, 18, 9, '#383632'); caja(840, y - 24, Math.max(26, q * 20), 18, 9, q < 5 ? ACENTO : '#6fcf97'); letra(String(q), 1335, y, 40, PAPEL, 800, 'right');
    });
  });

  dentro(CAJA, 34, '#161513', () => {
    letra('Cierre de hoy', 56, 84, 44, '#bdb6a8', 650);
    letra(pesos(dia[1].vendido), 50, 246, 164, PAPEL, 800);
    letra('Ganancia', 56, 340, 40, '#bdb6a8', 650); letra(pesos(dia[1].ganancia), 260, 340, 46, '#6fcf97', 800);
    letra('Te deben', 740, 340, 40, '#bdb6a8', 650); letra(pesos(12000), 940, 340, 46, '#ff8468', 800);
  });

  const globo = (z: Zona, color: string, renglones: string[]) => dentro(z, 36, color, () => renglones.forEach((r, i) => letra(r, 36, (renglones.length > 1 ? 70 : 100) + i * 58, 42, TINTA, 600)));
  globo(GLOBOS[0], '#d5f3c4', ['¡Hola! Una muzza', 'para las 21:30']);
  globo(GLOBOS[1], '#ffffff', [`Te anoto 1 muzza, ${pesos(carta.muzza.precio)}.`, '¿Retirás o te la llevamos?']);
  dentro(GLOBOS[2], 36, '#d5f3c4', () => {
    c.fillStyle = VERDE; c.beginPath(); c.moveTo(40, 36); c.lineTo(88, 65); c.lineTo(40, 94); c.fill();
    for (let i = 0; i < 32; i++) { const h = 18 + 58 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6)); caja(118 + i * 13, 65 - h / 2, 7, h, 3, '#2d5a3d'); }
    letra('0:04', 624, 78, 34, VERDE, 700, 'right');
  });
  globo(GLOBOS[3], '#ffffff', ['Listo, sale 21:30.', 'Ya está en el local.']);
  return lienzo;
}

/* ---------- Las cuatro formas ---------- */
const alAzar = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/** Parte un dibujo en papeles y los ubica en su lugar. `ry` da vuelta el papel: el dibujo está atrás. */
function mosaico(zona: Zona, x: number, y: number, z: number, w: number, h: number, cols: number, filas: number, giro = 0, retraso = 0): Lugar[] {
  const lugares: Lugar[] = [];
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
    const dx = ((c + .5) / cols - .5) * w, n = lugares.length + zona[0];
    lugares.push({
      x: x + dx * Math.cos(giro), y: y + (.5 - (f + .5) / filas) * h, z: z - dx * Math.sin(giro) + alAzar(n) * .03,
      rx: 0, ry: Math.PI + giro, w: w / cols * 1.004, h: h / filas * 1.004,
      uv: [zona[0] + c / cols * zona[2], zona[1] + f / filas * zona[3], zona[2] / cols, zona[3] / filas],
      orden: retraso + (1 - f / filas) * .5 + alAzar(n + 9) * .35,
    });
  }
  return lugares;
}

function formas(chico: boolean): Forma[] {
  const g = <T,>(a: T, b: T) => (chico ? a : b);
  const pilas: Lugar[] = [];
  const alturas = [1.1, 1.7, 1.3, 2.2, 3.1, 4.2, 3.5, 2.4], paso = g(.115, .07);
  alturas.forEach((alto, i) => {
    for (let k = 0; k < alto / paso; k++) {
      const n = i * 100 + k;
      pilas.push({ x: -5.25 + i * 1.5, y: -5 + k * paso, z: 1.3 + (alAzar(n) - .5) * .12, rx: -Math.PI / 2, ry: (alAzar(n + 5) - .5) * .16, w: 1.12, h: 1.3, uv: NOTAS[n % 8], orden: k / 60 + i * .05 });
    }
  });
  return [
    { ancho: 5.6, alto: 10.4, giro: -.42, cabeceo: .1, lugares: mosaico(TELEFONO, 0, 0, 0, 5, 10, g(9, 12), g(16, 22)) },
    { ancho: 13.6, alto: 9, giro: .34, cabeceo: .12, lugares: mosaico(PANTALLA, 0, 0, 0, 13, 7.99, g(17, 24), g(11, 15)) },
    { ancho: 12.6, alto: 10.4, giro: -.3, cabeceo: .3, lugares: [...mosaico(CAJA, 0, 2.7, -.9, 12, 3.6, g(14, 20), g(5, 7)), ...pilas] },
    {
      ancho: 11, alto: 10.4, giro: .22, cabeceo: .06, lugares: [
        ...mosaico(GLOBOS[0], 1.5, 3.9, .3, 7.8, 2, g(10, 14), g(3, 4), -.16, 0),
        ...mosaico(GLOBOS[1], -1.3, 1.3, 1, 7.8, 2, g(10, 14), g(3, 4), .16, .35),
        ...mosaico(GLOBOS[2], 1.5, -1.1, .3, 7.8, 1.54, g(10, 14), 3, -.16, .7),
        ...mosaico(GLOBOS[3], -1.3, -3.5, 1, 7.8, 2, g(10, 14), g(3, 4), .16, 1.05),
      ],
    },
  ];
}

/* ---------- WebGL ---------- */
const VERTICE = `#version 300 es
precision highp float;
layout(location=0) in vec2 a_q; layout(location=1) in vec3 a_pos; layout(location=2) in vec3 a_rot;
layout(location=3) in vec4 a_forma; layout(location=4) in vec4 a_adel; layout(location=5) in vec4 a_atras;
uniform mat4 u_cam, u_luz; uniform float u_t; uniform bool u_sombra;
out vec2 v_uv; out vec3 v_n; out vec4 v_l; flat out vec4 v_adel, v_atras;
mat3 giro(vec3 r){ vec3 s=sin(r), c=cos(r);
  return mat3(c.z,s.z,0,-s.z,c.z,0,0,0,1)*mat3(c.y,0,-s.y,0,1,0,s.y,0,c.y)*mat3(1,0,0,0,c.x,s.x,0,-s.x,c.x); }
void main(){
  vec2 p=a_q*a_forma.xy; float k=a_forma.z, f=a_forma.w*6.28;
  float d=dot(a_q,vec2(cos(f),sin(f)));
  float o=sin(d*5.+u_t*5.+f);
  float z=k*(d*d*1.5+o*.12);
  vec2 dz=k*(3.*d+cos(d*5.+u_t*5.+f)*.6)*vec2(cos(f),sin(f))/a_forma.xy;
  mat3 R=giro(a_rot); vec3 m=R*vec3(p,z)+a_pos;
  v_n=R*normalize(vec3(-dz,1.)); v_uv=vec2(a_q.x+.5,.5-a_q.y); v_adel=a_adel; v_atras=a_atras;
  v_l=u_luz*vec4(m,1.); gl_Position=u_sombra?v_l:u_cam*vec4(m,1.);
}`;
const PIXEL = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec2 v_uv; in vec3 v_n; in vec4 v_l; flat in vec4 v_adel, v_atras;
uniform sampler2D u_dib; uniform sampler2DShadow u_map; uniform bool u_sombra, u_pared; uniform float u_paso;
out vec4 color;
float luz(float b){ vec3 p=v_l.xyz*.5+.5; float s=0.;
  if(any(lessThan(p.xy,vec2(0.)))||any(greaterThan(p.xy,vec2(1.)))) return 1.;
  float r=u_paso*(u_pared?3.2:1.3);
  for(int i=0;i<12;i++){ float a=float(i)*2.4; s+=texture(u_map,vec3(p.xy+vec2(cos(a),sin(a))*r*sqrt(float(i)/12.),p.z-b)); }
  return s/12.; }
void main(){
  if(u_pared){ color=vec4(vec3(1.,.3333,.2)*mix(vec3(.74,.62,.6),vec3(1.),luz(.002)),1.); return; }
  bool adel=gl_FrontFacing; vec4 z=adel?v_adel:v_atras; vec2 uv=adel?v_uv:vec2(1.-v_uv.x,v_uv.y);
  vec4 t=texture(u_dib,(z.xy+uv*z.zw)/${LADO}.);
  if(t.a<.5) discard;
  if(u_sombra){ color=vec4(1.); return; }
  vec3 n=normalize(v_n)*(adel?1.:-1.); float d=dot(n,normalize(vec3(-.45,.75,1.)));
  float l=min(luz(.004),smoothstep(-.05,.3,d));
  color=vec4(t.rgb*mix(vec3(.76,.66,.63),vec3(1.03),l*(.55+.45*clamp(d*1.15,0.,1.))),1.);
}`;

type M4 = number[];
const por = (a: M4, b: M4): M4 => Array.from({ length: 16 }, (_, i) => { const f = i % 4, c = i - f; return a[f] * b[c] + a[f + 4] * b[c + 1] + a[f + 8] * b[c + 2] + a[f + 12] * b[c + 3]; });
const rotX = (a: number): M4 => [1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1];
const rotY = (a: number): M4 => [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1];

const DIST = 24, FOCO = 1 / Math.tan(.26), DURA = 7, VUELO = .95, CAMPOS = 18;

async function armar(raiz: HTMLElement) {
  const lienzo = raiz.querySelector('canvas')!, lugar = raiz.querySelector<HTMLElement>('[data-mesa]')!;
  const botones = [...raiz.querySelectorAll<HTMLButtonElement>('[data-ir]')], frase = raiz.querySelector<HTMLElement>('p[data-frase]')!;
  const pausa = raiz.querySelector<HTMLButtonElement>('[data-pausa]')!;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const chico = innerWidth < 720;
  const gl = lienzo.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });

  let cual = 0, solo = !quieto;
  const marcar = () => {
    botones.forEach((b, i) => b.setAttribute('aria-pressed', String(i === cual)));
    frase.textContent = botones[cual].dataset.frase!;
    raiz.classList.toggle('sola', solo);
    pausa.textContent = solo ? 'Pausá' : 'Seguí';
  };
  if (!gl) { // Sin WebGL quedan el título, los botones y las frases.
    raiz.classList.add('sin-3d'); solo = false;
    botones.forEach((b, i) => b.addEventListener('click', () => { cual = i; marcar(); }));
    marcar(); return;
  }

  await Promise.race([document.fonts.load('800 40px "Archivo Variable"'), new Promise((r) => setTimeout(r, 1500))]);

  const parte = (tipo: number, texto: string) => {
    const s = gl.createShader(tipo)!; gl.shaderSource(s, texto); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, parte(gl.VERTEX_SHADER, VERTICE)); gl.attachShader(prog, parte(gl.FRAGMENT_SHADER, PIXEL));
  gl.linkProgram(prog); gl.useProgram(prog);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = { cam: u('u_cam'), luz: u('u_luz'), t: u('u_t'), sombra: u('u_sombra'), pared: u('u_pared'), paso: u('u_paso') };
  gl.uniform1i(u('u_dib'), 0); gl.uniform1i(u('u_map'), 1);

  const formasYa = formas(chico);
  const N = Math.max(...formasYa.map((f) => f.lugares.length)) + (chico ? 60 : 130);
  const SEG = 5, malla: number[] = [];
  for (let y = 0; y < SEG; y++) for (let x = 0; x < SEG; x++) {
    const a = x / SEG - .5, b = y / SEG - .5, e = 1 / SEG;
    malla.push(a, b, a + e, b, a + e, b + e, a, b, a + e, b + e, a, b + e);
  }
  const datos = new Float32Array((N + 1) * CAMPOS); // el último es la pared
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(malla), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, datos.byteLength, gl.DYNAMIC_DRAW);
  const apuntar = (desde: number) => { let o = desde * CAMPOS * 4; [3, 3, 4, 4, 4].forEach((n, i) => { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, n, gl.FLOAT, false, CAMPOS * 4, o); gl.vertexAttribDivisor(i + 1, 1); o += n * 4; }); };

  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dibujar()); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const af = gl.getExtension('EXT_texture_filter_anisotropic'); if (af) gl.texParameteri(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 4);

  const MAPA = chico ? 1024 : 2048;
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, MAPA, MAPA);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const mapa = gl.getParameter(gl.TEXTURE_BINDING_2D) as WebGLTexture;
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, mapa, 0);
  gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  gl.uniform1f(U.paso, 1 / MAPA * (chico ? 1.4 : 2.2));
  gl.enable(gl.DEPTH_TEST);

  /* ---------- Medidas ---------- */
  let ancho = 1, alto = 1, cx = 0, cy = 0, porUnidad = 1, mesaW = 1, mesaH = 1;
  const medir = () => {
    const r = raiz.getBoundingClientRect(), m = lugar.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, chico ? 2 : 1.75);
    ancho = r.width; alto = r.height;
    lienzo.width = Math.round(ancho * dpr); lienzo.height = Math.round(alto * dpr);
    porUnidad = alto * FOCO / (2 * DIST);
    cx = ((m.left + m.width / 2 - r.left) / ancho) * 2 - 1; cy = 1 - ((m.top + m.height / 2 - r.top) / alto) * 2;
    mesaW = m.width / porUnidad; mesaH = m.height / porUnidad;
  };

  /* ---------- Papeles ---------- */
  // 8 valores con resorte: posición, giro y tamaño.
  const p = Array.from({ length: N }, (_, i) => ({
    v: [0, 0, 0, 0, 0, 0, .85, 1.18], d: new Float32Array(8),
    a: Math.random() * 6.28, r: Math.sqrt(.12 + .88 * Math.random()), y: Math.random() * 2 - 1, vel: .5 + Math.random() * .7,
    meta: null as null | number[], desde: 0, uv: NOTAS[i % 8], adel: NOTAS[i % 8], suelto: false,
  }));
  let reloj = 0, vuelta = 0, escala = 1, camG = 0, camC = .1, armarEn = Infinity, seguirEn = Infinity;

  const orbita = (q: (typeof p)[number]) => {
    const a = q.a + vuelta * q.vel, lejos = q.suelto ? 1.12 : q.r;
    return [Math.cos(a) * lejos * mesaW * .56, q.y * mesaH * .43 + Math.sin(a * 2 + q.a) * .8, q.suelto ? -3 - Math.sin(a) * 1.6 : Math.sin(a) * lejos * 5];
  };
  const soltar = () => { for (const q of p) { q.meta = null; q.suelto = false; for (let k = 3; k < 6; k++) q.d[k] += (Math.random() - .5) * 14; q.d[2] += Math.random() * 14; } };
  const juntar = () => {
    const f = formasYa[cual]; escala = Math.min(mesaW / f.ancho, mesaH / f.alto);
    const orden = p.map((_, i) => i).sort((a, b) => alAzar(a * 3.1 + cual * 7) - alAzar(b * 3.1 + cual * 7));
    const sueltos = chico ? 16 : 34;
    orden.forEach((i, n) => {
      const q = p[i], total = f.lugares.length, sobra = n - total;
      let l: Lugar | undefined = f.lugares[n];
      if (!l && sobra >= sueltos) { // El resto va detrás de otro papel y le da espesor
        const x = f.lugares[(sobra * 37) % total], capa = 1 + (sobra % 5);
        l = x.rx ? { ...x, y: x.y + .03 } : { ...x, x: x.x + capa * .012, y: x.y - capa * .02, z: x.z - capa * .06 };
      }
      q.suelto = !l;
      if (!l) { q.meta = null; q.uv = q.adel; return; }
      const cerca = (meta: number, ya: number) => meta + Math.PI * 2 * Math.round((ya - meta) / (Math.PI * 2));
      q.meta = [l.x * escala, l.y * escala, l.z * escala, cerca(l.rx, q.v[3]), cerca(l.ry, q.v[4]), cerca(0, q.v[5]), l.w * escala, l.h * escala];
      q.uv = l.uv; q.desde = reloj + l.orden * .9;
    });
  };
  const asentar = () => { for (const q of p) { q.v = q.meta ? [...q.meta] : [...orbita(q), Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28, .85, 1.18]; q.d.fill(0); } };

  const ir = (i: number) => {
    cual = i; marcar();
    raiz.style.setProperty('--dura', `${DURA}s`);
    if (quieto) { juntar(); asentar(); camG = formasYa[i].giro; camC = formasYa[i].cabeceo; cuadro(0); return; }
    soltar(); armarEn = reloj + VUELO; seguirEn = solo ? reloj + DURA : Infinity;
  };

  /* ---------- Viento del dedo o el mouse ---------- */
  const mano = { x: 99, y: 99, vx: 0, vy: 0, px: 0, py: 0 };
  const ubicar = (e: PointerEvent) => { const r = raiz.getBoundingClientRect(); return [((e.clientX - r.left) - (cx + 1) / 2 * ancho) / porUnidad, ((1 - cy) / 2 * alto - (e.clientY - r.top)) / porUnidad]; };
  raiz.addEventListener('pointermove', (e) => {
    const [x, y] = ubicar(e);
    if (mano.x < 90) { mano.vx += (x - mano.x) * 5; mano.vy += (y - mano.y) * 5; }
    mano.x = x; mano.y = y;
    if (e.pointerType === 'mouse') { mano.px = e.clientX / innerWidth - .5; mano.py = e.clientY / innerHeight - .5; }
  }, { passive: true });
  raiz.addEventListener('pointerleave', () => { mano.x = 99; });
  lugar.addEventListener('click', (e) => {
    if (quieto) return;
    const [x, y] = ubicar(e as PointerEvent);
    for (const q of p) {
      const dx = q.v[0] - x, dy = q.v[1] - y, f = 60 / (1.4 + dx * dx + dy * dy);
      q.d[0] += dx * f; q.d[1] += dy * f; q.d[2] += f * .9;
      for (let k = 3; k < 6; k++) q.d[k] += (Math.random() - .5) * f * 1.6;
    }
  });

  const mover = (dt: number) => {
    const soplo = Math.min(1, Math.hypot(mano.vx, mano.vy) / 6);
    for (const q of p) {
      const v = q.v, d = q.d, listo = q.meta && reloj > q.desde;
      if (listo) {
        for (let k = 0; k < 8; k++) { d[k] += ((q.meta![k] - v[k]) * 34 - d[k] * 9.4) * dt; v[k] += d[k] * dt; }
      } else {
        const o = orbita(q);
        for (let k = 0; k < 3; k++) { d[k] += ((o[k] - v[k]) * 7 - d[k] * 3) * dt; v[k] += d[k] * dt; }
        for (let k = 3; k < 6; k++) { d[k] += (Math.sin(q.a * k) * 1.6 - d[k]) * 1.4 * dt; v[k] += d[k] * dt; }
        const chicos = q.suelto ? .62 : .85;
        d[6] += ((chicos - v[6]) * 30 - d[6] * 9) * dt; v[6] += d[6] * dt; d[7] += ((chicos * 1.39 - v[7]) * 30 - d[7] * 9) * dt; v[7] += d[7] * dt;
      }
      if (soplo > .02) {
        const dx = v[0] - mano.x, dy = v[1] - mano.y, f = Math.exp(-(dx * dx + dy * dy) / 2.2) * soplo;
        if (f > .02) { d[0] += mano.vx * f * dt * 9; d[1] += mano.vy * f * dt * 9; d[2] += f * dt * 90; d[3] += mano.vy * f * dt * 9; d[4] += mano.vx * f * dt * 9; }
      }
    }
    mano.vx *= Math.exp(-dt * 7); mano.vy *= Math.exp(-dt * 7);
  };

  const cuadro = (dt: number) => {
    const f = formasYa[cual], b = 1 - Math.exp(-dt * 2.6);
    const vaiven = quieto ? 0 : Math.sin(reloj * .5) * .07;
    camG += (f.giro + vaiven + mano.px * .5 - camG) * b; camC += (f.cabeceo + mano.py * .25 - camC) * b;
    let o = 0;
    for (const q of p) {
      const rapido = Math.min(1, (Math.abs(q.d[0]) + Math.abs(q.d[1]) + Math.abs(q.d[2])) / 14);
      datos.set(q.v, o); datos[o + 8] = q.meta ? .015 + rapido * .3 : .3; datos[o + 9] = q.a / 6.28;
      datos.set(q.adel, o + 10); datos.set(q.uv, o + 14); o += CAMPOS;
    }
    datos.set([0, 0, -6.5, 0, 0, 0, 160, 160, 0, 0], o);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, datos);

    const asp = ancho / alto, c = 2 / 90;
    const proy: M4 = [FOCO / asp, 0, 0, 0, 0, FOCO, 0, 0, -cx, -cy, -(90 + 4) / (90 - 4), -1, 0, 0, -2 * 90 * 4 / (90 - 4), 0];
    const cam = por(proy, por([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -DIST, 1], por(rotX(camC), rotY(camG))));
    const e = 1 / (Math.max(mesaW * .75, mesaH * .75, 8) + 2);
    const luz = por([e, 0, 0, 0, 0, e, 0, 0, 0, 0, -c, 0, 0, 0, 0, 1], por(rotX(.62), rotY(.42)));
    gl.uniformMatrix4fv(U.cam, false, cam); gl.uniformMatrix4fv(U.luz, false, luz); gl.uniform1f(U.t, reloj);

    // Primero lo que ve la luz (sombras), después lo que ve la persona.
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, MAPA, MAPA); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.uniform1i(U.sombra, 1); gl.uniform1i(U.pared, 0); apuntar(0);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, malla.length / 2, N);
    gl.bindTexture(gl.TEXTURE_2D, mapa);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, lienzo.width, lienzo.height);
    gl.clearColor(1, .3333, .2, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1i(U.sombra, 0); gl.drawArraysInstanced(gl.TRIANGLES, 0, malla.length / 2, N);
    gl.uniform1i(U.pared, 1); apuntar(N); gl.drawArraysInstanced(gl.TRIANGLES, 0, malla.length / 2, 1);
  };

  /* ---------- Reloj: solo corre si la portada se ve ---------- */
  let pedido = 0, antes = 0;
  const latir = (ahora: number) => {
    pedido = requestAnimationFrame(latir);
    const dt = Math.min(.05, (ahora - antes) / 1000 || .016); antes = ahora;
    reloj += dt; if (solo || armarEn < Infinity) vuelta += dt * (armarEn < Infinity ? 1.7 : .3);
    if (reloj > armarEn) { armarEn = Infinity; juntar(); }
    if (reloj > seguirEn) ir((cual + 1) % formasYa.length);
    mover(dt / 2); mover(dt / 2); cuadro(dt);
  };
  const andar = (si: boolean) => { cancelAnimationFrame(pedido); if (si && !quieto) { antes = performance.now(); pedido = requestAnimationFrame(latir); } raiz.classList.toggle('dormida', !si); };

  medir();
  botones.forEach((b, i) => b.addEventListener('click', () => { solo = false; ir(i); }));
  pausa.addEventListener('click', () => { solo = !solo; marcar(); seguirEn = solo ? reloj + .2 : Infinity; });
  pausa.hidden = quieto;
  let anchoAntes = innerWidth;
  new ResizeObserver(() => { medir(); if (quieto || innerWidth !== anchoAntes) { anchoAntes = innerWidth; if (armarEn === Infinity) juntar(); if (quieto) { asentar(); } } if (quieto) cuadro(0); }).observe(raiz);
  lienzo.addEventListener('webglcontextlost', () => { andar(false); raiz.classList.add('sin-3d'); });

  if (quieto) { ir(0); }
  else {
    asentar(); marcar(); armarEn = 1.5; seguirEn = DURA + 1; camG = -.9;
    raiz.style.setProperty('--dura', `${DURA + 1}s`);
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; andar(visible && !document.hidden); }).observe(raiz);
    document.addEventListener('visibilitychange', () => andar(visible && !document.hidden));
  }
  raiz.classList.add('lista');
}

const raiz = document.querySelector<HTMLElement>('[data-portada]');
if (raiz) armar(raiz).catch((e) => { console.error(e); raiz.classList.add('sin-3d'); });

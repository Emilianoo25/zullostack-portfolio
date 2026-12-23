import { createRequire } from 'module';import fs from 'fs';import { fileURLToPath } from 'url';
const R=fileURLToPath(new URL('../../',import.meta.url)),{ chromium }=createRequire(R+'package.json')('playwright-core');
const b64=f=>fs.readFileSync(R+'node_modules/'+f).toString('base64');
const arch=fs.readdirSync(R+'node_modules/@fontsource-variable/archivo/files').find(f=>/latin-(wdth|full|standard)-normal/.test(f)&&!/ext/.test(f));
const css=`@font-face{font-family:M;src:url(data:font/woff2;base64,${b64('@fontsource/reenie-beanie/files/reenie-beanie-latin-400-normal.woff2')})}@font-face{font-family:A;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${b64('@fontsource-variable/archivo/files/'+arch)})}*{box-sizing:border-box;margin:0}body{width:1800px;height:1300px;overflow:hidden;position:relative}`;
const W=1800,H=1300,P=138,Y0=236; // renglones cada 138 px
const l=(n,x,t,o={})=>`<span data-l="${o.k||''}" style="position:absolute;left:${x}px;top:${Y0+n*P-(o.s||168)*.80}px;font:${o.s||168}px/1 M;color:${o.c||'#1b2f8a'};white-space:nowrap;transform:rotate(${o.r||0}deg);-webkit-text-stroke:${o.b||3.2}px ${o.c||'#1b2f8a'}">${t}</span>`;
const tacha=(n,x,w)=>`<svg style="position:absolute;left:${x}px;top:${Y0+n*P-78}px;overflow:visible" width="${w}" height="40"><path d="M-8 22 C ${w*.3} 6,${w*.6} 34,${w+10} 12 M-2 34 C ${w*.4} 20,${w*.7} 40,${w+4} 24" fill="none" stroke="#b3261b" stroke-width="7" stroke-linecap="round"/></svg>`;
const sup=l(0,210,'PRECIOS',{s:200,b:5})+`<svg style="position:absolute;left:205px;top:252px" width="430" height="20"><path d="M4 10 C 140 2,280 16,424 6" fill="none" stroke="#1b2f8a" stroke-width="7" stroke-linecap="round"/></svg>`
 +[['Muzzarella','7.900','9.800'],['Fugazzeta','10.400','11.600'],['Napolitana','9.700','11.200'],['Empanadas','8.200','9.000'],['Fainá','2.100','2.600']].map(([a,v,p],i)=>l(1.5+i*1.18,210,a,{r:-.4+i*.2})+l(1.5+i*1.18,930,v,{c:'#1b2f8a'})+tacha(1.5+i*1.18,925,v.length*52)+l(1.5+i*1.18,1300,p,{r:.4,c:'#b3261b',b:4.4})).join('');
const inf=l(0,210,'FIADO',{s:200,b:5})+`<svg style="position:absolute;left:205px;top:252px" width="330" height="20"><path d="M4 8 C 100 14,220 2,324 10" fill="none" stroke="#1b2f8a" stroke-width="7" stroke-linecap="round"/></svg>`
 +l(1.5,210,'Marta',{})+l(1.5,860,'12.000')+l(2.68,210,'Raúl')+l(2.68,860,'8.500')+l(3.86,210,'Nico',{k:'c'})+l(3.86,860,'6.800',{k:'d'})+l(5.3,210,'¿cuánto me deben?',{k:'e',r:-1});
// La pantalla es una captura del sistema de verdad (sección Cuaderno) con los datos de la libreta.
const ui=`<style>body{background:#000}img{display:block;width:1800px;height:1300px;border-radius:22px 22px 8px 8px}</style><img src="data:image/png;base64,${fs.readFileSync(new URL('pantalla.png',import.meta.url)).toString('base64')}">`;
// Teclado en español: [ancho, letra]. Cada tecla lleva su letra en una celda de 10 x 9.
const T=(t,w=1)=>[w,t],fl=(d)=>`<svg width="46" height="46" viewBox="0 0 24 24" fill="#d9d6d0"><path d="${d}"/></svg>`;
const filas=[
 ['esc',...Array.from({length:12},(_,i)=>'F'+(i+1))].map(t=>T(t)).concat([T('',1.5)]),
 [...'º1234567890\'¿'].map(t=>T(t)).concat([T('⌫',1.5)]),
 [T('⇥',1.5),...[...'QWERTYUIOP`+'].map(t=>T(t)),T('ç')],
 [T('⇪',1.75),...[...'ASDFGHJKLÑ´'].map(t=>T(t)),T('⏎',1.75)],
 [T('⇧',2.25),...[...'ZXCVBNM,.-'].map(t=>T(t)),T('⇧',2.25)],
 [T('fn'),T('ctrl'),T('alt'),T('⌘',1.25),T('',5),T('⌘',1.25),T('alt'),T(fl('M15 5v14L6 12z')),T(fl('M5 15h14L12 6z')+fl('M5 9h14l-7 9z')),T(fl('M9 5v14l9-7z'))]];
fs.mkdirSync('tex',{recursive:true});fs.writeFileSync('tex/teclas.json',JSON.stringify(filas.map(f=>f.map(k=>k[0]))));
const letras=`<style>.k{position:absolute;width:180px;height:144px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#d9d6d0;font:560 62px/1 A,'Segoe UI Symbol'}.k.s{font-size:38px}.k svg+svg{margin-top:-6px}</style>`+filas.flat().map((k,i)=>`<div class="k ${/^(esc|F\d+|fn|ctrl|alt)$/.test(k[1])?'s':''}" style="left:${i%10*180}px;top:${Math.floor(i/10)*144}px">${k[1]}</div>`).join('');
const hoja=`<div style="position:absolute;inset:0;background:#f3ecd9"></div>`+Array.from({length:9},(_,i)=>`<div style="position:absolute;left:0;right:0;top:${Y0+(i-0)*P+4}px;height:3.4px;background:#7f9fc4;opacity:.75"></div>`).join('')+`<div style="position:absolute;top:0;bottom:0;left:172px;width:4px;background:#d0594c;opacity:.7"></div>`;
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:W,height:H}});let cajas;
for(const [n,h] of [['hoja',hoja],['tinta_sup',sup],['tinta_inf',inf],['ui',ui],['letras',letras]]){await p.setContent(`<style>${css}</style>${h}`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:`tex/${n}.png`,omitBackground:true});if(n==='tinta_inf')cajas=await p.$$eval('[data-l]:not([data-l=""])',e=>e.map(x=>{const r=x.getBoundingClientRect();return[x.dataset.l,r.left,r.top,r.right,r.bottom]}))}
fs.writeFileSync('tex/cajas.json',JSON.stringify(cajas));console.log(arch,JSON.stringify(cajas));await b.close();

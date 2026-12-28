// Prueba del mensaje que llega por WhatsApp: node scripts/check-pedido.mjs
import assert from 'node:assert/strict';
import { armarPedido } from '../src/scripts/pedido.ts';
const p = 'Hola, quiero mi sistema de {negocio}.';
assert.equal(armarPedido(p, 'Ferretería'), 'Hola, quiero mi sistema de ferretería.');
assert.equal(armarPedido(p, '  Tengo una  casa de repuestos. '), 'Hola, quiero mi sistema de casa de repuestos.');
assert.equal(armarPedido(p, 'Lavadero'), 'Hola, quiero mi sistema de lavadero.');
assert.equal(armarPedido(p, 'bar $& café'), 'Hola, quiero mi sistema de bar $& café.');
assert.equal(armarPedido(p, '   '), '');
console.log('Mensaje del pedido bien.');

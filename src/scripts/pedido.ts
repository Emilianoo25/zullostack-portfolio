/** Completa el mensaje de la oferta con el negocio: "una Ferretería." queda "Hola, quiero mi sistema de ferretería." */
export function armarPedido(plantilla: string, negocio: string) {
  const limpio = negocio.trim().replace(/\s+/g, ' ').replace(/^(tengo\s+)?((una?|mi|el|la)\s+)?/i, '').replace(/[.,;!]+$/, '');
  return limpio && plantilla.replace('{negocio}', () => limpio[0].toLowerCase() + limpio.slice(1));
}

// Los casilleros de Numero.astro. Los puntos son de miles; si alguien escribe decimales (1,5 o 1.5) queda el entero.
export const miles = (n: number) => n.toLocaleString('es-AR');
export const plata = (n: number) => `$\u00a0${miles(n)}`;
export const campo = (id: string) => document.getElementById(id) as HTMLInputElement;
export function leer(id: string) {
  const c = campo(id);
  const n = Number(c.value.replace(/,.*$|\.\d{1,2}$/, '').replace(/\D/g, ''));
  return Math.min(Number(c.dataset.max), Math.max(Number(c.dataset.min), n));
}

/** Avisa cada vez que cambia un número del formulario, escrito o con los botones. */
export function numeros(form: HTMLFormElement, cambio: () => void) {
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', cambio);
  form.addEventListener('focusin', (e) => { if (e.target instanceof HTMLInputElement) e.target.select(); });
  // Mientras escribís no se toca lo que ponés; al salir se acomodan los puntos y los topes.
  form.addEventListener('focusout', (e) => {
    if (e.target instanceof HTMLInputElement) { e.target.value = miles(leer(e.target.id)); cambio(); }
  });
  form.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-mover]');
    if (!b) return;
    const c = campo(b.dataset.en!);
    c.value = miles(Math.max(0, leer(c.id) + Number(b.dataset.mover)));
    c.value = miles(leer(c.id));
    cambio();
  });
}

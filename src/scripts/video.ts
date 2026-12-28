/** Botón de un video que se ve una sola vez: Pausá, Seguí o Repetir. */
export function controlar(video: HTMLVideoElement, control: HTMLButtonElement) {
  const nombrar = () => { control.hidden = false; control.textContent = video.ended ? 'Repetir' : video.paused ? 'Seguí' : 'Pausá'; };
  for (const e of ['play', 'pause', 'ended']) video.addEventListener(e, nombrar);
  control.addEventListener('click', () => { if (video.paused) void video.play(); else video.pause(); });
  return nombrar;
}
export const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

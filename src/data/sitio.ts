// Dirección y contacto, en un solo lugar.
// Cuando estén el dominio y el correo propios, completá los dos null y volvé a publicar: cambia todo el sitio
// (enlaces, metadatos, mapa del sitio, robots y perfil en PDF).
const dominioPropio: string | null = null; // [DATO A COMPLETAR] por ejemplo 'https://zullostack.com.ar'
const correoPropio: string | null = null; // [DATO A COMPLETAR] por ejemplo 'hola@zullostack.com.ar'

export const url = dominioPropio ?? 'https://zullostack.vercel.app';

export const contacto = {
  email: correoPropio ?? 'emipitukino25@outlook.es',
  instagram: 'https://instagram.com/Emiliano__25',
  github: 'https://github.com/Emilianoo25',
  whatsapp: 'https://wa.me/5491166784168',
  telefono: '11 6678-4168',
};

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const escribir = (texto: string) => `${contacto.whatsapp}?text=${encodeURIComponent(texto)}`;

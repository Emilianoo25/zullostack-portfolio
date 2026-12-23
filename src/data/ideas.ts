// Tres ideas de video por rubro para la sección "Qué subirías esta semana". Son consejos, no resultados de clientes.
export type Idea = { dia: string; gancho: string; filma: string; cierra: string };

export const rubros: { id: string; nombre: string; ideas: Idea[] }[] = [
  {
    id: 'comida', nombre: 'Pizzería o comida', ideas: [
      { dia: 'Martes', gancho: 'Así se ve una muzza de verdad.', filma: 'La pizza saliendo del horno y el queso estirándose. Sin hablar, con el ruido del local.', cierra: 'Mandásela al que te debe una pizza.' },
      { dia: 'Jueves', gancho: '¿Fugazzeta con o sin aceituna?', filma: 'Tus manos armándola desde cero, en veinte segundos.', cierra: 'Contestá abajo. La que gana sale con descuento el sábado.' },
      { dia: 'Viernes', gancho: 'Hoy cocinamos hasta las 24.', filma: 'El horno prendido, las cajas apiladas y el precio en pantalla.', cierra: 'Pedí desde el link, sin llamar.' },
    ],
  },
  {
    id: 'ferreteria', nombre: 'Ferretería', ideas: [
      { dia: 'Lunes', gancho: 'No compres este tarugo para durlock.', filma: 'El tarugo malo que se sale y al lado el que aguanta.', cierra: 'Guardalo para cuando cuelgues la tele.' },
      { dia: 'Miércoles', gancho: 'Pierde la canilla y no hace falta plomero.', filma: 'El cambio del cuerito, paso por paso, en menos de un minuto.', cierra: 'Traé el viejo y te doy el que va.' },
      { dia: 'Sábado', gancho: 'Lo que más me pidieron esta semana.', filma: 'Tres productos sobre el mostrador, con su precio.', cierra: 'Escribime y te lo separo.' },
    ],
  },
  {
    id: 'taller', nombre: 'Taller', ideas: [
      { dia: 'Lunes', gancho: 'Me dijeron que este auto no tenía arreglo.', filma: 'El golpe de cerca y un corte directo al trabajo terminado.', cierra: 'Mandame una foto del tuyo.' },
      { dia: 'Miércoles', gancho: 'Si tu auto hace este ruido, frená.', filma: 'El ruido y la pieza gastada en tu mano.', cierra: 'Compartilo con el que anda así.' },
      { dia: 'Viernes', gancho: 'Por qué un presupuesto sale la mitad que otro.', filma: 'Dos repuestos lado a lado, y la diferencia explicada con el dedo.', cierra: 'Pedime el tuyo por escrito.' },
    ],
  },
  {
    id: 'estetica', nombre: 'Peluquería o estética', ideas: [
      { dia: 'Martes', gancho: 'Vino con miedo a cortarse.', filma: 'El antes de espaldas, dos cortes y la cara al verse. Con permiso del cliente.', cierra: 'Mandáselo a la que lo viene pensando.' },
      { dia: 'Jueves', gancho: 'Lo que le hacés al pelo todas las noches.', filma: 'El error y cómo se hace bien, en el lavatorio.', cierra: 'Guardalo para hoy a la noche.' },
      { dia: 'Sábado', gancho: 'Me quedan dos turnos.', filma: 'El sillón vacío y los horarios escritos en pantalla.', cierra: 'Reservá desde el link.' },
    ],
  },
  {
    id: 'ropa', nombre: 'Ropa o regalos', ideas: [
      { dia: 'Lunes', gancho: 'Abrimos el bolso que llegó hoy.', filma: 'Las prendas saliendo de a una, con el talle y el precio.', cierra: 'Escribime el número de la que querés.' },
      { dia: 'Miércoles', gancho: 'Un jean, tres salidas.', filma: 'La misma prenda con tres combinaciones y corte rápido.', cierra: '¿Cuál usás vos? Contame abajo.' },
      { dia: 'Viernes', gancho: 'Regalo de último momento, resuelto.', filma: 'Cómo lo envolvés, con las manos y el ruido del papel.', cierra: 'Lo retirás hoy, ya envuelto.' },
    ],
  },
];

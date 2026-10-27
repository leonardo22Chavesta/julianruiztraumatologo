// Contenido de /artroscopia. Copy original de julianruiztraumatologo.com/artroscopia.

const IMG = '/images/julianruiztraumatologo/imagenes';
const ART = '/images/julianruiztraumatologo/artroscopia';

export const page = {
  title: '¿Te dijeron que necesitas artroscopia? ✦ Dr. Julián Ruiz Lima',
  description:
    'El Dr. Julián Ruiz ✦ miembro AANA ✦ te da un plan claro antes, durante y después. Cita al mismo día en Lima.',
  path: '/artroscopia',
};

export const hero = {
  image: `${IMG}/Diseno-sin-titulo-19.webp`,
  imageAlt: 'El Dr. Julián Ruiz, cirujano ortopédico especialista en artroscopia en Lima, examinando la rodilla de un paciente',
  imageWidth: 600,
  imageHeight: 400,
  spot: `${ART}/logo-spot.webp`,
};

export const review = {
  quote:
    'Me operé la pierna derecha con doble fractura en tibia y peroné. Él Dr. Julian estuvo disponible en todo momento, con una actitud de calma. No es solo un cirujano excelente, es una cara amiga de confianza que hizo todo más llevadero.',
  name: 'Andrea Piazzon',
  avatar: `${ART}/unnamed-6.webp`,
};

export const testimonials = [
  {
    title: 'Ligamento cruzado y meniscos rotos. Pensé que jamás volvería a entrenar.',
    quote:
      'Ligamento cruzado y meniscos rotos. Como practicante de artes marciales, pensé que jamás volvería a entrenar. El Dr. Ruiz no solo me operó, me devolvió mi vida. Hoy me siento nueva, segura y completamente recuperada. ¡Gracias de todo corazón! 🙏🏻',
    name: 'Yuneisy Duben',
    avatar: `${IMG}/Captura-de-pantalla-2026-04-16-104149.webp`,
    photo: `${IMG}/Jasmine-Escobedo.webp`,
    photoAlt: 'Rodillas vendadas tras una artroscopia de ligamento cruzado y meniscos',
  },
  {
    title: 'Mi mamá se fracturó el tobillo. En momentos así, encontrar al Dr. Ruiz no tuvo precio.',
    quote:
      'Viajamos a Perú y mi mamá se accidentó. Un tobillo fracturado. Encontramos al Dr. Ruiz y nos atendió como familia. Explicó todo con calma. En momentos difíciles, encontrar a alguien así no tiene precio. ¡1000/10 recomendado!',
    name: 'Jasmine Escobedo',
    avatar: `${IMG}/unnamed-2.webp`,
    photo: `${IMG}/Diseno-sin-titulo-11.webp`,
    photoAlt: 'El Dr. Julián Ruiz junto a su paciente tras la cirugía de tobillo',
  },
  {
    title: 'Meses después del tratamiento, camino y hago mi vida con total normalidad.',
    quote:
      'El doctor es muy minucioso y exigente con el cumplimiento de las indicaciones, y eso marca la diferencia. Después de meses de tratamiento y rehabilitación, me encuentro muy bien. Camino sin problema. Un médico que sabe lo que hace y te lleva al resultado.',
    name: 'Kike',
    avatar: `${ART}/unnamed-7-1.webp`,
    photo: `${ART}/Jasmine-Escobedo-1.webp`,
    photoAlt: 'Rodilla con férula durante la recuperación de una artroscopia',
  },
];

export const services = [
  { title: 'Artroscopia de rodilla', sub: '', img: `${ART}/4.webp`, alt: 'Paciente con dolor de rodilla, candidata a artroscopia de rodilla' },
  { title: 'Artroscopia de hombro', sub: '', img: `${ART}/3.webp`, alt: 'Evaluación de hombro para artroscopia de hombro' },
  { title: 'Artroscopia de cadera', sub: '', img: `${ART}/2.webp`, alt: 'Paciente con dolor de cadera y zona lumbar' },
  { title: 'Artroscopia de tobillo', sub: '', img: `${ART}/1.webp`, alt: 'Persona sujetando su tobillo lesionado' },
  { title: 'Cirugía de ligamento cruzado anterior y posterior', sub: '', img: `${ART}/5.webp`, alt: 'Ilustración de la articulación de la rodilla y sus ligamentos' },
  { title: 'Operación de Menisco', sub: '', img: `${ART}/6.webp`, alt: 'Dolor en la rodilla por lesión de menisco' },
];

export const recovery = [
  { label: 'Menisco', text: 'actividad ligera en 2 a 4 semanas' },
  { label: 'Ligamento cruzado anterior', text: 'retorno deportivo entre 6 y 9 meses' },
  { label: 'Manguito rotador', text: 'actividad normal entre 3 y 6 meses' },
  { label: 'Tobillo', text: 'carga completa entre 2 y 6 semanas' },
];

export const avatars = [`${ART}/unnamed-2-2.webp`, `${ART}/avatar-3.webp`, `${ART}/unnamed-3.webp`];

export const locationPerks = [
  'Agenda tu cita en 24 horas',
  'Tomamos el tiempo que sea necesario',
  'Te damos un plan para tu recuperación',
  'Estamos disponibles en caso de emergencias',
];

export const faqs = [
  {
    q: '¿Necesito una resonancia magnética antes de la consulta?',
    a: 'Si tienes una resonancia reciente, tráela. Si no, no hay problema: el Dr. Ruiz evaluará tu caso y te indicará qué estudios necesitas y dónde realizarlos.',
  },
  {
    q: '¿Por qué hay tanta diferencia de precios en artroscopia en Lima?',
    a: 'Porque no todas incluyen lo mismo, no todos los cirujanos tienen la misma experiencia y no todas las clínicas tienen el mismo estándar. Lo que sí es igual en todos los casos es el costo de una artroscopia mal hecha: una segunda cirugía, meses adicionales de recuperación y dolor que no cede porque la reparación fue incompleta. Desde tu primera consulta con el Dr. Ruiz conoces el costo total del proceso.',
  },
  {
    q: '¿Cómo sé si realmente necesito artroscopia o puedo tratarme sin cirugía?',
    a: 'Esa es exactamente la pregunta que respondemos en la consulta. No todas las lesiones requieren cirugía y el Dr. Ruiz te presenta todas las opciones disponibles para tu caso, con las ventajas y consecuencias de cada una. La decisión es tuya, con información completa.',
  },
  {
    q: '¿Cuánto tiempo tarda el procedimiento artroscópico?',
    a: 'Depende de la complejidad de la lesión. Una artroscopia de menisco simple puede durar entre 45 minutos y una hora. Una reconstrucción de ligamento cruzado entre hora y media y dos horas. En tu evaluación preoperatoria te damos el tiempo estimado específico para tu caso.',
  },
  {
    q: '¿Puedo trabajar mientras me recupero?',
    a: 'Depende de tu trabajo y de tu procedimiento. Si trabajas en oficina, en muchos casos puedes retomar en días o semanas. Si tu trabajo implica esfuerzo físico, el retorno es más gradual. En tu consulta te damos el protocolo específico para tu situación.',
  },
];

// Contenido de la landing. Copy original de julianruiztraumatologo.com.

const IMG = '/images/julianruiztraumatologo/imagenes';
const VIDEO = '/images/julianruiztraumatologo/videos';

// Mensaje que llega por WhatsApp desde todos los botones de agendar y el icono flotante
export const waMessage = 'Hola 👋, vi su página y me gustaría agendar una cita para poder recuperarme.';
const waHref = `https://wa.me/51987597202?text=${encodeURIComponent(waMessage)}`;

export const site = {
  name: 'Dr. Julián Ruiz',
  title: 'Julián Ruiz ✦ Traumatólogo Deportivo e Infantil en Lima',
  description:
    'Traumatólogo deportivo e infantil en Lima ✦ Diagnóstico preciso, plan claro y más de 2,800 pacientes recuperados. Cita al mismo día. Pueblo Libre.',
  gtmId: 'GTM-T7GV3DR9',
  whatsapp: waHref,
  phone: '987 597 202',
  phoneHref: 'tel:+51987597202',
  address: 'Av. Brasil 2730, Pueblo Libre 07001',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Av.+Brasil+2730,+Pueblo+Libre,+Lima',
  hours: 'Lunes a Sábado disponible en emergencias 24hrs',
  cta: 'Deseo agendar mi consulta',
};

export const media = {
  logo: `${IMG}/logo-480.webp`,
  favicon: `${IMG}/cropped-cropped-favicon-julian-270x270.png`,
  faviconSmall: `${IMG}/favicon-96.webp`,
  vsl: `${VIDEO}/05062-1.mp4`,
  vslPoster: `${IMG}/video-poster.webp`,
  heroIcon: `${IMG}/asistencia-medica-64.webp`,
  doctorEllis: `${IMG}/Dr-Julian-Anicama-Traumatologo-Internacional.webp`,
  otaCertificate: `${IMG}/imgi_8_miembro-ota-864x667-1.webp`,
  surgery: `${IMG}/Airbrush-IMAGE-ENHANCER-1776346149418-1776346149418.webp`,
  clinic: `${IMG}/unnamed-8-1-640.webp`,
  mom: `${IMG}/unnamed-1.webp`,
  handshake: `${IMG}/Diseno-sin-titulo-24.webp`,
  google: `${IMG}/logo-google-96.webp`,
  avatars: [`${IMG}/unnamed-8-2-1.webp`, `${IMG}/unnamed-9-1.webp`, `${IMG}/unnamed-10.webp`],
};

export const heroChecks = ['Cita al mismo día', 'Sin tiempo de espera', 'Disponible en emergencias.'];

export const stats = [
  { from: 2892, value: 2980, prefix: '+', label: 'Pacientes Recuperados' },
  { from: 10, value: 15, prefix: '+', label: 'Años cambiando vidas' },
];

export const featuredReview = {
  quote:
    'Excelente atención. Busque una tercera opinión después de consultar a varios médicos, hasta que el doctor Julián me resolvió las distintas dudas que tenía.',
  name: 'Jacqueline Nays Tovar',
  avatar: `${IMG}/unnamed-5-1.webp`,
};

export const associations = [
  { src: `${IMG}/Diseno-sin-titulo.webp`, alt: 'AANA – Arthroscopy Association of North America' },
  { src: `${IMG}/Diseno-sin-titulo-1.webp`, alt: 'OTA – Orthopaedic Trauma Association' },
  { src: `${IMG}/Diseno-sin-titulo-3.webp`, alt: 'AAOS – American Academy of Orthopaedic Surgeons' },
  { src: `${IMG}/Diseno-sin-titulo-2.webp`, alt: 'AO Trauma' },
];

export const testimonials = [
  {
    title: 'Fue difícil para mi niña. El Dr. Ruiz nos dio paz en cada paso.',
    quote:
      'Mi Niña pasó una cirugía y un proceso tedioso pero tuvimos al Traumatólogo Ruiz quien es muy profesional para darnos toda las respuestas a nuestras inquietudes. Es un ser humano que sabe llegar al corazón de los niños.👶🏻 Saludos y cariños de Romina.😍🥰',
    name: 'Cynthia Gurmendi',
    avatar: `${IMG}/unnamed-4-1.webp`,
    photo: `${IMG}/Diseno-sin-titulo-12.webp`,
    photoAlt: 'El Dr. Julián Ruiz junto a una paciente pediátrica en consulta',
  },
  {
    title: 'Mi mamá se fracturó el tobillo. En momentos así, encontrar al Dr. Ruiz no tuvo precio.',
    quote:
      'Viajamos a Perú y mi mamá se accidentó. Un tobillo fracturado. Encontramos al Ortopedista Ruiz y nos atendió como familia. Explicó todo con calma. En momentos difíciles, encontrar a alguien así no tiene precio. ¡1000/10 recomendado!',
    name: 'Jasmine Escobedo',
    avatar: `${IMG}/unnamed-2.webp`,
    photo: `${IMG}/Diseno-sin-titulo-11.webp`,
    photoAlt: 'El Dr. Julián Ruiz junto a su paciente tras la cirugía de tobillo',
  },
  {
    title: 'Ligamento cruzado y meniscos rotos. Pensé que jamás volvería a entrenar.',
    quote:
      'Ligamento cruzado y meniscos rotos. Como practicante de artes marciales, pensé que jamás volvería a entrenar. El Traumatólogo Ruiz no solo me operó, me devolvió mi vida. Hoy me siento nueva, segura y completamente recuperada. ¡Gracias de todo corazón! 🙏🏻',
    name: 'Yuneisy Duben',
    avatar: `${IMG}/Captura-de-pantalla-2026-04-16-104149.webp`,
    photo: `${IMG}/Jasmine-Escobedo.webp`,
    photoAlt: 'Rodillas vendadas tras cirugía de ligamento cruzado',
  },
];

export const services = [
  { title: 'Ortopedista Infantil', sub: 'Traumatólogo Pediatra', img: `${IMG}/unnamed.webp`, alt: 'El Dr. Julián Ruiz, ortopedista infantil, junto a una niña en consulta' },
  { title: 'Traumatología Deportiva', sub: 'Especialista en huesos, articulaciones, etc', img: `${IMG}/pexels-cristian-camilo-estrada-2152272341-35844187.webp`, alt: 'Corredor en plena competencia, traumatología deportiva' },
  { title: 'Traumatología Adultos Mayores', sub: '', img: `${IMG}/unnamed-1.webp`, alt: 'El Dr. Julián Ruiz junto a una paciente adulta mayor' },
  { title: 'Artroscopia', sub: '', img: `${IMG}/Captura-de-pantalla-2026-05-06-070746.webp`, alt: 'El Dr. Julián Ruiz en sala de operaciones antes de una artroscopia' },
];

export const specialties = [
  'Especialista en rodilla',
  'Especialista en cadera',
  'Especialista en muñecas',
  'Especialista en hombros',
  'Especialista en columna',
  'Entre otras más.',
];

export const steps = [
  {
    title: 'Agenda tu cita y recibe una evaluación inicial completa',
    text: 'Te evalúa en profundidad, <strong>identifica la causa real de tu dolor</strong> y te explica exactamente qué está pasando en tu cuerpo.',
    img: `${IMG}/Diseno-sin-titulo-18.webp`,
    alt: 'El Dr. Julián Ruiz explicando una radiografía',
  },
  {
    title: 'Realizamos examen físico a tu medida 1 a 1',
    text: 'Te pediremos imágenes de ser necesario para un <strong>mejor diagnóstico.</strong>',
    img: `${IMG}/Diseno-sin-titulo-19.webp`,
    alt: 'El Dr. Julián Ruiz realizando un examen físico',
  },
  {
    title: 'Armamos tu plan personalizado y resolvemos tus dudas',
    text: 'Resolvemos tus dudas, y armamos un <strong>plan claro</strong> de lo que necesitas para que <strong>vuelvas a estar como antes.</strong>',
    img: `${IMG}/Diseno-sin-titulo-24.webp`,
    alt: 'El Dr. Julián Ruiz despidiendo a un paciente recuperado',
  },
];

export const locationPerks = [
  'Traumatología disponible 24 horas',
  'Tomamos el tiempo que sea necesario',
  'Te damos un plan para tu recuperación',
  'Estamos disponibles en caso de emergencias',
];

export const faqs = [
  {
    q: '¿Necesito traer exámenes previos?',
    a: 'No es obligatorio, pero si tienes radiografías, resonancias o informes anteriores, tráelos. Los revisamos en la misma consulta y te damos una evaluación directa sobre lo que muestran.',
  },
  {
    q: '¿Atiende a niños de cualquier edad?',
    a: 'Sí. Desde bebés con displasia de cadera hasta adolescentes con lesiones deportivas o deformidades óseas.',
  },
  {
    q: '¿Qué pasa si me dijeron que necesito cirugía pero tengo miedo?',
    a: 'Es completamente normal. En la consulta el Dr. Ruiz te explica exactamente en qué consiste el procedimiento, qué riesgos existen, cuánto tiempo implica la recuperación y qué pasa si decides no operarte. Tú decides con información completa, no con miedo.',
  },
  {
    q: '¿Cuánto cuesta la consulta en su clínica traumatológica?',
    a: 'Contáctanos directamente para confirmar disponibilidad y precio actualizado. Si tu caso requiere estudios adicionales o cirugía, te orientamos sobre los costos totales en la misma consulta.',
  },
  {
    q: '¿El médico Ortopedista atiende emergencias o solo consultas programadas?',
    a: 'Principalmente consultas programadas, pero si tienes una situación urgente escríbenos y evaluamos tu caso.',
  },
];

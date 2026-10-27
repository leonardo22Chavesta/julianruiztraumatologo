// Contenido de /julian-ruiz-anicama-trayectoria-y-experiencia. Fuente: CV resumido (junio 2026).

export const page = {
  title: 'Julián Ruiz Anicama trayectoria y experiencia - Traumatólogo en Lima',
  description:
    'Trayectoria del Dr. Julián Ruiz Anicama, cirujano ortopedista y traumatólogo en Lima (CMP 58444 / RNE 29969): formación en Estados Unidos y miembro de AAOS, OTA y AANA.',
  path: '/julian-ruiz-anicama-trayectoria-y-experiencia/',
};

export const portrait = '/images/julianruiztraumatologo/artroscopia/unnamed-9-2.webp';

export const cvPdf = '/docs/CV-Julian-Ruiz-Anicama.pdf';

export const profile = [
  'Dr. Julián Ruiz Anicama',
  'Especialidad: Cirugía Ortopedia y Traumatología',
  'CMP 58444 / RNE 29969',
];

interface CvItem {
  title: string;
  text?: string;
  details?: string[];
  href?: string;
}

export const cv: { title: string; icon: 'study' | 'work' | 'group' | 'award'; timeline?: boolean; items: CvItem[] }[] = [
  {
    title: 'Estudios',
    icon: 'study',
    timeline: true,
    items: [
      { title: 'Universidad Ricardo Palma' },
      { title: 'Universidad San Martín de Porres' },
      {
        title: 'Hospital for Special Surgery – New York – USA',
        details: ['Unidad de ortopedia y medicina deportiva', 'Pasantía Enero a Abril 2016'],
      },
      {
        title: 'Washington University in St. Louis – Children’s Hospital – St. Louis – USA',
        details: ['Unidad de Ortopedia infantil', 'Pasantía Mayo a Agosto 2022'],
      },
      {
        title: 'Scottish Rite for Children Orthopedic and Sports Medicine Center – Dallas, TX – USA',
        details: ['Unidad de Ortopedia infantil deportiva', 'Pasantía Agosto a Noviembre 2024'],
      },
    ],
  },
  {
    title: 'Experiencia Profesional',
    icon: 'work',
    timeline: true,
    items: [
      {
        title: 'Instituto Nacional de Salud del Niño – San Borja',
        text: 'Médico Traumatólogo principal – coordinador subunidad de traumatología deportiva infantil y artroscopia infantil',
      },
      {
        title: 'Hospital Guillermo Kaelin de la Fuente – EsSalud',
        text: 'Médico Traumatólogo principal (hasta el 2019)',
      },
      { title: 'Clínica Good Hope – Lima, Perú', text: 'Médico Traumatólogo staff (hasta el 2021)' },
      { title: 'Clínica Javier Prado – Lima, Perú', text: 'Médico Traumatólogo Staff (hasta 2019)' },
      {
        title: 'Clínica Santa Martha del Sur – complejo San Pablo',
        text: 'Médico Traumatólogo Staff (hasta el 2018)',
      },
      {
        title: 'Hospital Nacional Arzobispo Loayza',
        text: 'Residencia especialidad ortopedia y traumatología',
      },
    ],
  },
  {
    title: 'Asociaciones profesionales',
    icon: 'group',
    items: [
      {
        title: 'American Academy of Orthopaedic Surgeons (AAOS)',
        text: 'Miembro activo internacional',
        href: 'https://www.aaos.org',
      },
      {
        title: 'Orthopaedic Trauma Association (OTA)',
        text: 'Miembro internacional activo – faculty internacional',
        href: 'https://www.ota.org',
      },
      {
        title: 'Arthroscopy Association of North America (AANA)',
        text: 'Miembro internacional activo',
        href: 'https://www.aana.org',
      },
      {
        title: 'Sociedad Peruana de Ortopedia y Traumatología (SPOT)',
        text: 'Miembro asociado',
        href: 'https://www.spotrauma.org',
      },
      { title: 'Colegio Médico del Perú', text: 'Colegiado activo recertificado', href: 'https://www.cmp.org.pe' },
    ],
  },
  {
    title: 'Reconocimientos',
    icon: 'award',
    items: [
      {
        title: 'Traumatología deportiva infantil',
        text: 'American Orthopaedic Society for Sports Medicine',
        href: 'https://www.sportsmed.org',
      },
      { title: 'Faculty instructor', text: 'Cursos nacionales e internacionales (AO y OTA)' },
      { title: 'Participante activo', text: 'Cursos subespecialidad en traumatología infantil y deportiva' },
    ],
  },
];

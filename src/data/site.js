
// ======================================================
// CONFIGURACIÓN GENERAL DEL NEGOCIO ESCAPE 1
// ======================================================

// Dominio principal del sitio, sin barra final.
export const SITE_URL = 'https://tallerescape1.com';

// ======================================================
// CONTACTO
// ======================================================

export const WHATSAPP_NUMBER = '5493815452531';

export const DISPLAY_PHONE = '+54 9 381 545-2531';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const PHONE_URL = `tel:+${WHATSAPP_NUMBER}`;

// ======================================================
// UBICACIÓN DEL TALLER
// ======================================================

export const ADDRESS = 'Santiago del Estero 3593';

export const POSTAL_CODE = 'T4000DXS';

export const CITY = 'San Miguel de Tucumán';

export const MAPS_URL =
  'https://www.google.com/maps?q=escape1+San+Miguel+de+Tucum%C3%A1n';

// Perfil de Empresa de Google
export const GOOGLE_PROFILE_URL =
  'https://maps.google.com/?cid=816588305794621978';

// Coordenadas geográficas del establecimiento
export const GEO = {
  lat: -26.8145475,
  lng: -65.2492695,
};

// ======================================================
// HORARIOS
// ======================================================

export const HOURS = {
  days: 'Lunes a sábado',

  schemaDays: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ],

  open: '9:00',
  close: '19:00',
};

// ======================================================
// REDES SOCIALES
// ======================================================

export const SOCIALS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@escape1_2025',
    url: 'https://www.instagram.com/escape1_2025',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@escape_1_',
    url: 'https://www.tiktok.com/@escape_1_',
  },
];

// ======================================================
// MEDIOS DE PAGO
// ======================================================

export const PAYMENT_METHODS = [
  'Efectivo',
  'Transferencia',
  'Tarjeta de crédito',
  'Tarjeta de débito',
];

/**
 * Centralized company contact data for Luxury & Sport Cars Service Armenia.
 * Note: File name `date.js` follows the strict project architecture specification.
 */

export const companyData = {
  brandName: 'Luxury & Sport Cars Service Armenia',
  shortName: 'LS Service Armenia',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://lsservice.am',
  foundedYear: 2016,
  city: {
    am: 'Երևան, Հայաստան',
    ru: 'Ереван, Армения',
    en: 'Yerevan, Armenia',
  },
  address: {
    am: 'ք. Երևան, Թբիլիսյան խճուղի, 25/18',
    ru: 'г. Ереван, ш. Тбилисян, 25/18)',
    en: 'Yerevan, Tbilisyan Hwy, 25/18',
  },
  phones: [
    {
      id: 'main',
      label: {
        am: 'Շահեն',
        ru: 'Шахен',
        en: 'Shahen',
      },
      display: '+374 94 60 63 64',
      raw: '+37494606364',
      isPrimary: true,
    },
    {
      id: 'secondary',
      label: {
        am: 'Վաչագան',
        ru: 'Вачаган',
        en: 'Vachagan',
      },
      display: '+374 55 42 40 26',
      raw: '+37455424026',
      isPrimary: false,
    },
  ],
  socials: [
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@luxurysportevcars',
      url: 'https://www.instagram.com/luxurysportevcars',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: 'Luxury Sport EV Cars',
      url: 'https://www.facebook.com/share/1UqK56Voen',
    },
    {
      id: 'telegram',
      name: 'Telegram',
      handle: '+374 94 60 63 64',
      url: 'https://t.me/+37494606364',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      handle: '+374 94 60 63 64',
      url: 'https://wa.me/+37494606364',
    },
    {
      id: 'viber',
      name: 'Viber',
      handle: '+374 94 60 63 64',
      url: 'https://viber.click/+37494606364',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: '@shahen-sg',
      url: 'https://www.youtube.com/@shahen-sg',
    },
  ],
  rating: {
    value: 5.0,
    count: 26,
    url: 'https://yandex.com/maps/org/97937591025/',
  },
  workingHours: [
    {
      id: 'weekdays',
      days: {
        am: 'Երկուշաբթի — Ուրբաթ',
        ru: 'Понедельник — Пятница',
        en: 'Monday — Friday',
      },
      hours: '10:00 — 19:00',
    },
  ],
  coordinates: {
    lat: 40.235195,
    lng: 44.550078,
    mapUrl: 'https://yandex.com/maps/org/97937591025/',
    routeUrl: 'https://yandex.com/maps/?rtext=~40.235195%2C44.550078&rtt=auto',
  },
};

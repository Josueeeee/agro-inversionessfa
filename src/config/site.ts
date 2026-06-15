export const site = {
  name: 'Agro Inversiones SFA',
  legalName: 'Agro Inversiones SFA',
  shortDescription: 'Empresa multisectorial hondureña: agro, ganadería, construcción, transporte, combustibles, bienes raíces, comercio y servicios funerarios.',
  longDescription:
    'Agro Inversiones SFA (San Francisco de Asís) es una empresa multisectorial con sede en San Francisco del Valle, Ocotepeque, Honduras. Productos, maquinaria y servicios de calidad bajo una sola marca.',
  url: 'https://agro-inversionessfa.org',
  email: 'administracion@agro-inversionessfa.org',
  // TODO: reemplazar con número real (formato internacional sin "+", sin espacios)
  whatsapp: '50400000000',
  whatsappDisplay: '+504 0000-0000',
  address: {
    locality: 'San Francisco del Valle',
    region: 'Ocotepeque',
    country: 'Honduras',
    countryCode: 'HN',
    lat: 14.45,
    lng: -89.1167,
  },
  hours: 'Mo-Sa 07:00-17:00',
  hoursDisplay: 'Lunes a Sábado · 7:00 a 17:00 hrs',
  founded: 2020,
  logo: '/logo.png',
  ogImage: '/og-image.jpg',
  sameAs: [
    // TODO: agregar URLs reales cuando existan
    // 'https://www.facebook.com/agroinversionessfa',
    // 'https://www.instagram.com/agroinversionessfa',
  ],
} as const;

export const whatsappLink = (msg = 'Hola, quisiera información sobre sus servicios.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

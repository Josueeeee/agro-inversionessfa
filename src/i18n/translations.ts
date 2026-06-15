export type Lang = 'es' | 'en';

export const languages: Record<Lang, { label: string; flag: string }> = {
  es: { label: 'ES', flag: 'es' },
  en: { label: 'EN', flag: 'en' },
};

export const dict = {
  es: {
    nav: {
      lineas: 'Líneas',
      manifiesto: 'Manifiesto',
      emblema: 'Emblema 3D',
      galeria: 'Galería',
      faq: 'Preguntas',
      contacto: 'Contacto',
      cotizar: 'Cotizar',
      menuOpen: 'Abrir menú',
    },
    hero: {
      eyebrow: 'San Francisco del Valle · Ocotepeque',
      title1: 'Del campo',
      title2: 'a tu mesa,',
      title3: 'de tu obra',
      title4: 'a tu hogar.',
      intro:
        'Una empresa hondureña, doce líneas de negocio, una sola promesa: <em class="font-serif text-sun-300">productos, maquinaria y servicios de calidad</em> al alcance de toda la región occidental.',
      ctaPrimary: 'Explorar líneas de negocio',
      ctaSecondary: 'Solicitar cotización',
      stat1Label: 'Líneas',
      stat2Label: 'Origen',
      stat2Sub: 'hondureño',
      stat3Label: 'Inspiración',
      stat3Sub: 'San Francisco de Asís',
      scroll: 'Desplázate',
    },
    categorias: {
      eyebrow: 'Líneas de negocio',
      titleA: 'Seis frentes.',
      titleB: 'Un solo compromiso.',
      intro:
        'Cada categoría representa años de experiencia en su rubro. Productores, constructores, transportistas, comerciantes y familias de la región confían en nosotros porque entendemos su realidad — la del campo hondureño, la de la obra y la del comercio local.',
      verMas: (n: number) => `Ver ${n} servicios`,
    },
    medallion: {
      eyebrow: 'Emblema en 3D',
      titleA: 'Toca el logo.',
      titleB: 'Hazlo girar.',
      intro:
        'Arrastra para rotar. Cada elemento del emblema — la montaña, el granero, el caballo, la excavadora — representa una de nuestras líneas de negocio.',
      hint: 'Arrastra para rotar · Suelta para reanudar',
    },
    nosotros: {
      eyebrow: 'Manifiesto',
      titleA: 'Una empresa',
      titleB: 'con raíces hondas',
      titleC: 'y muchas ramas.',
      caption: '"La tierra paga lo que se le da. Por eso le damos todo."',
      captionTag: 'Fotografía · Cosecha 2026',
      seat: 'Sede',
      seatVal: 'San Francisco<br />del Valle',
      dept: 'Departamento',
      deptVal: 'Ocotepeque,<br />Honduras',
      p1Html:
        '<span class="font-serif text-3xl text-clay-700 float-left mr-2 leading-none">A</span>gro Inversiones <strong>SFA</strong> — nombre que honra a <em>San Francisco de Asís</em> — nació para resolver algo simple y a la vez enorme: que las familias y empresas de San Francisco del Valle no tuvieran que viajar lejos para conseguir lo que necesitan.',
      p2Html:
        'Hoy somos seis líneas de negocio bajo una misma marca. Desde el grano de café que cosechamos en la mañana hasta los materiales con los que se construye una casa por la tarde — todo pasa por las mismas manos, los mismos valores, la misma palabra.',
      principios: [
        {
          n: '01',
          titulo: 'Honrar la tierra',
          texto:
            'Trabajamos con respeto por los ciclos del campo, por quienes lo cultivan y por las comunidades que de él dependen.',
        },
        {
          n: '02',
          titulo: 'Cumplir la palabra',
          texto:
            'Una cotización entregada es un compromiso firmado. Plazos reales, precios honestos, productos como se prometieron.',
        },
        {
          n: '03',
          titulo: 'Servir donde estamos',
          texto:
            'Ocotepeque no es una sucursal: es nuestro hogar. Reinvertimos lo que ganamos en quienes nos rodean.',
        },
        {
          n: '04',
          titulo: 'Hacerlo todo bien',
          texto:
            'Del primer ladrillo de una vivienda al último quintal de café: calidad sin atajos.',
        },
      ],
    },
    timeline: {
      eyebrow: 'Trayectoria',
      titleA: 'De una semilla',
      titleB: 'a seis líneas.',
      items: [
        {
          year: '2020',
          title: 'Fundación',
          text: 'Agro Inversiones SFA inicia con la comercialización de granos básicos y ganado en Ocotepeque.',
        },
        {
          year: '2022',
          title: 'Expansión agropecuaria',
          text: 'Incorporamos café, lácteos, vegetales y apicultura. Llegan los primeros viveros.',
        },
        {
          year: '2023',
          title: 'Construcción y maquinaria',
          text: 'Comienza la línea de materiales, ferretería, topografía y servicios de maquinaria pesada.',
        },
        {
          year: '2024',
          title: 'Transporte y combustibles',
          text: 'Apertura de la flota de transporte propio, derivados del petróleo y servicios de ambulancia privada.',
        },
        {
          year: '2025',
          title: 'Bienes raíces y comercio',
          text: 'Lotificaciones, viviendas a la medida y comercio general bajo una sola marca.',
        },
        {
          year: '2026',
          title: 'Seis líneas, un valle',
          text: 'Una empresa multisectorial al servicio de toda la región occidental de Honduras.',
        },
      ],
    },
    galeria: {
      eyebrow: 'Galería',
      titleA: 'Detrás del logo,',
      titleB: 'vida real.',
      intro:
        'Cada elemento del emblema — la montaña, el granero, el caballo, el río, la excavadora — es algo que vivimos y trabajamos a diario en Ocotepeque.',
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      titleA: '¿Tiene una duda?',
      titleB: 'Aquí responde.',
      items: [
        {
          q: '¿Hacen envíos fuera de Ocotepeque?',
          a: 'Sí. Coordinamos entregas a todo el occidente hondureño según el rubro. Para productos de gran volumen o construcción, calculamos el flete dentro de la cotización.',
        },
        {
          q: '¿Puedo pagar al crédito?',
          a: 'Para bienes raíces (lotes y viviendas) ofrecemos planes de crédito y contado. Otros rubros se gestionan caso por caso — escríbanos para acordar plazos.',
        },
        {
          q: '¿Cómo solicito una cotización?',
          a: 'Tres vías: WhatsApp (más rápido), correo a administracion@agro-inversionessfa.org, o el formulario al final de esta página.',
        },
        {
          q: '¿Atienden los fines de semana?',
          a: 'Sábado abrimos en horario normal. Domingo solo por emergencias funerarias o de ambulancia.',
        },
        {
          q: '¿Trabajan con empresas o solo con familias?',
          a: 'Ambos. Tenemos clientes domiciliarios, productores agropecuarios, constructores, comercios y empresas que requieren entregas recurrentes.',
        },
      ],
    },
    contacto: {
      eyebrow: 'Conversemos',
      titleA: '¿Necesita algo',
      titleB: 'para mañana?',
      titleC: 'Hablemos hoy.',
      intro:
        'Una cotización, una entrega urgente, una consulta sobre cualquiera de nuestras líneas. Estamos a un correo de distancia.',
      mailLabel: 'Correo',
      waLabel: 'WhatsApp',
      locLabel: 'Ubicación',
      hoursLabel: 'Horario',
      coordsLabel: 'Coordenadas',
      formTag: 'Formulario seguro',
      formTitle: 'Cuéntenos qué necesita.',
      name: 'Nombre completo',
      phone: 'Teléfono / WhatsApp',
      email: 'Correo electrónico',
      category: '¿Sobre qué línea?',
      message: 'Mensaje',
      submit: 'Enviar mensaje',
      formHint: 'Abre su cliente de correo predeterminado con el mensaje listo para enviar.',
      categories: [
        'Agropecuario & Ganadería',
        'Alimentos & Abarrotería',
        'Construcción & Infraestructura',
        'Bienes Raíces',
        'Transporte & Combustibles',
        'Comercio General',
        'Consulta general',
      ],
    },
    footer: {
      lineasLabel: 'Líneas',
      contactoLabel: 'Contacto',
      tagline: 'Empresa hondureña dedicada al campo, al comercio, a la construcción y al servicio. Producto bien hecho, palabra cumplida.',
      copyright: 'Todos los derechos reservados',
      madeIn: 'Hecho en Honduras',
      hours: 'Lun a Sáb · 7:00 — 17:00',
    },
    wa: {
      tooltip: '¿Hablamos por WhatsApp?',
      label: 'Contactar por WhatsApp',
      msg: 'Hola, quisiera más información sobre Agro Inversiones SFA.',
    },
  },
  en: {
    nav: {
      lineas: 'Lines',
      manifiesto: 'Manifesto',
      emblema: '3D Emblem',
      galeria: 'Gallery',
      faq: 'FAQ',
      contacto: 'Contact',
      cotizar: 'Get a Quote',
      menuOpen: 'Open menu',
    },
    hero: {
      eyebrow: 'San Francisco del Valle · Ocotepeque',
      title1: 'From the field',
      title2: 'to your table,',
      title3: 'from your site',
      title4: 'to your home.',
      intro:
        'A Honduran company, twelve lines of business, one promise: <em class="font-serif text-sun-300">products, machinery and quality services</em> within reach of the entire western region.',
      ctaPrimary: 'Explore business lines',
      ctaSecondary: 'Request a quote',
      stat1Label: 'Lines',
      stat2Label: 'Origin',
      stat2Sub: 'Honduran',
      stat3Label: 'Inspiration',
      stat3Sub: 'St. Francis of Assisi',
      scroll: 'Scroll',
    },
    categorias: {
      eyebrow: 'Business lines',
      titleA: 'Six fronts.',
      titleB: 'One commitment.',
      intro:
        'Each category represents years of experience in its field. Farmers, builders, transporters, merchants and families across the region trust us because we understand their reality — that of the Honduran countryside, the construction site and local commerce.',
      verMas: (n: number) => `View ${n} services`,
    },
    medallion: {
      eyebrow: '3D Emblem',
      titleA: 'Touch the logo.',
      titleB: 'Spin it.',
      intro:
        'Drag to rotate. Each element of the emblem — the mountain, the barn, the horse, the excavator — represents one of our business lines.',
      hint: 'Drag to rotate · Release to resume',
    },
    nosotros: {
      eyebrow: 'Manifesto',
      titleA: 'A company',
      titleB: 'with deep roots',
      titleC: 'and many branches.',
      caption: '"The land pays back what it is given. That is why we give it everything."',
      captionTag: 'Photograph · Harvest 2026',
      seat: 'Seat',
      seatVal: 'San Francisco<br />del Valle',
      dept: 'Department',
      deptVal: 'Ocotepeque,<br />Honduras',
      p1Html:
        '<span class="font-serif text-3xl text-clay-700 float-left mr-2 leading-none">A</span>gro Inversiones <strong>SFA</strong> — a name that honors <em>St. Francis of Assisi</em> — was born to solve something simple and yet enormous: that families and businesses in San Francisco del Valle would no longer need to travel far for what they need.',
      p2Html:
        'Today we are six business lines under one brand. From the morning coffee bean to the afternoon construction material — everything passes through the same hands, the same values, the same word.',
      principios: [
        {
          n: '01',
          titulo: 'Honor the land',
          texto:
            'We work with respect for the cycles of the field, for those who cultivate it and for the communities that depend on it.',
        },
        {
          n: '02',
          titulo: 'Keep our word',
          texto:
            'A delivered quote is a signed commitment. Real deadlines, honest prices, products as promised.',
        },
        {
          n: '03',
          titulo: 'Serve where we are',
          texto:
            'Ocotepeque is not a branch — it is our home. We reinvest what we earn in those who surround us.',
        },
        {
          n: '04',
          titulo: 'Do everything well',
          texto:
            'From the first brick of a home to the last sack of coffee: quality without shortcuts.',
        },
      ],
    },
    timeline: {
      eyebrow: 'Trajectory',
      titleA: 'From a single seed',
      titleB: 'to six lines.',
      items: [
        {
          year: '2020',
          title: 'Founded',
          text: 'Agro Inversiones SFA begins with the commercialization of basic grains and cattle in Ocotepeque.',
        },
        {
          year: '2022',
          title: 'Agricultural expansion',
          text: 'We add coffee, dairy, vegetables and beekeeping. The first nurseries arrive.',
        },
        {
          year: '2023',
          title: 'Construction and machinery',
          text: 'The materials, hardware, surveying and heavy machinery service line begins.',
        },
        {
          year: '2024',
          title: 'Transport and fuel',
          text: 'Launch of our own transport fleet, petroleum derivatives and private ambulance service.',
        },
        {
          year: '2025',
          title: 'Real estate and retail',
          text: 'Land subdivisions, custom-built homes and general retail under one brand.',
        },
        {
          year: '2026',
          title: 'Six lines, one valley',
          text: 'A multi-sector company serving the entire western region of Honduras.',
        },
      ],
    },
    galeria: {
      eyebrow: 'Gallery',
      titleA: 'Behind the logo,',
      titleB: 'real life.',
      intro:
        'Each element of the emblem — the mountain, the barn, the horse, the river, the excavator — is something we live and work with every day in Ocotepeque.',
    },
    faq: {
      eyebrow: 'Frequently asked',
      titleA: 'Got a question?',
      titleB: 'Here is the answer.',
      items: [
        {
          q: 'Do you ship outside Ocotepeque?',
          a: 'Yes. We coordinate deliveries across western Honduras depending on the product. For high-volume or construction goods, we include the freight cost in the quote.',
        },
        {
          q: 'Can I pay on credit?',
          a: 'For real estate (lots and homes) we offer credit and cash plans. Other lines are handled case by case — write to us to agree on terms.',
        },
        {
          q: 'How do I request a quote?',
          a: 'Three ways: WhatsApp (fastest), email to administracion@agro-inversionessfa.org, or the form at the bottom of this page.',
        },
        {
          q: 'Are you open on weekends?',
          a: 'Saturday is regular hours. Sunday only for funeral or ambulance emergencies.',
        },
        {
          q: 'Do you work with companies or only with families?',
          a: 'Both. Our clients include households, farmers, builders, retailers and companies that need recurring deliveries.',
        },
      ],
    },
    contacto: {
      eyebrow: 'Let’s talk',
      titleA: 'Need it',
      titleB: 'by tomorrow?',
      titleC: 'Let’s talk today.',
      intro:
        'A quote, an urgent delivery, a question about any of our lines. We are one email away.',
      mailLabel: 'Email',
      waLabel: 'WhatsApp',
      locLabel: 'Location',
      hoursLabel: 'Hours',
      coordsLabel: 'Coordinates',
      formTag: 'Secure form',
      formTitle: 'Tell us what you need.',
      name: 'Full name',
      phone: 'Phone / WhatsApp',
      email: 'Email',
      category: 'Which line?',
      message: 'Message',
      submit: 'Send message',
      formHint: 'Opens your default mail client with the message ready to send.',
      categories: [
        'Agribusiness & Livestock',
        'Food & Groceries',
        'Construction & Infrastructure',
        'Real Estate',
        'Transport & Fuel',
        'General Retail',
        'General inquiry',
      ],
    },
    footer: {
      lineasLabel: 'Lines',
      contactoLabel: 'Contact',
      tagline: 'A Honduran company devoted to the field, retail, construction and service. Work done well, word kept.',
      copyright: 'All rights reserved',
      madeIn: 'Made in Honduras',
      hours: 'Mon to Sat · 7:00 — 17:00',
    },
    wa: {
      tooltip: 'Shall we talk on WhatsApp?',
      label: 'Contact via WhatsApp',
      msg: 'Hello, I would like more information about Agro Inversiones SFA.',
    },
  },
} as const;

export function getT(lang: Lang) {
  return dict[lang];
}

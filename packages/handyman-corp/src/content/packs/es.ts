import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Spanish wording, addressing the visitor as "usted". */
export async function es(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    years,
    founded,
    rating,
    reviewCount,
    reviewSource,
    affiliations,
    membershipName,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "Servicios",
        specials: "Ofertas",
        serviceAreas: "Zonas de servicio",
        reviews: "Reseñas",
        about: "Nosotros",
        faq: "Preguntas",
        contact: "Contacto",
        home: "Inicio",
        works: "Nuestros trabajos",
        blog: "Blog",
      },
      main: "Principal",
      footer: "Pie de página",
      breadcrumb: "Ruta de navegación",
      language: "Idioma",
    },
    skipToContent: "Saltar al contenido",
    menu: "Menú",
    logoHome: `Inicio de ${name}`,
    callPhone: `Llamar al ${phone}`,
    bookOnline: "Reservar en línea",
    requestService: "Solicitar servicio",
    reviews: {
      leave: "Déjenos una reseña",
      grid: {
        title: "Lo que dicen los vecinos",
      },
      spotlight: {
        title: "Calificados por las personas a quienes servimos",
      },
      readMore: "Leer más reseñas",
      readOn: `Léalas en ${reviewSource || "Google"}`,
      date: "en",
    },
    switchToDark: "Cambiar a modo oscuro",
    switchToLight: "Cambiar a modo claro",
    photoPlaceholder: "Foto:",
    starsLabel: "de 5 estrellas",
    specials: {
      seeAll: "Ver todas las ofertas",
      title: "Ofertas actuales",
      intro: "Mencione la oferta al llamar o reservar. Una por visita.",
      expires: "Vence el",
      claim: "Aprovechar por teléfono",
    },
    footer: {
      years: `${years} años`,
      facts: "un solo número de teléfono.",
      allAreas: "Todas las zonas",
      getInTouch: "Contáctenos",
      rights: "Todos los derechos reservados.",
      privacy: "Privacidad",
      sitemap: "Mapa del sitio",
    },
    ratedValue: `Calificación de ${rating}`,
    ratingAverage: `${rating} de promedio`,
    byNeighbors: `de ${reviewCount} vecinos`,
    fromReviews: `en ${reviewCount} reseñas`,
    reviewCount: `${reviewCount} reseñas`,
    onSource: `en ${reviewSource}`,
    yearsServingCity: `${years} años al servicio de las familias de ${city}`,
    yearsInCity: `${years} años en ${city}`,
    yearsInBusiness: `${years} años en el negocio`,
    licensedEmployees: "Empleados con licencia y antecedentes verificados",
    open247: "Abierto 24/7",
    sameDayService: "Servicio el mismo día",
    priceAgreed: "Precio acordado antes de empezar",
    hero: {
      form: {
        title: "Bien hecho, con precio por adelantado, terminado hoy.",
        requestTitle: "Solicite una visita",
      },
      livery: {
        title:
          "¿Algo se descompuso? Un profesional con licencia puede llegar hoy mismo.",
      },
      picker: {
        title: "Díganos qué pasa. Le enviamos a la persona indicada.",
        question: "¿Con qué necesita ayuda?",
        postalCode: "Código postal",
        next: "Siguiente",
        ratherTalk: "¿Prefiere hablar?",
        photoAlt: `Técnico de ${name} en la puerta de un cliente`,
        photoBrief:
          "Técnico uniformado en la puerta de un cliente, con la camioneta detrás",
      },
    },
    trust: {
      credentials: "Credenciales",
      since: `Desde ${founded}, ${years} años`,
      stars: `${rating} estrellas`,
      bonded: "Con fianza",
      reviews: "reseñas",
      ratings: "Calificaciones de reseñas",
      certifications: "Certificaciones y afiliaciones",
      guarantees: "Nuestras garantías",
    },
    ledger: {
      facts: "Datos de la empresa",
      founded: "Año de fundación",
      jobs: "Trabajos realizados",
      staff: "en plantilla",
      memberOf: `Miembro de ${affiliations}.`,
      familyOwned: `Empresa familiar desde hace ${years} años.`,
    },
    cta: {
      emergency: {
        title: "¿Es urgente? Llame ahora.",
        readyTitle: "Listos cuando usted lo esté.",
        readyBody: "Citas el mismo día, de lunes a sábado.",
      },
      split: {
        emergencyTitle: "Es una emergencia",
        waitTitle: "Puede esperar un par de días",
        emergencyBody: "Algo se descompuso y no puede esperar a mañana.",
        bookBody:
          "Elija el horario que le convenga. Le confirmamos por mensaje y le enviamos una foto de su técnico antes de que llegue.",
      },
    },
    services: {
      title: "Lo que reparamos",
      indexTitle: "Servicios",
      seeAll: "Ver todos los servicios",
      priceFrom: "Desde",
      priceStartingAt: "Desde",
      freeEstimate: "Presupuesto gratis",
      detail: {
        signs: "Señales de que lo necesita",
        related: "Servicios relacionados",
        available247: "Disponible 24/7",
        book: "Reservar este servicio",
        photoBrief: "en curso",
      },
      categoriesTitle: "Nuestros servicios",
    },
    works: {
      title: "Trabajos recientes",
      intro:
        "Algunos de los trabajos que terminamos hace poco, con fotos del día.",
      seeAll: "Ver todos nuestros trabajos",
      readStory: "Leer cómo fue",
      serviceTitle: "Trabajos como este",
      areaTitle: "Trabajos recientes en la zona",
      play: "Reproducir video",
    },
    blog: {
      title: "Del blog",
      intro: "Consejos y novedades de nuestro equipo.",
      seeAll: "Ver todas las entradas",
      readMore: "Leer la entrada",
      by: "Por {author}",
      more: "Más del blog",
    },
    staff: "técnicos con licencia",
    areas: {
      title: city
        ? `Servimos a ${city} y sus alrededores`
        : "Servimos a toda la zona",
      intro:
        "¿No ve su localidad? Llámenos. Si podemos llegar en menos de una hora, vamos.",
      mapTitle: `Mapa de la zona de servicio de ${name}`,
      postalCodesCovered: "Códigos postales cubiertos:",
    },
    contact: {
      callOrText: "Llame o escriba",
      hours: "Horario de atención",
      shop: "Taller",
      mapTitle: `Mapa para llegar a ${name}`,
    },
    contactLinks: {
      call: "Llámenos",
      text: "Envíenos un SMS",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Escríbanos un correo",
      whatsappMessage: `Hola, ${name}: quisiera solicitar un servicio.`,
    },
    faq: {
      title: "Preguntas frecuentes",
      all: "Todas las preguntas",
    },
    financing: {
      ask: "Pregunte por el financiamiento",
    },
    guarantees: {
      title: "Nuestras promesas, por escrito",
      intro:
        "Cada trabajo, cada técnico. Si no cumplimos una de estas promesas, avísenos y lo arreglamos.",
      photoAlt: "Técnico colocando una lona protectora antes de empezar",
      photoBrief:
        "Técnico con cubrezapatos colocando una lona protectora en una casa",
    },
    membership: {
      cancel: "Cancele cuando quiera.",
      join: `Únase a ${membershipName}`,
      body: "Detecte los problemas pequeños antes de que se vuelvan reparaciones grandes. Una visita al año, y tiene prioridad cuando algo falla.",
    },
    process: {
      title: "Cómo funciona una visita",
      steps: [
        {
          title: "Llame o reserve en línea",
          body: "Le atiende una persona real. Le damos una ventana de llegada de dos horas.",
        },
        {
          title: "Le avisamos cuando vamos en camino",
          body: "Con el nombre y la foto de su técnico, para que sepa quién toca a la puerta.",
        },
        {
          title: "Usted aprueba el precio",
          body: "Su técnico diagnostica el problema y le muestra opciones con precios fijos.",
        },
        {
          title: "Reparado, limpio y garantizado",
          body: "Probamos el trabajo, limpiamos y lo respaldamos con una garantía por escrito.",
        },
      ],
    },
    team: {
      title: "Las personas con quienes hablará",
      portrait: "Retrato de",
      since: "desde",
    },
    form: {
      name: "Nombre completo",
      phone: "Teléfono",
      email: "Correo electrónico",
      address: "Dirección",
      postalCode: "Código postal",
      service: "¿Qué necesita?",
      somethingElse: "Otra cosa",
      date: "Fecha preferida",
      window: {
        label: "Horario",
        any: "Cualquier hora",
        morning: "Mañana (8–12)",
        afternoon: "Tarde (12–4)",
        evening: "Noche (4–7)",
      },
      details: "Cuéntenos qué pasa",
      smsConsent:
        "Envíenme por mensaje los avisos de la cita y la hora de llegada del técnico.",
      callback: `Le devolvemos la llamada en menos de 15 minutos en horario de atención. En una emergencia, llame al ${phone}.`,
      notification: {
        subject: `Nueva solicitud de servicio – sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
  };
}

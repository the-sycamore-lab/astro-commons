import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Spanish wording, addressing the visitor as "usted". */
export async function es(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    rating,
    reviewCount,
    reviewSource,
    membershipName,
    techsOnRoad,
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
        contact: "Reservar y contacto",
        home: "Inicio",
        works: "Registro de trabajos",
        blog: "Blog",
      },
      main: "Principal",
      footer: "Pie de página",
      breadcrumb: "Ruta de navegación",
      language: "Idioma",
      serviceLines: "Servicios por línea",
      allServices: "Todos los servicios",
    },
    skipToContent: "Saltar al contenido",
    menu: "Menú",
    logoHome: `Inicio de ${name}`,
    callPhone: `Llamar al ${phone}`,
    bookOnline: "Reservar en línea",
    bookVisit: "Reservar una visita",
    switchToDark: "Cambiar a modo oscuro",
    switchToLight: "Cambiar a modo claro",
    photoPlaceholder: "Foto:",
    starsLabel: "de 5 estrellas",
    lines: {
      residential: "Residencial",
      commercial: "Comercial",
    },
    status: {
      open247: "Despacho abierto 24/7",
      sameDay: "Despacho el mismo día",
      onTheRoad: `${techsOnRoad} técnicos en la calle`,
    },
    stats: {
      label: "Cifras de la empresa",
      techsOnRoad: "Técnicos en la calle un día laborable",
      averageArrival: "Llegada promedio, llamadas del mismo día",
      jobsThisYear: "Trabajos completados este año",
      technicians: "Técnicos con licencia en plantilla",
      rating: "Calificación promedio",
      founded: "Despachando desde",
      license: "Licencia",
      insured: "Seguro",
    },
    credentials: {
      label: "Credenciales",
      ratings: "Calificaciones en sitios de reseñas",
      reviewCount: "{count} reseñas",
      bonded: "Fianza",
      bondedYes: "Afianzados",
      certifications: "Certificaciones",
      affiliations: "Miembros de",
      guarantees: "Garantías",
    },
    hero: {
      booking: {
        title:
          "Elija una franja de llegada. Le enviamos un técnico con licencia.",
        formTitle: "Reservar una visita",
      },
      board: {
        title: "Un despacho completo y un camión que ya está cerca.",
      },
    },
    booking: {
      title: "Reservar una visita",
      intro:
        "Elija una franja y cuéntenos qué pasa. El despacho le llama para confirmar la hora y el rango de precio antes de salir.",
      phoneTitle: "¿Prefiere hablar con el despacho?",
      phoneBody: "Contesta una persona, no un menú telefónico.",
      steps: {
        job: "El trabajo",
        when: "Cuándo",
        who: "Dónde y quién",
      },
    },
    form: {
      line: "Esto es para",
      name: "Nombre completo",
      phone: "Teléfono",
      email: "Correo electrónico",
      address: "Dirección",
      postalCode: "Código postal",
      service: "¿Qué necesita?",
      somethingElse: "Otra cosa",
      freeEstimate: "Un presupuesto gratis",
      date: "Día preferido",
      window: {
        label: "Franja de llegada",
        any: "Lo antes posible",
        morning: "Mañana, 8–12",
        afternoon: "Tarde, 12–4",
        evening: "Noche, 4–7",
      },
      details: "Cuéntenos qué está pasando",
      smsConsent:
        "Envíenme por mensaje la confirmación y la hora de llegada del técnico.",
      callback: `El despacho le devuelve la llamada en 15 minutos en horario de oficina. En una emergencia, llame al ${phone}.`,
      submit: "Solicitar esta visita",
      notification: {
        subject: `Nueva solicitud de reserva – sitio web de ${name}`,
        from: `Sitio web de ${name}`,
      },
    },
    services: {
      title: "Líneas de servicio",
      seeAll: "Ver todos los servicios",
      priceFrom: "Desde",
      freeEstimate: "Presupuesto gratis",
      linesLabel: "Línea de servicio",
      detail: {
        signs: "Señales de que lo necesita",
        related: "Servicios relacionados",
        available247: "Despacho 24/7",
        book: "Reservar este servicio",
        photoBrief: "en curso",
        priceStartingAt: "Desde",
        offeredFor: "Disponible para",
      },
    },
    works: {
      title: "Del registro de trabajos",
      intro:
        "Órdenes cerradas de los últimos meses: lo que encontró el técnico, lo que hizo y fotos desde el camión.",
      seeAll: "Ver el registro completo",
      readStory: "Leer las notas del trabajo",
      serviceTitle: "Trabajos registrados de este servicio",
      areaTitle: "Trabajos recientes en esta zona",
      play: "Reproducir video",
    },
    blog: {
      title: "Notas de campo",
      intro: "Consejos de nuestros técnicos y novedades del despacho.",
      seeAll: "Leer todas las notas de campo",
      readMore: "Leer la nota",
      by: "Por {author}",
      more: "Más notas de campo",
    },
    commercial: {
      accounts: "Llamar al despacho comercial",
      servicesTitle: "Servicios comerciales",
      sectorsTitle: "Para quién trabajamos",
    },
    reviews: {
      title: "Reseñas de trabajos recientes",
      readMore: "Leer más reseñas",
      readOn: `Léalas en ${reviewSource || "Google"}`,
      leave: "Déjenos una reseña",
      date: "en",
    },
    ratingAverage: `${rating} de promedio`,
    fromReviews: `de ${reviewCount} reseñas`,
    reviewCount: `${reviewCount} reseñas`,
    onSource: `en ${reviewSource}`,
    process: {
      title: "De su llamada al trabajo terminado",
      steps: [
        {
          title: "Usted reserva una franja",
          body: "En línea o por teléfono. El despacho confirma la hora en 15 minutos.",
        },
        {
          title: "Asignamos el camión más cercano",
          body: "Asignamos por ubicación y especialidad, para que el técnico llegue con las piezas correctas.",
        },
        {
          title: "Le avisamos cuando va en camino",
          body: "Con el nombre y la foto del técnico, y una hora de llegada estimada.",
        },
        {
          title: "Usted aprueba un precio fijo",
          body: "Opciones por escrito antes de empezar. Reparado, probado y limpio en la misma visita.",
        },
      ],
    },
    membership: {
      join: `Unirse a ${membershipName}`,
      cancel: "Cancele cuando quiera.",
      body: "Una inspección al año y un lugar al frente de la cola del despacho cuando algo falla.",
      perk: "Qué incluye",
      member: "Miembro",
      standard: "Estándar",
      included: "Incluido",
      notIncluded: "No incluido",
    },
    financing: {
      ask: "Pregunte por el financiamiento",
      term: "Plazo",
      rate: "Tasa",
      note: "Detalles",
    },
    guarantees: {
      title: "Nuestros estándares de servicio",
      intro:
        "Los mismos en cada trabajo, sea cual sea el técnico. Si fallamos en uno, díganoslo y lo arreglamos.",
    },
    areas: {
      title: city ? `Cobertura en ${city} y alrededores` : "Nuestra cobertura",
      intro:
        "Los camiones empiezan el día repartidos por la zona, así que la mayoría de las llamadas reciben a alguien en menos de una hora. ¿No ve su localidad? Llame al despacho.",
      mapTitle: `Mapa de la zona de servicio de ${name}`,
      postalCodesCovered: "Códigos postales cubiertos:",
      postalCodeCount: "Códigos postales",
      homeBase: "Base",
    },
    contact: {
      callOrText: "Llame o escriba al despacho",
      sendText: "Enviar un mensaje",
      hours: "Horario de oficina",
      office: "Oficina y almacén",
      email: "Correo electrónico",
      mapTitle: `Mapa para llegar a ${name}`,
    },
    contactLinks: {
      call: "Llamar al despacho",
      text: "Enviar un mensaje",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Escribir un correo",
      whatsappMessage: `Hola, ${name}: quisiera reservar una visita.`,
    },
    faq: {
      title: "Preguntas que el despacho oye a menudo",
      all: "Todas las preguntas",
    },
    team: {
      title: "Las personas que llevan el despacho",
      portrait: "Retrato de",
      since: "desde",
    },
    specials: {
      seeAll: "Ver todas las ofertas",
      title: "Ofertas actuales",
      intro: "Mencione la oferta al llamar o reservar. Una por visita.",
      expires: "Vence el",
      claim: "Pedirla por teléfono",
    },
    footer: {
      office: "Oficina",
      allAreas: "Todas las zonas",
      getInTouch: "Despacho",
      rights: "Todos los derechos reservados.",
      privacy: "Privacidad",
      sitemap: "Mapa del sitio",
    },
    cta: {
      dispatch: {
        title: "¿Algo urgente? El despacho está contestando ahora.",
        readyTitle: "Cuando usted esté listo.",
        readyBody: "Franjas el mismo día, de lunes a sábado.",
      },
      lines: {
        residentialTitle: "Para su casa",
        residentialBody:
          "Elija una franja de llegada en línea. Confirmamos por mensaje y le enviamos la foto de su técnico antes de llegar.",
        commercialTitle: "Para su negocio",
        commercialBody:
          "Una cuenta para todos sus locales, trabajos fuera de horario para que no cierre, y facturas que su equipo contable entiende.",
      },
    },
  };
}
